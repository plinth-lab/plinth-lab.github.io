# 认证、SSO、权限、多租户与离线授权开发手册

> 本文所有类路径、方法签名与事务边界均核验自 `packages/php/src/Core/{Auth,Access,Audit,DataScope,Federation,Tenant,License}/` 真实源码。

---

## 1. 四模式统一认证（`Core/Auth/`）

### 1.1 四种接入模式配置速查

| 模式 | `DeckCoreStarterKit` 配置要点 | 适用场景 |
| :--- | :--- | :--- |
| **外接宿主会话** | 传入自定义 `authAdapter`（实现 `AuthAdapterInterface`） | 老 ThinkPHP / Laravel 后台原位接入，直接复用现有 Session |
| **内置账号 + 飞书** | `'authProviders' => ['local' => true, 'feishu' => [...]]` | 新建中后台，同时支持账号密码与飞书扫码 |
| **外部纯密码校验** | 实现 `AuthAdapterInterface` + `CredentialAuthAdapterInterface` | 使用磐台登录页，将密码校验委托给 LDAP / 老用户表 |
| **飞书内嵌免登** | `'loginPolicy' => ['defaultMethods' => ['feishu']]` | 仅限飞书工作台内静默授权进入 |

### 1.2 实现自定义 `AuthAdapterInterface`（完整可运行骨架）

`AuthAdapterInterface` 要求实现 `status()`、`challenge($returnUrl)`、`complete(array $callback)`、`authorize($path, $method = 'GET')` 四个方法；如需密码登录或登出，额外实现可选接口 `CredentialAuthAdapterInterface`（`authenticate(array $credentials)`）和 `LogoutAuthAdapterInterface`（`logout()`）：

```php
<?php

declare(strict_types=1);

namespace App\Auth;

use Plinth\DeckCore\Core\Auth\AuthAdapterInterface;
use Plinth\DeckCore\Core\Auth\LogoutAuthAdapterInterface;

class LegacyHostAuthAdapter implements AuthAdapterInterface, LogoutAuthAdapterInterface
{
    public function status()
    {
        $uid = isset($_SESSION['admin_id']) ? (int)$_SESSION['admin_id'] : 0;
        if ($uid <= 0) {
            return ['authenticated' => false, 'user' => null];
        }
        return [
            'authenticated' => true,
            'provider'      => 'legacy_host',
            'user'          => [
                'id'          => (string)$uid,
                'username'    => (string)($_SESSION['admin_name'] ?? 'admin'),
                'displayName' => (string)($_SESSION['admin_nick'] ?? '管理员'),
            ],
        ];
    }

    public function challenge($returnUrl = '/')
    {
        return ['redirectUrl' => '/login?next=' . urlencode((string)$returnUrl)];
    }

    public function complete(array $callback)
    {
        return $this->status();
    }

    public function authorize($path, $method = 'GET')
    {
        $st = $this->status();
        return !empty($st['authenticated']);
    }

    public function logout()
    {
        unset($_SESSION['admin_id'], $_SESSION['admin_name'], $_SESSION['admin_nick']);
    }
}

// 装配到 StarterKit（或 AuthManager::setAdapter($adapter)）
$starterKit = new DeckCoreStarterKit($db, [
    'authAdapter' => new LegacyHostAuthAdapter(),
]);
```

---

## 2. 拒绝优先 RBAC 与行级数据权限（`Core/Access/` & `Core/DataScope/`）

### 2.1 `AccessDecisionService` 真实方法签名

- `evaluate($subjectKey, $nodeKey = 'default')`：计算并返回该账号在指定节点下的**完整有效权限集合**；
- `can($subjectKey, $capability, $nodeKey = 'default')`：判断账号是否具备某项具体能力（`extra_denies` 绝对优先于角色与 `extra_grants`）；
- `authorizeRoute($subjectKey, $path, $method = 'GET', $nodeKey = 'default')`：校验路由级访问权限。

### 2.2 行级数据权限（`DataScopeResolver` + `DataScopeSqlBuilder` 真实调用链）

`PageSchema::dataScopeFeature(true)` 仅设置前端感知标志，**后端必须在列表、详情、导出和远程选项查询中显式应用 SQL 过滤**：

```php
use Plinth\DeckCore\Core\DataScope\DataScopeResolver;
use Plinth\DeckCore\Core\DataScope\DataScopeSqlBuilder;

$resolver = new DataScopeResolver($dataScopeRepo);
// 联表查询时字段名必须带表别名（如 g.mother_id、a.app_id），避免 SQL 列名歧义
$conditions = $resolver->queryConditionsForFields(
    $currentSubjectKey,
    'biz.report.ua',
    ['g.mother_id', 'a.app_id']
);
$built = DataScopeSqlBuilder::build($conditions);
// 将 $built['sql']（如 "(g.mother_id IN (?, ?))"）与 $built['bindings'] 拼入 WHERE 子句
```

---

## 3. 不可篡改审计与事务原子性（`Core/Audit/`）

- 核心类：`AuditLogger`、`AuditDiffBuilder`、`AuditRedactor`、`DatabaseAuditRepository`。
- **重要边界**：`AuditLogger::record($event, $request)` 只负责敏感字段脱敏、生成 Diff 并调用仓库 `append()`，**不会自动开启数据库事务**。
- 如需「业务写库与审计记录同事务原子一致」，宿主必须使用**同一个 `PdoConnection`**，在显式事务内完成两步并关闭吞错选项：

```php
$db->startTrans();
try {
    $db->execute('UPDATE biz_orders SET status = ? WHERE id = ?', ['paused', $id]);
    $auditLogger->record([
        'action'     => 'biz.orders.pause',
        'target_id'  => (string)$id,
        'before'     => $beforeRow,
        'after'      => $afterRow,
    ], $request);
    $db->commit();
} catch (\Throwable $e) {
    $db->rollback();
    throw $e;
}
```

---

## 4. Hub-Spoke 多后台联邦单点换票（`Core/Federation/`）

- 核心类：`FederationHubService`、`FederationSpokeClient`、`FederationTokenSigner`（HMAC-SHA256）、`DatabaseFederationNodeRepository`。
- **标准调用流程**：
  1. Hub 调用 `FederationHubService::issueTicket(...)` 签发短效票据（含 `uid / target / nonce / exp`）；
  2. Spoke 在 `/sso/callback` 调用 `FederationSpokeClient::consumeTicket($ticket, $nonceConsumer)` 校验签名、有效期与节点归属；
  3. **生产要求**：多进程/多节点部署时，`$nonceConsumer` 必须基于**共享原子存储**（如数据库唯一索引表 `INSERT` 或 Redis `SET NX EX`）消费 `nonce`，防止并发重放。

---

## 5. SaaS 多租户协程隔离（`Core/Tenant/`）

- 核心类：`TenantContext`、`TenantResolver`、`TenantScopedQuery`、`TenantScopedResourceFactory`。
- **PHP 8.1+ Fiber**：基于 `WeakMap<Fiber, TenantState>` 原生隔离；
- **Swoole / OpenSwoole**：自动按协程 ID 隔离；
- **传统 FPM**：请求级 `try / finally` 自动还原。

---

## 6. Ed25519 纯离线商业授权（`Core/License/`）

- 核心类：`LicenseManager`、`LicenseStatus`、`Ed25519Codec`。
- Token 格式：`DC1.<base64url(payload)>.<base64url(sig)>`，离线校验版本 `tier`、域名通配、到期与宽限期、席位数及启用模块。
- 优先使用 `ext-sodium`（PHP 7.2+），未启用时自动通过 RFC 8410 DER 包装回退至 OpenSSL Ed25519，全程**零联网请求**。

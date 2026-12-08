---
title: 统一登录、RBAC 与审计防线
---

# 统一登录、RBAC 与审计防线

磐台默认以“金融与政企生产合规”为设计标准，所有管理端点均内置身份认证、节点级授权、写防线与不可篡改审计。

## 1. 四模式统一登录与多后台联邦

`Core/Auth/` 通过 `AuthManager` 与 `AuthLoginPolicyResolver` 支持四种登录策略无缝切换：

| 模式 | 适用场景 | 核心机制 |
|---|---|---|
| **1. 外接宿主认证** | 老项目原位嵌入（ThinkPHP 5 / 旧 Laravel） | 实现 4 方法 `AuthAdapterInterface`，直接复用宿主 Session / JWT |
| **2. 内置账号 + 飞书 OIDC** | 常规企业内部中后台 | 本地密码登录与飞书扫码/单点登录并存，自动绑定企业身份 |
| **3. 外部纯密码认证** | 纯内网/断网独立部署 | 不依赖任何外部 IdP，支持密码哈希升级与登录限流 |
| **4. 飞书内嵌免登** | 飞书工作台内直接打开审批/报表 | 自动校验飞书免登码并换取后台会话 |

在多系统治理场景下，通过 `Core/Federation/`（`FederationHubService`）可由主控台（Hub）签发短时效 HMAC/Ed25519 换票凭证，免密跳转并统一鉴权多个业务子后台（Spoke），配合共享原子 Nonce 存储防止重放攻击。

## 2. 拒绝优先（Deny-First）节点级 RBAC

- 由 `AccessDecisionService` 与 `PermissionInspectorService` 驱动，鉴权顺序严格遵循：**显式拒绝（`extra_denies`） → 节点角色允许（`roles`） → 默认拒绝**；
- 同一主体同时命中“允许”与“显式拒绝”策略时，**显式拒绝永远优先**；
- 支持按管理节点（`node_key`）隔离角色与能力组，并结合 `Core/DataScope/`（`DataScopeResolver` + `DataScopeSqlBuilder`）下发受信任的行级数据范围（空集合自动生成 `1 = 0` 显式拒绝，绝不退化为全量放行）。

```php
// 业务接口内显式校验某项管理能力
$decision = $accessDecisionService->decide($subject, 'biz.orders.write', 'node_main');
if (!$decision->isAllowed()) {
    return ResponseSpec::json([
        'code' => 403,
        'error' => ['code' => 'FORBIDDEN', 'reason' => $decision->reason()],
    ], 403);
}
```

## 3. 统一包级 CSRF / 同源写防线（`WriteOriginGuard`）

所有管理写操作（`POST` / `PUT` / `PATCH` / `DELETE`）统一经过 `WriteOriginGuard::assertWriteAllowed()`：

- 直接拦截 `Sec-Fetch-Site: cross-site` 跨站写请求；
- 校验 `Origin` / `Referer` 同源或 `trustedOrigins` 白名单；
- 支持会话级 CSRF Token（`WriteOriginGuard::issueToken()`），提供错误 Token 时绝不被 Bearer/联邦头绕过；
- 覆盖 289 条自动化写安全行为断言（`packages/php/bin/verify-write-security.php`）。

## 4. Append-Only 审计与 SIEM 导出

- 权限、角色、租户、BI 配置等写库变更与 `AuditLogger::record()` **在同一数据库事务内提交**（审计写失败则业务变更一并回滚）；
- 内置 `AuditRedactor` 自动脱敏密码/密钥/Token 等敏感字段，并由 `AuditDiffBuilder` 自动生成变更前后 Diff；
- 内置 **30 天最小留存保护** 与 **动态法律保全（Legal Hold）**，受保护区间禁止清理；
- 提供 `/audit/export` NDJSON 流式导出端点，可直接被 Splunk / ELK / 阿里云 SLS / 企业 SIEM 定时拉取归档。

> 更详细的适配器签名与自定义 SSO 代码示例，请参阅 [认证、SSO 与多租户开发](/guide/secondary-dev-auth-sso)。

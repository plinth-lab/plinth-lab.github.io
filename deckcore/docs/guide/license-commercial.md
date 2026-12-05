---
title: Ed25519 离线商业授权
---

# Ed25519 离线商业授权（`Core/License/`）

面向私有化交付与纯内网政企客户，磐台内置零外网依赖的非对称离线授权底座，所有校验均在客户本地瞬间完成。

## 1. 令牌格式与密码学设计

```text
DC1.<base64url(json_payload)>.<base64url(ed25519_64_byte_signature)>
```

- **版本域分离签名**：Ed25519 签名对象为 `"DC1." . $payloadSegment`，杜绝格式降级攻击；
- **跨 PHP 版本双后端**：`Ed25519Codec` 优先使用 `ext-sodium`（PHP 7.2+），在未启用 sodium 的环境（如部分 PHP 8.5 构建）自动通过 RFC 8410 DER 包装回退至 OpenSSL Ed25519，并已通过 RFC 8032 测试向量验证两套后端字节级互通；
- **Fail-Closed 原则**：任何缺失、篡改、过期或未绑定授权均返回无效状态，自动降级为 `community` 且关闭全部商业模块。

## 2. 厂商侧签发与客户侧验签

```php
<?php

use Plinth\DeckCore\Core\License\Ed25519Codec;
use Plinth\DeckCore\Core\License\LicenseManager;

// 1. 生成密钥对（私钥仅保存在厂商发证机，严禁随产品分发）
$pair = Ed25519Codec::generateKeyPair();

// 2. 厂商侧签发 Pro 授权（绑定泛域名、实例 ID、席位与宽限期）
$token = LicenseManager::issue([
    'id' => 'LIC-2026-0001',
    'tier' => 'pro',
    'subject' => 'Acme Corp',
    'iat' => time(),
    'exp' => time() + 86400 * 365,
    'grace_days' => 14,
    'domains' => ['*.acme.com', 'admin.local'],
    'instance_ids' => ['prod-01'],
    'max_seats' => 50,
    'modules' => ['copilot', 'bi', 'tenant'],
], $pair['private_seed_b64']);

// 3. 客户端离线验签与模块强制门禁（仅内嵌公钥）
$manager = new LicenseManager($pair['public_key_b64']);
$status = $manager->verify($token, [
    'domain' => $_SERVER['HTTP_HOST'] ?? '',
    'instance_id' => 'prod-01',
    'active_seats' => 18,
]);

// 未授权时抛出 HTTP 403 DeckCoreApiException（LICENSE_REQUIRED / LICENSE_MODULE_DISABLED）
$manager->assertModule($status, 'copilot');
```

## 3. 支持的约束维度

| 字段 | 说明 | 安全边界 |
|---|---|---|
| `tier` | `community` / `pro` / `enterprise` | 失效时强制降级为 `community` |
| `domains` | 允许域名列表，支持 `*.example.com` | 严格校验子域点边界，拒绝 `evil-example.com` 与裸域越界 |
| `instance_ids` | 绑定的实例指纹列表 | 不匹配返回 `INSTANCE_MISMATCH` |
| `max_seats` | 最大授权席位数 | 超限返回 `SEAT_LIMIT_EXCEEDED` |
| `iat` / `nbf` / `exp` / `grace_days` | 签发时间、生效时间、到期时间与宽限天数 | 校验未来 `iat` 与 `nbf`（支持 0–300 秒时钟偏移容忍） |
| `modules` | 商业模块白名单（Enterprise 可用 `['*']`） | 支持与 `CopilotHandler` 等业务接口直接联动 |

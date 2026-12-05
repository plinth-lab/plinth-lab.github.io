---
title: 统一登录、RBAC 与审计防线
---

# 统一登录、RBAC 与审计防线

磐台默认以“金融与政企生产合规”为设计标准，所有管理端点均内置身份认证、节点级授权、写防线与不可篡改审计。

## 1. 四模式统一登录与多后台联邦

`Core/Auth/` 通过 `AuthManager` 与 `AuthLoginPolicyResolver` 支持四种登录策略无缝切换：

1. **外接宿主认证**：直接复用已有业务系统的 Session / Token。
2. **内置账号 + 飞书 OIDC 混合登录**：支持本地密码账号与飞书企业单点登录并存。
3. **外部纯密码认证**：适用于独立部署、不接入第三方 IdP 的环境。
4. **飞书内嵌免登**：在飞书工作台内自动完成身份换票。

在多系统治理场景下，通过 `Core/Federation/`（`FederationHubService`）可由主控台（Hub）签发短时效换票凭证，免密跳转并统一鉴权多个业务子后台（Spoke）。

## 2. 拒绝优先（Deny-First）节点级 RBAC

- 由 `AccessDecisionService` 与 `PermissionInspectorService` 驱动；
- 同一主体同时命中“允许”与“显式拒绝”策略时，**显式拒绝永远优先**；
- 支持按管理节点（`node_key`）隔离角色与能力组，并结合 `Core/DataScope/` 下发受信任的行级数据范围（空集合显式拒绝，不会退化为全量放行）。

## 3. 统一包级 CSRF / 同源写防线（`WriteOriginGuard`）

所有管理写操作（`POST` / `PUT` / `PATCH` / `DELETE`）统一经过 `WriteOriginGuard::assertWriteAllowed()`：

- 直接拦截 `Sec-Fetch-Site: cross-site` 跨站写请求；
- 校验 `Origin` / `Referer` 同源或可信白名单；
- 支持会话级 CSRF Token（`WriteOriginGuard::issueToken()`），提供错误 Token 时绝不被 Bearer/联邦头绕过；
- 覆盖 289 条自动化写安全行为断言（`packages/php/bin/verify-write-security.php`）。

## 4. Append-Only 审计与 SIEM 导出

- 权限、角色、租户、BI 配置等写库变更与 `AuditLogger::record()` **在同一数据库事务内提交**；
- 内置 `AuditRedactor` 自动脱敏敏感字段，并由 `AuditDiffBuilder` 生成前后差异；
- 内置 **30 天最小留存保护** 与 **动态法律保全（Legal Hold）**，受保护区间禁止清理；
- 提供 `/audit/export` NDJSON 流式导出端点，便于直接对接企业 SIEM 平台。

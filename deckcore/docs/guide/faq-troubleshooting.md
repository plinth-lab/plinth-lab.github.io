---
title: 常见报错、排障清单与升级 FAQ
---

# 常见报错、排障清单与升级 FAQ

> 按 HTTP 状态码与错误码快速定位，覆盖接入、鉴权、迁移、多租户与商业授权的 95% 常见问题。

---

## 1. HTTP 错误码快速定位表

| HTTP 状态 | 错误码 (`error.code`) | 常见原因 | 解决方案 |
|---|---|---|---|
| `400` | `TENANT_CONTEXT_REQUIRED` | 多租户业务路由未解析出有效租户 | 检查请求头 `X-DeckCore-Tenant`、子域名配置或确认已安装 `TenantResolver` 中间件 |
| `401` | `AUTH_EXPIRED` | 登录态过期或未登录 | 引导重新登录；检查反向代理是否正确透传 `Cookie` 与 `Host` |
| `403` | `CSRF_ORIGIN_MISMATCH` | 跨站写请求被 `WriteOriginGuard` 拦截 | 检查浏览器 `Origin` / `Referer` 是否与后端一致；跨域部署时在 `writeGuardOptions.trustedOrigins` 加入白名单 |
| `403` | `CSRF_TOKEN_INVALID` | 开启强 CSRF 校验后未带有效 Token | 从会话签发 `WriteOriginGuard::issueToken($session)` 并在写请求头携带 |
| `403` | `FORBIDDEN` | 当前账号缺少对应节点能力或命中显式拒绝 | 打开「权限诊断工具」查看命中哪条角色策略或 `extra_denies`（拒绝永远优先） |
| `403` | `LICENSE_REQUIRED` / `LICENSE_MODULE_DISABLED` | 离线 License 缺失、过期、域名不匹配或未包含该模块 | 检查 `LicenseManager::verify()` 返回的 `reason`（`EXPIRED` / `DOMAIN_MISMATCH` / `INSTANCE_MISMATCH` / `SEAT_LIMIT_EXCEEDED`） |
| `409` | `CONFLICT` | 保存看板/租户时 `expected_revision` 乐观锁冲突 | 提示用户刷新最新数据后重新提交，避免多人同时编辑相互覆盖 |
| `429` | `QUOTA_EXCEEDED` | 租户达到配置的资源配额上限 | 在租户管理页调高 `quotas` 配额或清理历史资源 |

---

## 2. 数据库与迁移常见问题

### Q1：如何自定义表前缀，避免和项目已有表冲突？
- 新项目默认表前缀为 **`deckcore_`**（如 `deckcore_user`、`deckcore_audit_log`、`deckcore_schema_migration`）。
- 如需自定义（如 `erp_`）：
  - **CLI 安装**：传入 `--table-prefix=erp_` 或设置环境变量 `DECKCORE_TABLE_PREFIX=erp_`；
  - **PHP 代码**：在 `new DeckCoreStarterKit($db, ['tablePrefix' => 'erp_'])` 与 `new DeckCoreMigrator($db, null, ['tablePrefix' => 'erp_'])` 中传入相同前缀即可。
- **老项目（历史 `flowdesk_` 表名）无缝兼容**：显式传入 `'tablePrefix' => 'flowdesk_'`，表名与历史库 100% 一致，无需改库。

### Q2：MySQL 5.6 报错 `Specified key was too long; max key length is 767 bytes`？
- 磐台内置的 `001`~`008` 迁移已严格控制在 767 字节以内（如联合唯一键 `(48 + 120) * 4 = 672 bytes`）。
- 若你在自定义业务迁移中触发该报错，请缩短 `utf8mb4` 索引列长度（总字符数 ≤ 191）或在 MySQL 5.6 开启 `innodb_large_prefix=ON` + `ROW_FORMAT=DYNAMIC`。

### Q3：升级时 `migrate` 提示 `checksum` 漂移？
- 磐台会对 `001`~`008` 历史迁移做严格校验和保护，**切勿直接修改历史迁移文件**；新增表或字段请追加 `009_*` 及之后的迁移键。

---

## 3. Swoole / RoadRunner / Fiber 长驻内存注意事项

- **多租户防串租户**：在 `HttpDispatcher` 或业务入口执行完请求后，务必在 `finally` 块中调用 `TenantContext::clear()`；
- **业务查询隔离**：业务代码优先通过 `TenantScopedResourceFactory::runInTenant()` 执行 CRUD，严禁在协程间复用裸数据库连接或未加租户条件的全局查询构建器；
- **当前身份清理**：测试或无状态运行环境设置 `CurrentSubject::setOverride(...)` 后，务必在 `finally` 调用 `CurrentSubject::clearOverride()`。

---

## 4. 生产部署配置参考（Nginx + PHP-FPM / 安全加固）

上线生产环境时，建议按以下基线配置 Nginx 反向代理：

```nginx
server {
    listen 443 ssl http2;
    server_name admin.example.com;

    # 1. 开启静态资源长缓存与 Gzip（确保 Vue 运行时和 10 万行 NDJSON 报表高压缩）
    gzip on;
    gzip_types application/javascript text/css application/json application/x-ndjson;

    location /static/deckcore/ {
        alias /var/www/app/public/static/deckcore/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # 2. 登录接口防爆破限流（示例：单 IP 6 次/分钟）
    location ~ ^/(flowdesk|deckcore)/auth/(credentials|login) {
        limit_req zone=dc_login burst=5 nodelay;
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # 3. 禁用流式大表导出接口缓冲，防止 10 万行报表内存堆积
    location /api/ {
        proxy_buffering off;
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

上线前 checklist：
1. 关闭 `php.ini` 中的 `display_errors = Off` 与 `expose_php = Off`；
2. 确认 HTTPS 终结后正确透传 `X-Forwarded-Proto: https`，避免 `WriteOriginGuard` 误判同源协议；
3. 若启用 `taskd` 异步任务中心，在系统 Crontab 中配置 1 条守护拉起命令并开启日志轮转。

---

## 5. 一键环境自检命令

上线前或排查异常时，随时运行内置体检命令：

```bash
# 检查 PHP 版本、PDO 驱动、数据库方言、8 组迁移一致性与静态资产完整性
php packages/php/bin/deckcore doctor --assets-dest=/path/to/public/static/deckcore
```

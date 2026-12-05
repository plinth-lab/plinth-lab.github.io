---
title: 15 分钟快速上手与 CLI 闭环
---

# 15 分钟快速上手与 CLI 闭环

`plinth-lab/deckcore` 支持 **PHP 7.2 ~ 8.5** 与 **MySQL 5.6+ / PostgreSQL 11+ / SQLite 3**。下面带你用 4 条 CLI 命令完成零摩擦初始化。

## 1. 安装 PHP 包与配套前端

```bash
composer require plinth-lab/deckcore
```

如尚未发布至私有 Composer 源，可先配置本地 `path` 仓库：

```bash
composer config repositories.deckcore path /absolute/path/to/deckcore/packages/php
composer require plinth-lab/deckcore:@dev
```

前端构建与独立 UI 库编译：

```bash
cd packages/vue-runtime
npm ci
npm run build      # 构建完整运行时资产包
npm run build:ui   # 构建独立组件库 @plinth-lab/deckcore-ui（含 .d.ts）
```

## 2. 四条 CLI 命令走通安装闭环

`bin/deckcore` 提供 `migrate`、`publish-assets`、`bootstrap-admin`、`doctor` 与一键 `install` 命令：

```bash
# 示例采用 SQLite；生产环境可替换为 MySQL / PostgreSQL DSN，并设置 DECKCORE_USER / DECKCORE_PASS
export DECKCORE_DSN="sqlite:/absolute/path/to/storage/deckcore.sqlite"

# ① 预览迁移 SQL 计划（不写库）
php packages/php/bin/deckcore migrate --dry-run

# ② 执行 001 ~ 008 全量多库迁移（幂等可重入）
php packages/php/bin/deckcore migrate

# ③ 发布前端静态资产并生成递归校验清单 manifest.json
php packages/php/bin/deckcore publish-assets \
  --assets-src=/absolute/path/to/frontend-dist \
  --assets-dest=/absolute/path/to/public/static/deckcore

# ④ 通过环境变量安全传入初始超管密码（避免密码进入 ps 进程参数）
read -s DECKCORE_ADMIN_PASS
export DECKCORE_ADMIN_PASS
php packages/php/bin/deckcore bootstrap-admin --admin-user=admin
unset DECKCORE_ADMIN_PASS

# ⑤ 运行生产级环境自检（PHP / PDO / 方言 / 8 项迁移 / 静态入口 / 登录策略）
php packages/php/bin/deckcore doctor --assets-dest=/absolute/path/to/public/static/deckcore
```

### 一键安装命令

```bash
export DECKCORE_DSN="mysql:host=127.0.0.1;port=3306;dbname=deckcore;charset=utf8mb4"
export DECKCORE_USER="root"
export DECKCORE_PASS="your-db-password"
export DECKCORE_ADMIN_PASS="StrongAdmin#2026"

php packages/php/bin/deckcore install \
  --assets-src=/absolute/path/to/frontend-dist \
  --assets-dest=/absolute/path/to/public/static/deckcore
```

::: tip 安全、幂等与历史兼容说明
- 初始密码长度要求 **6–72 字节**，重复执行 `bootstrap-admin` 不会覆盖已有账号密码；
- 若存在 SSO 登录策略，可通过 `--config=/path/to/trusted-doctor.php` 将运行时 `loginPolicy` 传入 `doctor` 检查；
- 目标目录已有历史资产时需审核版本后显式传入 `--overwrite`；
- 历史内部代号 `FLOWDESK_*` 环境变量与 `/api/flowdesk/*` 路由前缀仅保留向后兼容，新项目请统一使用 `DECKCORE_*` 与 `/api/deckcore/*`。
:::

## 3. 内置 8 组多库迁移清单

| 迁移键 | 覆盖表与能力 |
|---|---|
| `001_auth_users` | 本地账号、凭据与登录状态 |
| `002_access_rbac` | 节点角色策略与主体拒绝优先权限绑定 |
| `003_foundation` | 基础配置与表格偏好存储 |
| `004_module_runtime` | 模块运行时、文档中心、任务与通知基础表 |
| `005_audit_log` | Append-Only 审计日志与 Legal Hold 保护元数据 |
| `006_federation` | Hub-Spoke 联邦节点注册与换票密钥 |
| `007_bi_analytics` | BI 语义数据集、看板定义与只读分享表 |
| `008_tenant_isolation` | 多租户目录、配额、域名映射与租户成员表 |

## 4. 本地质量验证门禁

```bash
# 全量语法与跨版本运行时门禁（PHP 7.2 ~ 8.5）
php packages/php/bin/verify-package-release.php

# 289 条写安全与 CSRF / 权限 / 审计断言
php packages/php/bin/verify-write-security.php

# 67 条 Ed25519 离线授权与 Page Copilot 行为断言
php packages/php/bin/verify-commercial-modules.php
```

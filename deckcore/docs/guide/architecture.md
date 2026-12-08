---
title: 架构全景与多库兼容
---

# 架构全景与多库兼容

## 1. 分层设计原则

磐台（Plinth DeckCore）将后端核心与宿主 Web 框架彻底解耦：

- **零框架 PHP 内核（`packages/php/src/Core/`）**：不依赖 Laravel/ThinkPHP 内部容器或 ORM，仅依赖 `PHP >= 7.2`、`ext-json` 与 `ext-pdo`。
- **多框架适配层**：通过 `RequestContext`、`ResponseSpec`、`HttpDispatcher` 与 `PsrHttpAdapter` 适配 Laravel 10–12、ThinkPHP 5/8、Slim/Symfony（PSR-7）及原生 SAPI。
- **Vue 3 运行时与 UI 解耦（`packages/vue-runtime/`）**：
  - `src/ui/` + `src/theme/`：纯净组件库与设计 Token 引擎，可独立发布为 `@plinth-lab/deckcore-ui`；
  - `src/pages/` + `src/components/`：Schema 驱动页面引擎、类 Excel 虚拟网格、类飞书文档中心与主题工坊。

## 2. 跨代 PHP 7.2 ~ 8.5 与三库兼容红线

为保障政企存量系统与现代 PHP 8.5 集群共享同一套底座，内核严守以下工程红线：

| 维度 | 兼容范围 | 关键工程保障 |
|---|---|---|
| **PHP 版本** | `7.2` ~ `8.5` | 禁用 PHP 7.4+ typed properties 与隐式可空参数；CI 矩阵覆盖 `7.2 / 8.1 / 8.4 / 8.5` |
| **数据库** | MySQL 5.6+ / PostgreSQL 11+ / SQLite 3 | 遵守 MySQL 5.6 767B 索引限制、不依赖 MySQL 5.7+ JSON 列；`001`~`008` 迁移校验和锁定 |
| **并发与多租户** | FPM / PHP 8.1+ Fiber / Swoole | `TenantScopedResourceFactory` 结合 Fiber `WeakMap` 与 Swoole 协程上下文防串租户 |
| **加密验签** | `ext-sodium` / OpenSSL Ed25519 | `Ed25519Codec` 自动探测后端并通过 RFC 8032 测试向量确保字节级互通 |

## 3. 完整请求生命周期

一次后台页面加载或表单提交在磐台内核中的标准流转路径如下：

```text
浏览器 / Vue 3 运行时
  │  1. GET /api/deckcore/admin/bootstrap  → 获取菜单树、当前用户、权限集合与主题配置
  │  2. GET /api/biz/orders/schema         → 获取后端声明的 PageSchema JSON
  │  3. GET /api/biz/orders/list           → 拉取分页/流式数据
  │  4. POST /api/biz/orders/save          → 提交写入
  ▼
宿主框架入口（Laravel / ThinkPHP / PSR-7 / 原生 SAPI）
  ▼
HttpDispatcher + 中间件链
  ├── AuthManager              （四模式身份解析与 Session/Token 校验）
  ├── TenantResolver           （可选：多租户上下文绑定，Fiber/Swoole 隔离）
  ├── WriteOriginGuard         （写请求统一校验 Sec-Fetch-Site / Origin / CSRF Token）
  ├── AccessDecisionService    （节点级拒绝优先 RBAC 鉴权）
  └── 业务 Handler / Service   （FieldConfigRuntime + DataScopeSqlBuilder + 同事务 AuditLogger）
```

## 4. 内置 001~008 数据库迁移体系

执行 `php packages/php/bin/deckcore migrate` 时，内核通过 `FoundationMigrationCatalog` 按序校验并执行 8 组基础迁移（默认表前缀 `deckcore_`，支持自定义前缀或历史 `flowdesk_` 前缀）：

| 迁移组 | 核心表与职责 | 兼容性说明 |
|---|---|---|
| `001` | 迁移记录表、基础系统用户与会话凭据 | MySQL 5.6 767B 索引安全 |
| `002` | RBAC 角色、节点能力组、主体授权与显式拒绝策略 | 拒绝优先模型，支持 `node_key` 隔离 |
| `003` | Append-Only 审计日志与法律保全区间（Legal Hold） | 支持 30 天最小留存与防篡改导出 |
| `004` | 动态扩展字段配置（`field_config`）与分组排序 | 业务表仅需单列 `TEXT`/`MEDIUMTEXT` |
| `005` | 用户表格偏好、列显隐与筛选方案预设 | 跨设备持久化保存 |
| `006` | 类飞书知识文档中心（文档树、正文块、历史版本） | 纯内网存储，无外部云依赖 |
| `007` | 多后台联邦节点（Hub-Spoke）与单点换票 Nonce | 共享原子 Nonce 防重放 |
| `008` | SaaS 多租户目录、配额限制与嵌入式 BI 看板 | 支持 `expected_revision` 乐观锁 |

> **升级红线**：`001`~`008` 历史迁移的 SQL 与 checksum 已锁定，二开新增业务表请另建业务迁移或从 `009_*` 起追加。

## 5. 仓库目录一览

```text
deckcore/
├── .github/workflows/deckcore-ci.yml   # 4 版本 PHP + MySQL 5.6 + PG 15 自动化门禁
├── packages/
│   ├── php/                            # plinth-lab/deckcore 零框架内核
│   │   ├── bin/deckcore                # CLI 安装器（install / migrate / bootstrap-admin / doctor）
│   │   ├── bin/verify-*.php            # 发布验证 / 写安全验证 / 商业模块验证
│   │   ├── examples/                   # Laravel 11 & ThinkPHP 8 完整接入示例
│   │   └── src/Core/                   # Auth / Access / Audit / Federation / Analytics / License / Tenant
│   └── vue-runtime/                    # Vue 3 + TypeScript 前端运行时与独立 UI 库
└── website/                            # 磐台品牌官网、交互演示沙盒与文档站（本站）
```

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

## 3. 仓库目录一览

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

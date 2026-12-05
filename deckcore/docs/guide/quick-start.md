---
title: 快速开始
---

# 快速开始

磐台（Plinth DeckCore）提供 **直接用版（Turnkey）** 与 **完全壳二开版（Framework / SDK）** 两种接入方式，均原生支持 **MySQL 5.6+ / PostgreSQL 11+ / SQLite 3** 与 **PHP 7.2 ~ 8.5**。

## 方式一：CLI 四条命令 3 分钟初始化（SQLite / MySQL / PostgreSQL）

```bash
# 1. 配置数据库连接（默认 SQLite 即可零依赖启动）
export FLOWDESK_DSN="sqlite:/tmp/deckcore.sqlite"
export FLOWDESK_ADMIN_PASS="Admin#2026!"

# 2. 执行内置多库迁移（001 ~ 008）
php packages/php/bin/deckcore migrate

# 3. 初始化超级管理员账号与默认角色策略
php packages/php/bin/deckcore bootstrap-admin

# 4. 运行环境自检（检查 PHP 版本、PDO 驱动、迁移一致性与关键目录）
php packages/php/bin/deckcore doctor
```

::: tip 生产环境切换数据库
将 `FLOWDESK_DSN` 替换为 `mysql:host=127.0.0.1;port=3306;dbname=deckcore;charset=utf8mb4` 或 `pgsql:host=127.0.0.1;port=5432;dbname=deckcore`，并设置 `FLOWDESK_USER` 与 `FLOWDESK_PASS` 即可，所有 8 组历史迁移自动适配对应方言。
:::

## 方式二：接入 Laravel 11 / ThinkPHP 8（完全壳二开版）

仓库 `packages/php/examples/` 已内置可直接复制使用的完整宿主接入示例：

- **Laravel 11 示例**：`packages/php/examples/laravel-11/`
- **ThinkPHP 8 示例**：`packages/php/examples/thinkphp-8/`

核心接入仅需通过 `DeckCoreStarterKit` 组装并委托路由给 `DeckCoreKernel`：

```php
<?php

use Plinth\DeckCore\Core\Database\PdoConnection;
use Plinth\DeckCore\Core\Host\DeckCoreStarterKit;
use Plinth\DeckCore\Core\Http\RequestContext;

$db = new PdoConnection($pdo);
$kit = new DeckCoreStarterKit($db, [
    'autoMigrate' => true,
    'nodeKey' => 'default',
    'biLlmConfig' => [
        'base_url' => getenv('DECKCORE_LLM_BASE_URL') ?: 'https://api.openai.com/v1',
        'api_key' => getenv('DECKCORE_LLM_API_KEY') ?: '',
        'model' => getenv('DECKCORE_LLM_MODEL') ?: 'gpt-4o-mini',
    ],
]);

$response = $kit->handle(RequestContext::fromGlobals());
```

## 前端独立 UI 库接入

```bash
cd packages/vue-runtime
npm install
npm run typecheck
npm run build:ui
```

构建完成后产出独立组件包及完整 TypeScript 声明文件 `dist-ui/types/ui/library.d.ts`，`src/ui/` 与 `src/theme/` 保持零业务反向依赖，可直接引入任意 Vue 3 项目。

## 本地完整验证门禁

```bash
# PHP 7.2 / 8.5 全量包验证、289 条写安全断言、67 条商业模块断言
php packages/php/bin/verify-package-release.php
php packages/php/bin/verify-write-security.php
php packages/php/bin/verify-commercial-modules.php
```

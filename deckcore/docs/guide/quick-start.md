---
title: 3 分钟演示 / 15 分钟正式接入
---

# 3 分钟演示 / 15 分钟正式接入

磐台支持 **PHP 7.2 ~ 8.5** 与 **MySQL 5.6+ / PostgreSQL 11+ / SQLite 3**。时间口径统一如下：

- **本地 SQLite / Docker 演示约 3 分钟**：指代码、依赖或镜像已准备好后的启动与登录时间；首次下载、npm 构建及 Docker 构建耗时另计。
- **宿主框架正式接入约 15 分钟**：指框架、数据库与前端资产已就绪时完成最小接线和登录验证；业务迁移、SSO 申请及生产安全验收不在该时间内。

## 从空目录到登录后台：完整 5 步

以下使用仓库已有 `apps/demo-server/` 演示服务，首次访问自动初始化 SQLite、运行迁移并创建管理员，无需先安装 Composer 依赖或配置 MySQL。代码来自有访问权限的交付仓库；尚无权限时先[申请 PoC](/pricing)。

### 第 1 步：获取代码

在一个空工作目录执行：

```bash
git clone https://github.com/plinth-lab/deckcore.git .
```

这是受控上游仓库，需要已授权的 GitHub 身份。若拿到的是交付压缩包，将其解压到空目录并进入仓库根目录即可，后续命令相同。

### 第 2 步：确认本地环境

准备 PHP CLI（7.2 ~ 8.5，启用 PDO / `pdo_sqlite`）、Node.js 22 与 npm。检查命令：

```bash
php -v
php -r 'exit(extension_loaded("pdo_sqlite") ? 0 : 1);'
node --version
npm --version
```

第二条命令退出码非 0 表示 SQLite 驱动未就绪，应先启用扩展。演示使用本地文件库，数据目录需可写。

### 第 3 步：构建演示前端资产

从仓库根目录执行，构建输出直接放入演示服务静态资源目录：

```bash
(
  cd packages/vue-runtime
  npm ci
  DECKCORE_OUT_DIR="$PWD/../../apps/demo-server/public/static/deckcore" npm run build
)
```

该步骤只构建完整后台运行时，不需要额外执行独立 UI 库构建。若交付包已包含该目录的资产，可跳过构建。

### 第 4 步：启动 PHP 内置服务

仍在仓库根目录执行，并保持终端运行：

```bash
export DECKCORE_DEMO_AUTOLOGIN=0
export DECKCORE_ADMIN_USER=admin
export DECKCORE_ADMIN_PASS=deckcore123
php -S 127.0.0.1:8100 \
  -t apps/demo-server/public \
  apps/demo-server/public/index.php
```

显式设置 `DECKCORE_DEMO_AUTOLOGIN=0`，才能验证账号密码登录；演示服务默认可自动登录。SQLite 文件首次访问后生成于 `apps/demo-server/storage/deckcore-demo.sqlite`。

### 第 5 步：访问并登录

浏览器访问 **<http://127.0.0.1:8100/deckcore>**，使用初始账号 **`admin`**、密码 **`deckcore123`** 登录。进入后打开“订阅订单”等菜单，确认列表加载，并尝试新增或编辑一条演示记录，完成登录到业务操作的闭环。

这组凭据仅用于本机演示。使用独立浏览器会话可避免旧的自动登录会话干扰验证；已有 SQLite 数据不会因重启或修改环境变量而重置密码。PHP 内置服务器与演示安全配置仅适用于演示，正式接入应使用宿主认证、安全策略和生产 Web 服务。

## Docker 演示：同一套登录体验

已有 Docker 与 Compose、并已获取仓库时，在仓库根目录执行：

```bash
DECKCORE_DEMO_AUTOLOGIN=0 \
DECKCORE_SSO_SECRET=replace-with-your-random-32byte-secret \
docker compose -f apps/demo-server/docker-compose.yml up -d --build
```

> **安全提示**：开启 `DECKCORE_DEMO_AUTOLOGIN=0` 进入真实登录模式后，三节点联邦 SSO 签票与验票会强制拒绝默认演示密钥，**必须同时设置自定义 `DECKCORE_SSO_SECRET`**（三节点需保持一致）。

访问 **<http://127.0.0.1:8100/deckcore>**，账号仍为 `admin` / `deckcore123`。首次镜像构建需要下载基础镜像与前端依赖，不计入 3 分钟；已构建后再次启动可省略 `--build`。数据库保存在 Compose 命名卷中，重启不会重新初始化管理员。

当前文件是 SQLite 演示镜像构建方案，不代表已发布可匿名拉取的正式镜像或生产安装向导。Compose 示例将端口映射到宿主，务必在受控演示环境使用；生产部署需另行配置网络边界、凭据、备份与安全策略。

## 模块可按需裁剪

**不装 AI、不装 Go taskd，也能零额外服务依赖先上线核心后台。** 这里的“零依赖”指不需要 Redis、Go、模型服务或云端授权服务等额外基础设施，仍须具备 PHP、PDO 数据库和已构建的前端静态资产。

先接入本地账号、RBAC、Schema 页面、核心 CRUD 与审计；按需挂载高级模块及对应菜单。未启用 AI 时无需模型密钥；未使用任务中心时无需启动 taskd，也不要挂载其任务入口。后续可使用内网模型或自有调度系统扩展，参见[能力交付矩阵](/guide/capabilities-matrix)和[taskd 指南](/guide/taskd-async)。

## 宿主框架正式接入：约 15 分钟的最小路径

### 1. 安装 PHP 包并准备静态资产

获得 Composer 分发源权限后执行：

```bash
composer require plinth-lab/deckcore
```

如使用本地授权源码，可配置 path 仓库（替换成实际绝对路径）：

```bash
composer config repositories.deckcore path /absolute/path/to/deckcore/packages/php
composer require plinth-lab/deckcore:@dev
```

下方 CLI 示例从 DeckCore 交付仓库根目录运行；Composer 消费项目应改用 `vendor/plinth-lab/deckcore/bin/deckcore`。前端可使用交付资产，或按上文构建；独立 UI 库仅在按组件引入时执行 `npm run build:ui`。

### 2. 运行迁移、发布资产并创建管理员

先创建可写的 `storage/` 目录，将资产源和目标路径替换为实际绝对路径。数据库凭据与初始密码通过环境变量传入：

```bash
export DECKCORE_DSN="sqlite:$PWD/storage/deckcore.sqlite"
php packages/php/bin/deckcore migrate --dry-run
php packages/php/bin/deckcore migrate
php packages/php/bin/deckcore publish-assets \
  --assets-src=/absolute/path/to/frontend-dist \
  --assets-dest=/absolute/path/to/public/static/deckcore

# 终端隐藏输入初始管理员密码，按回车结束（bash / zsh）。
read -rs DECKCORE_ADMIN_PASS
export DECKCORE_ADMIN_PASS
php packages/php/bin/deckcore bootstrap-admin --admin-user=admin
unset DECKCORE_ADMIN_PASS

php packages/php/bin/deckcore doctor \
  --assets-dest=/absolute/path/to/public/static/deckcore
```

密码长度要求 6–72 字节；重复创建不会覆盖已有密码。已有资产的覆盖需审核版本后显式传入 `--overwrite`。MySQL / PostgreSQL 使用相应 DSN，并设置 `DECKCORE_USER` / `DECKCORE_PASS`。`install` 可依次执行迁移、发布资产、创建管理员与自检；它不会自动替宿主挂载 HTTP 路由。

### 3. 挂载宿主入口并验证登录

按[Laravel / ThinkPHP / PSR-7 接入](/guide/frameworks)挂载 HTTP 入口、会话、认证与静态资源，使用上一步设置的管理员凭据登录，并验证一条受权限保护的业务操作。DemoApp 不是生产宿主的替代实现。

历史迁移 `001`–`008` 不应改写；新增迁移只追加。历史 `FLOWDESK_*` 与 `/api/flowdesk/*` 别名保留兼容，新接线优先使用 `DECKCORE_*` 与 `/api/deckcore/*`。出现问题先查看[排障 FAQ](/guide/faq-troubleshooting)。

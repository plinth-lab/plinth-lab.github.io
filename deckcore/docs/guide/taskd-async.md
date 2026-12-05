---
title: 可选 taskd 异步任务中心与部署边界
---

# 可选 Go taskd 异步任务中心

**taskd 是可选组件，核心后台不依赖它启动。** 本地账号、RBAC、Schema 页面和同步业务 CRUD 可以先上线，不必安装 Go、Redis 或任务守护进程。需要异步导出、重试或统一定时调度时，再接入 taskd，也可以由宿主使用已有任务系统。

## 1. 当前交付内容与获取方式

仓库已有 PHP 客户端 `packages/php/src/Task/TaskdClient.php`、任务中心代理 `TaskHandler.php` 和前端任务中心页面。**当前仓库未附带 Go taskd 源码、可下载二进制或 `taskd-ensure.sh` 守护脚本**；不能把 PHP 包安装成功等同于任务引擎已经部署。

需要该组件时，通过[版本与定价页的 PoC 入口](/pricing)申请配套交付，或与维护方确认现有 taskd 服务的兼容版本。不要从未核实的下载地址获取二进制。交付清单至少应包含：

- 对应操作系统与 CPU 架构的二进制、版本号、校验和及变更说明；
- 与 PHP 客户端匹配的 HTTP API、`X-Taskd-Token` 鉴权方式、监听地址和配置说明；
- 可直接使用的启动命令、执行用户、工作目录、持久化目录和日志路径；
- systemd / Supervisor 配置，或带单实例锁的 `taskd-ensure.sh`，以及安装、升级与停机步骤；
- 任务持久化、故障恢复、重试与多机协调机制的实际说明及验收用例。

没有拿到匹配版本和启动说明前，taskd 部署状态应标为“待验证”。仅使用核心后台的团队可跳过本页其余部署步骤，并不展示任务中心菜单。

## 2. 二进制与守护脚本如何部署？

以下以 Linux 为例。**`delivery/` 是收到的配套交付包在本机的暂存目录约定，不是仓库自带目录**；真实文件名、启动参数、运行用户及服务单元应以交付包为准。

1. 核对架构和校验和，确认包中的任务存储、监听与认证配置。
2. 用最小权限的专用用户运行；仅向 PHP 宿主开放任务 API，令牌不进入前端、不提交仓库。
3. 将二进制安装到固定目录，持久化任务库与日志放到独立的可写目录。例如由部署管理员执行：

   ```bash
   sudo install -m 0755 ./delivery/taskd /usr/local/bin/taskd
   ```

4. 按随包说明安装并调整 systemd / Supervisor 服务定义，再启动守护服务。若交付包明确提供了 `taskd.service`，并已校验其执行路径、环境与权限，可执行：

   ```bash
   sudo install -m 0644 ./delivery/taskd.service /etc/systemd/system/taskd.service
   sudo systemctl daemon-reload
   sudo systemctl enable --now taskd
   sudo systemctl status taskd --no-pager
   ```

5. 若交付方式是 `taskd-ensure.sh`，先按随包说明配置脚本并验证进程检查、锁与退出码，再安装：

   ```bash
   sudo install -m 0755 ./delivery/taskd-ensure.sh /usr/local/bin/taskd-ensure.sh
   ```

   可在专用运行用户的 Crontab 中配置下面一条守护检查；日志目录须由该用户可写：

   ```cron
   * * * * * /usr/local/bin/taskd-ensure.sh >> /var/log/taskd-watch.log 2>&1
   ```

systemd、Supervisor 与 Crontab 守护择一管理同一进程，避免相互抢启动。上述命令不会生成缺失的脚本或配置文件，也不假设未知的 taskd 命令行参数。无论采用哪种守护方式，都要验证进程异常退出后可恢复，以及恢复后不会重复执行已完成业务。

## 3. 在已配置认证的 PHP 宿主挂载 TaskHandler

将以下代码加到宿主现有的 `$kernel` 初始化之后。宿主应先完成身份、管理员权限与写请求安全配置；任务代理本身不能替代这些安全接线。不要在未部署任务引擎时挂载菜单和代理入口。

```php
<?php

use Plinth\DeckCore\Task\TaskHandler;

$taskdToken = getenv('DECKCORE_TASKD_TOKEN');
if ($taskdToken === false || $taskdToken === '') {
    throw new RuntimeException('DECKCORE_TASKD_TOKEN must be configured.');
}

$kernel->mount(new TaskHandler([
    'taskdConfig' => [
        'url' => getenv('DECKCORE_TASKD_URL') ?: 'http://127.0.0.1:8090',
        'token' => $taskdToken,
    ],
]), '/api/deckcore/taskd');
```

`8090` 是当前 PHP 客户端的默认端口，实际地址应与二进制配置一致。若任务引擎不在同机，通过受控内网或具备 TLS 的代理访问；不要公开无保护的任务执行接口。执行器仅允许已登记的业务 handler，不能把用户输入直接拼成 shell 命令。

## 4. 当前代理能力与边界

下表路径均相对 `/api/deckcore/taskd`，实际结果依赖所接 taskd 的匹配实现：

| 场景 | 已有代理路径 | 验收重点 |
|---|---|---|
| 任务与调度总览 | `GET /overview` | 队列、任务与服务状态是否真实可读 |
| 队列保存与启停 | `POST /queue/save`、`POST /queue/toggle` | 权限、并发配置与持久化 |
| 定时调度 | `POST /cron/save`、`POST /cron/delete`、`POST /cron/trigger` | 时区、表达式、手动触发及调度去重 |
| 异步派发 | `POST /job/dispatch` | 返回任务标识、执行器与 handler 白名单 |
| 重试与详情 | `POST /job/retry`、`GET /job/detail` | 重试后幂等、状态与日志可追踪 |

当前代理没有独立的取消任务端点，不能承诺“一键取消任意任务”。群推、通知与告警需要宿主及通知通道另行接线；不把调度接口等同于完整群订阅系统。产品交付状态见[能力交付矩阵](/guide/capabilities-matrix)。

## 5. 多机防重与业务幂等原则

### 单机守护锁不等于跨机任务锁

`taskd-ensure.sh` 的进程锁即使正确实现，也只保护该机器上的进程数量。两台机器各自启动独立引擎，不会因为脚本有锁就自动成为安全的共享调度集群。

未经集群验收，采用**单一调度入口、单个权威任务存储**，应用多机统一向该入口派发。多机高可用必须先确认引擎支持共享存储、任务原子认领、租约与超时回收；若无法确认，应保持单调度实例，由运维控制主备切换，不能让两台调度器同时触发同一 Cron。

### 使用稳定去重键，业务处理仍须幂等

`TaskdClient::dispatch()` 可传 `unique_key`、`partition_key`、`max_retries` 与 `retry_delays`。例如在已创建的 `$client` 上派发：

```php
$job = $client->dispatch('reports.daily', ['2026-12-01'], [
    'queue' => 'reports',
    'unique_key' => 'reports:tenant-42:daily:2026-12-01',
    'partition_key' => 'tenant-42',
    'max_retries' => 3,
    'retry_delays' => [10, 60, 300],
]);
```

`reports.daily` 只是示例 handler，必须自行实现并在引擎端登记。去重键应包含租户、业务对象、操作及批次 / 时间窗口，不能每次随机生成；`partition_key` 用于表达同组任务的协调意图。字段可传递不等于分布式去重已经实现，去重范围、有效期、完成任务再派发和分区顺序保证必须以引擎行为验收。

以“任务可能至少执行一次”设计业务：数据库用唯一约束和事务状态流转阻止重复落库；外部写操作使用下游幂等键，并记录业务回执。网络超时后先查执行结果再决定重试；避免在尚未提交数据库事务时直接发送不可撤回的消息，可用事务 Outbox 配合投递记录。不要承诺仅凭队列参数即可获得端到端 exactly-once。

上线前至少验证重复派发、超时重试、执行中崩溃、主备切换及重复通知五类场景，确认任务状态、最终业务结果与审计记录一致。

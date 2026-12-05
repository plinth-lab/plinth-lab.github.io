---
title: taskd 异步任务中心与 Crontab 替代
---

# 轻量 Go `taskd` 异步任务中心与 Crontab 替代指南

> 彻底告别“Crontab 散落在五六台机器上没人记得”“PHP 跑大数据导出 504 超时”“定时任务半夜挂了没人知道”。

---

## 1. 为什么用 `taskd` 替代传统 Crontab？

| 痛点 | 传统服务器 Crontab + PHP CLI | 磐台 + 轻量 Go `taskd` 任务中心 |
|---|---|---|
| **配置与维护** | 需 SSH 登录各台机器改 `crontab -e`，极易漏配或误删 | **后台可视化统一管理**，权限与审计留痕全打通 |
| **常驻守护** | 需额外配 Supervisor / Systemd | **系统 Crontab 只需配 1 条守护命令** 即可确保 `taskd` 常驻 |
| **异步长任务** | PHP-FPM 跑大表导出容易 60s 504 超时 | 请求立即返回任务 ID，`taskd` 后台流式执行，前端追踪进度 |
| **故障与排障** | 报错埋在 `/var/log/` 里，失败只能手动重跑 | 后台一键查看运行日志、失败自动重试、人工一键重跑或取消 |

### 系统 Crontab 唯一需要配置的一条守护命令

```cron
# 每分钟检测一次：若 taskd 未运行则自动拉起，已有进程则直接退出（单实例锁）
* * * * * /usr/local/bin/taskd-ensure.sh >> /var/log/taskd-watch.log 2>&1
```

---

## 2. 在 PHP 宿主中挂载 `TaskHandler`

`TaskHandler` 采用零框架设计，只需挂载到 `DeckCoreKernel` 并配置 `taskd` 地址与访问令牌即可自动暴露完整任务管理接口：

```php
<?php

use Plinth\DeckCore\Core\Http\DeckCoreKernel;
use Plinth\DeckCore\Task\TaskHandler;

$kernel = (new DeckCoreKernel())
    ->mountStandardHost()
    ->mount(new TaskHandler([
        'taskdConfig' => [
            'url' => getenv('DECKCORE_TASKD_URL') ?: 'http://127.0.0.1:9091',
            'token' => getenv('DECKCORE_TASKD_TOKEN') ?: 'your-shared-secret',
        ],
    ]), '/api/deckcore/taskd');
```

---

## 3. 内置管理端点与能力一览

| 场景 | 能力说明 |
|---|---|
| **任务总览（`/overview`）** | 实时展示运行中、排队中、今日成功/失败任务数与 Worker 健康状态 |
| **定时调度管理** | 后台可视化新建/启停/修改 Cron 定时表达式（内置 `FdCronInput` 可视化组件） |
| **异步队列追踪** | 对接 AI 数据导出、大表流式 Excel 导出、批量数据同步等长耗时任务 |
| **失败重试与取消** | 支持对卡住或失败的任务一键取消、立即手动触发或重跑 |
| **实时日志与通知** | 后台直接查看标准输出与错误日志，任务完成或失败自动推送站内通知 / 飞书告警 |

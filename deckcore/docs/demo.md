---
title: 在线交互演示
---

# 在线交互演示沙盒

本页运行在纯静态站点上，无需连接后端即可直接体验 **磐台（Plinth DeckCore）** 的三项核心前端与 AI 交互能力：

- **类 Excel 30,000 行高密度虚拟网格**（实测客户端多列排序耗时与首列冻结）
- **AI 辅助分析（Page Copilot）**（展示敏感字段入模前自动脱敏、统计信号与双模式归因）
- **多容器主题工坊与信息密度切换**（体验商业主题预设与三档密度实时切换）

---

## 1. 类 Excel 30,000 行虚拟网格（实测排序与首列冻结）

点击切换渠道筛选、点击列排序按钮观察真实排序耗时（毫秒级），并可一键冻结首列横向滚动体验高密度数据浏览：

<ExcelGridSandbox />

---

## 2. AI 辅助分析（Page Copilot）沙盒

切换不同运营场景，查看 `PageCopilotService` 在调用模型前如何自动剥离 `route_query`、`user_phone`、`password_hash`、`api_key` 等敏感信息，并在无 LLM 环境下无缝降级为确定性规则分析：

<PageCopilotSandbox />

---

## 3. 商业主题预设与信息密度工坊

体验磐台基于 CSS 语义 Token 与 `WeakMap` 容器隔离的主题切换效果，支持同一页面内多容器独立主题互不串扰：

<ThemePreviewSandbox />

---

## 需要体验完整真后端（登录 / RBAC / 审计 / 飞书文档保存）？

请前往 [快速开始](/guide/quick-start)，通过内置 SQLite 或轻量 Docker 在本地 3 分钟启动完整前后端演示环境。

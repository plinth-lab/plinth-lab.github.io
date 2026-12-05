---
title: 前端 SDK、Excel 网格与主题工坊
---

# 前端 SDK、类 Excel 网格与主题工坊

`packages/vue-runtime/` 基于 Vue 3.5 + TypeScript + Vite 7 + Tailwind CSS v4 构建，坚持**“UI 与主题层零反向依赖业务层”**的强边界。

## 1. 独立 UI 组件库（`@plinth-lab/deckcore-ui`）

执行 `npm run build:ui` 后独立打包 `src/ui/` 与 `src/theme/`，产出 ESM 模块与完整 `.d.ts` 类型声明：

- **基础与表单控件**：`FdButton`、`FdInput`、`FdSelect`、`FdVirtualSelect`、`FdVirtualTreeSelect`、`FdDatePicker`、`FdCronInput`、`FdFilterBuilder`、`FdTagInput`；
- **布局与反馈**：`FdDialog`、`FdDrawer`、`FdSplitPane`、`FdTabs`、`FdStepper`、`FdContextMenu`、`FdToastViewport`（支持错误弹窗点击复制）；
- **数据展示**：`FdDataGrid`、`FdMetricCard`、`FdPagination`、`FdCodeViewer`、`FdImageLightbox`。

## 2. 类 Excel 高密度虚拟网格（`ExcelPreviewGrid`）

专为高频运营分析与大表核对场景打磨：

- 30,000 行前端双列排序实测约 **23 ms**；
- 支持表头图钉冻结、列宽调整、快捷键复制与 CSV / Excel 导出；
- 配合后端无 `COUNT(*)` 游标分页与流式查询取消（`QueryCancellationHandler`），避免大表慢查询拖垮数据库。

## 3. 类飞书内嵌知识文档中心（`DocCenterPage`）

基于 TipTap 深度封装的富文档编辑器与知识库目录树，支持在运营后台内直接沉淀指标口径、排障手册与发版说明，无需频繁跳转外部文档工具。

## 4. 主题工坊与 `WeakMap` 多容器隔离

- 所有设计语言收敛至语义 CSS Token（`src/theme/tokens.css`）；
- 通过 `WeakMap` 为不同挂载容器维护独立主题上下文，即使在微前端或同一页面嵌入多个子后台实例，也不会发生主题变量污染；
- 体验实时切换效果，请访问 [在线交互演示](/demo)。

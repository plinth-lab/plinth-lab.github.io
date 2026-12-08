# 前端开发手册：SDK 接口、自定义 Vue 页与标准页面局部扩展

> 本文面向**所有使用磐台（Plinth DeckCore）的开发者**，覆盖三类高频场景：
> 1. **在正常使用的 Schema 功能页里局部加 JS / 插自定义组件**（工具栏挂件、自定义单元格渲染、自定义表单字段控件与校验）；
> 2. **自己写完全独立的特殊功能 Vue 页面**并无缝接入菜单、KeepAlive 多标签与请求体系；
> 3. **消费独立 UI 组件库 `@plinth-lab/deckcore-ui`** 与容器级 `WeakMap` 主题隔离。

---

## 1. 前端入口与消费方式（先分清两个包）

| 入口 / 产物 | 位置 | 包含内容 | 接入方式 |
| :--- | :--- | :--- | :--- |
| **运行时 SDK（源码内扩展）** | `packages/vue-runtime/src/sdk/index.ts`（由 `src/main.ts` 统一 re-export） | `registerToolbarWidget`、`registerCellRenderer`、`registerFieldAdapter`、`registerDeckCoreCustomField`、`registerCustomPage`、`registerCommandEntityResolver` | 在 `packages/vue-runtime/src/main.ts`（或你的扩展入口模块）导入并注册后执行 `npm run build` 产出 `dist-runtime/` |
| **独立 UI 库（可外发消费）** | `packages/vue-runtime/src/ui/library.ts` → `npm run build:ui` 产出 `dist-ui/` | 112 个 UI 原语组件（`FdDataGrid`、`FdVirtualSelect`、`FdVirtualTreeSelect`、`FdImageLightbox` 等）+ 主题运行时（`applyFlowDeskTheme`、`registerThemePreset`） | 外部 Vue 3 项目引入 `dist-ui/flowdesk-ui.es.js` + `dist-ui/flowdesk-ui.css`（或发布私服包 `@plinth-lab/deckcore-ui`） |
| **宿主 HTML UMD 直引** | `dist-runtime/flowdesk.umd.js` + `dist-runtime/flowdesk.css` | 完整中后台壳、多标签、Schema 引擎 | PHP 模板页直接 `<script src="/static/deckcore/flowdesk.umd.js">` 挂载 |

---

## 2. 在正常 Schema 功能页里「另外加 JS 处理」或「插自定义组件」

标准 Schema 列表页 95% 都能直接用，遇到个别奇奇怪怪的业务需求时，**不用把整页重写成 Vue 页**，用下面 3 个官方扩展槽精准注入即可（全部在 `src/main.ts` 或被 `main.ts` 引入的 `src/extensions.ts` 中注册）。

### 2.1 在工具栏插入自定义按钮 / Vue 组件（`registerToolbarWidget`）

> 真实签名：`registerToolbarWidget(id: string, widget: Omit<FlowDeskToolbarWidget, 'id'>): () => void`（**两个参数**）。

```ts
import { h } from 'vue'
import { registerToolbarWidget } from './sdk'

const dispose = registerToolbarWidget('orders-push-wecom', {
  position: 'after', // 'before' | 'after'
  order: 10,
  // 只在指定 page.key 的页面显示，不影响其他页面
  match: (schema) => schema.page?.key === 'demo-orders',
  render: ({ schema, filters, selectedRowCount, loading }) =>
    h(
      'button',
      {
        type: 'button',
        disabled: loading,
        class: 'fd-ui-btn fd-ui-btn--sm',
        onClick: async () => {
          // 注意：本地 Vite 开发代理默认转发 /api/deckcore 与 /api/flowdesk 前缀
          await fetch('/api/deckcore/biz/push-wecom', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ page: schema.page?.key, filters, selectedRowCount })
          })
          alert(`已推送当前筛选条件（已勾选 ${selectedRowCount} 行）`)
        }
      },
      selectedRowCount > 0 ? `推送已选 (${selectedRowCount})` : '推送企微群'
    )
})
```

> 如需复杂弹窗/交互，把 `render` 换成 `component: MyToolbarWidgetVue`，框架会自动传入 `schema`、`filters`、`selectedRowCount`、`loading` 四个 props。

### 2.2 在表格列里注入自定义渲染与点击 JS（`registerCellRenderer`）

> **真实匹配优先级**（按顺序命中即止，**不读取** `column.renderer` 键）：
> 1. `${pageKey}:${column.key}`（最精准，仅对指定页面指定列生效）
> 2. `type:${column.type}`（按列类型全局生效）
> 3. `${column.type}`（列类型简写）
> 4. `column:${column.key}`（按列名全局生效）

```ts
import { h } from 'vue'
import { registerCellRenderer } from './sdk'

// 精准匹配 demo-orders 页面的 health_score 列
registerCellRenderer('demo-orders:health_score', ({ value, row, column, rowIndex, schema }) => {
  const score = Number(value || 0)
  const color = score >= 80 ? '#16a34a' : score >= 50 ? '#d97706' : '#dc2626'
  return h(
    'span',
    {
      style: { color, fontWeight: 600, cursor: 'pointer' },
      onClick: () => console.log('点击单元格', { row, col: column.key, rowIndex, page: schema.page?.key })
    },
    `${score} 分`
  )
})
```

后端 PHP 列保持标准声明即可（注意表格列标题键是 `title`）：`$table->text('health_score', '健康度')`。渲染函数返回 `null` / `undefined` 时自动回退框架默认渲染。

### 2.3 在标准表单里注入自定义控件与校验 JS（`registerFieldAdapter`）

`FieldAdapter` 必须完整实现 `normalizeInitial`、`serialize`、`validate`、`detail` 四个方法，校验错误项必须包含 `{ code, message }`：

```ts
import { registerFieldAdapter } from './sdk'
import GeoPickerField from './components/GeoPickerField.vue'

// 默认禁止重复覆盖已通过 SDK 注册的同名适配器；如需覆盖传 { replace: true }
registerFieldAdapter('geo-picker', {
  control: GeoPickerField,
  normalizeInitial: (value) => (value == null ? '' : String(value)),
  serialize: (value) => String(value ?? '').trim(),
  validate: (value) => {
    const text = String(value ?? '').trim()
    if (!text.includes(',')) {
      return { valid: false, issues: [{ code: 'INVALID_GEO', message: '请输入有效经纬度（lat,lng）' }] }
    }
    return { valid: true, issues: [] }
  },
  detail: (value) => ({ text: String(value || '-') })
})
```

- **自定义控件 `GeoPickerField.vue` 最小契约**：接收 `props: { modelValue: unknown; field: FlowDeskField; values: Record<string, unknown> }`，值变更时 `emit('update:modelValue', nextValue)`。
- **后端表单字段引用**：在 `PageFormSectionBuilder` 中使用 `['key' => 'location', 'label' => '坐标', 'type' => 'geo-picker']` 即可自动命中该适配器。

---

## 3. 自己写完全独立的特殊功能 Vue 页面（`registerCustomPage`）

### 第 1 步：编写 Vue 3 页面组件

框架通过 `CustomPageHost.vue` 自动注入 `context: FlowDeskCustomPageContext`：
- `context.menu` / `context.tab` / `context.filters` / `context.active`
- `context.requestJson(url, options)`：携带同源 Cookie、自动解包标准响应并统一错误处理（若后端启用了 `WriteOriginGuard` 的 `requireCsrfToken`，请先从 `/api/flowdesk/auth/status` 读取 `csrf_token` 并通过 `headers: { 'X-CSRF-Token': token }` 传入）
- `context.refresh()` / `context.updateFilters(filters)` / `context.openTab(tabId)`

```vue
<script setup lang="ts">
import { onActivated, ref } from 'vue'
import type { FlowDeskCustomPageContext } from '../sdk'
import { FdButton, FdDataGrid, type FdDataGridColumn } from '../ui'

const props = defineProps<{ context: FlowDeskCustomPageContext }>()
const loading = ref(false)
const rows = ref<Array<Record<string, unknown>>>([
  { id: 1, region: '华东', activeUsers: 12480, revenueUsd: 48200 }
])

const columns: FdDataGridColumn[] = [
  { key: 'region', dataKey: 'region', title: '大区', width: 120 },
  { key: 'activeUsers', dataKey: 'activeUsers', title: '活跃用户', width: 140, align: 'right' },
  { key: 'revenueUsd', dataKey: 'revenueUsd', title: '当日营收 (USD)', width: 160, align: 'right' }
]

async function loadData() {
  loading.value = true
  try {
    const res = await props.context.requestJson<{ rows?: Array<Record<string, unknown>> }>('/api/deckcore/warroom/summary')
    if (Array.isArray(res?.rows)) rows.value = res.rows
  } finally {
    loading.value = false
  }
}

onActivated(() => {
  loadData()
})
</script>

<template>
  <div class="p-4 flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <h2 class="text-base font-semibold">{{ context.menu?.name || '实时作战大屏' }}</h2>
      <div class="flex gap-2">
        <FdButton size="sm" @click="context.openTab('demo-orders')">跳转到配置表</FdButton>
        <FdButton size="sm" variant="primary" :loading="loading" @click="loadData">刷新</FdButton>
      </div>
    </div>
    <div style="height: 360px">
      <FdDataGrid :columns="columns" :data="rows" row-key="id" />
    </div>
  </div>
</template>
```

### 第 2 步：在 `packages/vue-runtime/src/main.ts` 注册页面并重新构建

```ts
import { registerCustomPage } from './sdk'

registerCustomPage('biz.warroom', {
  loader: () => import('./pages/WarRoomPage.vue')
})
```

### 第 3 步：在后端 `bootstrap` 菜单中声明 `customPageKey`

```php
[
    'id'            => 'biz-warroom',
    'name'          => '实时作战大屏',
    'icon'          => 'sparkles',
    'path'          => '/deckcore/biz/warroom',
    'contentType'   => 'custom',
    'customPageKey' => 'biz.warroom',
]
```

---

## 4. 独立 UI 库与自定义主题（`WeakMap` 容器隔离）

主题运行时函数由 UI 库出口（`src/ui/library.ts` → `dist-ui/flowdesk-ui.es.js`）导出：

```ts
import './dist-ui/flowdesk-ui.css'
import { applyFlowDeskTheme, registerThemePreset } from './dist-ui/flowdesk-ui.es.js'

// 方式 A：直接通过 brandPrimary 覆盖任意内置主题的品牌主色（最简单）
applyFlowDeskTheme({ preset: 'default', brandPrimary: '#2563eb', density: 'compact' })

// 方式 B：注册完整自定义主题预设（必须包含 description 与 swatches）
registerThemePreset({
  value: 'acme-blue',
  label: 'ACME 蓝',
  description: '企业专属科技蓝主题',
  mode: 'light',
  defaultPrimary: '#2563eb',
  actionPrimary: '#2563eb',
  swatches: ['#f4f7fb', '#ffffff', '#2563eb']
})

// 容器级隔离：传入目标 DOM 节点，绝不污染宿主页面其他区域
applyFlowDeskTheme({ preset: 'acme-blue' }, document.getElementById('widget-root'))
```

---

## 5. 开发铁律：页面级弹窗必须限定在内容区内居中

> **强约束**：所有页面级弹窗（表单弹窗、功能说明/笔记弹窗、单元格详情弹窗、选区制图弹窗等）必须挂载在当前页面内容区（`:to="pageRef || undefined"`，即 `.fd-schema-page` 内）并通过 `position: absolute; inset: 0; margin: auto;` 严格在内容区居中，**严禁使用 `to="body"` 或高于左侧边栏与顶部标签栏的层级遮盖导航壳**，确保用户在弹窗打开时仍可自由切换多标签页。

## 6. 本地热更新开发与双产物构建

```bash
# 终端 1：启动本地 PHP 演示后端（默认 127.0.0.1:8100）
./scripts/demo.sh --local

# 终端 2：启动 Vite HMR（自动代理 /api/deckcore、/deckcore、/api/flowdesk、/flowdesk、/static）
cd packages/vue-runtime
npm ci
DECKCORE_DEV_PROXY_TARGET=http://127.0.0.1:8100 npm run dev

# 类型检查、契约测试与双产物构建
npm run typecheck
node --test tests/excelPreviewUx.test.mjs tests/multiContainerThemeAndBoundary.test.mjs tests/uiLibraryConsumerContract.test.mjs tests/sdkAndPlayground.test.mjs
npm run build && npm run build:ui
```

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

- 30,000 行前端双列排序通过自动化性能门禁（`< 150 ms`，Apple Silicon / Node 22 实测热排序约 **23 ms**、冷排序约 **50–120 ms**）；
- 支持表头图钉冻结、列宽调整、快捷键复制与 CSV / Excel 导出；
- 配合后端无 `COUNT(*)` 游标分页与流式查询取消（`QueryCancellationHandler`），避免大表慢查询拖垮数据库。

## 3. 类飞书内嵌知识文档中心（`DocCenterPage`）

基于 TipTap 深度封装的富文档编辑器与知识库目录树，支持在运营后台内直接沉淀指标口径、排障手册与发版说明，无需频繁跳转外部文档工具。

## 4. 主题工坊与 `WeakMap` 多容器隔离

- 所有设计语言收敛至语义 CSS Token（`src/theme/tokens.css`）；
- 通过 `WeakMap` 为不同挂载容器维护独立主题上下文，即使在微前端或同一页面嵌入多个子后台实例，也不会发生主题变量污染；
- 体验实时切换效果，请访问 [在线交互演示](/demo)。

## 5. 手把手添加一个自定义 Vue 页面

下例面向可构建源码的项目，路径以交付仓库根目录为基准；这里只展示接入代码，不要求修改框架内部组件。你需要理解 Vue 的 `<script setup>`、`ref`、模板和事件绑定，能维护普通 Vue 单文件组件即可；标准列表与表单仍可用 Schema，不必每个页面都写 Vue。

### 第 1 步：创建页面文件

新增 `packages/vue-runtime/src/custom-pages/MyOperationsPage.vue`：

```vue
<script setup lang="ts">
/** 运营自定义页面：展示独立 Vue 页面如何接入后台菜单。 */
import { ref } from 'vue'

const checkedCount = ref(0)
</script>

<template>
  <section aria-label="运营核对">
    <h1>运营核对</h1>
    <p>已确认 {{ checkedCount }} 项</p>
    <button type="button" @click="checkedCount += 1">
      确认一项
    </button>
  </section>
</template>
```

### 第 2 步：注册页面 key

在 `packages/vue-runtime/src/main.ts` 现有 `registerCustomPage` 注册区添加下面调用，置于 `mount()` 执行之前。该函数已经从 `./custom-pages/registry` 导入，不必重复导入：

```ts
registerCustomPage('app.operations', {
  loader: () => import('./custom-pages/MyOperationsPage.vue')
})
```

`registerCustomPage(key, { loader })` 按需加载页面；也可传 `{ component }` 注册已导入的组件。同名 key 会替换旧注册，业务 key 建议使用自己的前缀。不要修改注册中心实现来加入每个业务页面。

### 第 3 步：让菜单引用同一个 key

在宿主返回的 bootstrap 菜单中新增一项。以本地演示为例，修改 `apps/demo-server/src/DemoApp.php` 的 `handleBootstrap()` 返回值，在已有菜单的 `children` 数组中添加：

```php
[
    'id' => 'app-operations',
    'name' => '运营核对',
    'path' => '/deckcore/app/operations',
    'contentType' => 'custom',
    'customPageKey' => 'app.operations',
],
```

正式项目应修改自身的菜单配置或 bootstrap 构建代码，文件位置由宿主决定。菜单的 `customPageKey` 必须与注册 key 完全一致；无需为每个自定义页面再加一条 Vue Router 路由。菜单隐藏不能替代后端权限，新增业务请求仍须在服务端做鉴权。

### 第 4 步：构建、登录并验证

在 `packages/vue-runtime/` 执行 `npm run typecheck` 和 `npm run build`，把新资产发布至宿主静态目录。若按[快速上手](/guide/quick-start)使用演示服务，应继续设置该文档中的 `DECKCORE_OUT_DIR`，避免只更新默认输出目录。

登录后点击“运营核对”，按钮点击后计数应增加；关闭再打开页签检查行为符合业务预期。菜单存在但页面报“未注册”时，先核对 key 和实际部署的前端版本，再确认注册是否早于挂载执行。

## 6. 手把手添加一个自定义表单字段

简单显示控件可通过 `registerDeckCoreCustomField(key, component)` 注册（兼容旧别名 `registerFlowDeskCustomField`）。它位于 `src/runtime/customFieldRegistry.ts`，是源码接入点；若只拿到编译资产，需在交付时确认可用的扩展打包方式，不能假定该函数已暴露为浏览器全局 API。

### 第 1 步：编写遵守 v-model 契约的组件

新增 `packages/vue-runtime/src/custom-fields/CustomerNameField.vue`：

```vue
<script setup lang="ts">
/** 客户名称字段：通过标准 v-model 事件交回字符串值。 */
defineProps<{
  modelValue?: string
  readonly?: boolean
  disabled?: boolean
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
}>()

/** 将 DOM 输入值转换为字段契约中的字符串。 */
function onInput(event: Event): void {
  const input = event.target as HTMLInputElement
  emit('update:modelValue', input.value)
}
</script>

<template>
  <label>
    <span>客户名称</span>
    <input
      type="text"
      :value="modelValue ?? ''"
      :readonly="readonly"
      :disabled="disabled"
      placeholder="请输入客户名称"
      @input="onInput"
    />
  </label>
</template>
```

字段控制器传入 `modelValue`、`field`、`formValues`、`readonly`、`disabled` 及 `componentProps`，并监听 `update:modelValue`。组件应发事件交回新值，不应直接修改父表单对象；只读、禁用和空值行为都应由组件处理。示例只接收其实际使用的 props。

### 第 2 步：在入口注册组件

在 `packages/vue-runtime/src/main.ts` 的 import 区加入：

```ts
import CustomerNameField from './custom-fields/CustomerNameField.vue'
import { registerDeckCoreCustomField } from './runtime/customFieldRegistry'
```

在同文件的挂载执行前加入：

```ts
registerDeckCoreCustomField('app.customer-name', CustomerNameField)
```

注册只需执行一次；不需要把业务组件写进框架自带注册中心。需要自定义校验、序列化或详情格式化时，再使用 `src/sdk/pluginRegistry.ts` 导出的 `registerFieldAdapter()`，按 `src/runtime/fields/` 的 `FieldAdapter` 契约实现完整适配器。

### 第 3 步：在 Schema 中使用字段

以演示的“订阅订单”为例，找到 `apps/demo-server/src/DemoSchemas.php` 中已有 `customer_name` 字段定义，将它替换为：

```php
[
    'key' => 'customer_name',
    'label' => '客户名称',
    'type' => 'custom',
    'componentKey' => 'app.customer-name',
    'required' => true,
],
```

本例复用后端已存储的 `customer_name`，因此不需要新加数据库列。正式业务若新增字段 key，还必须同步后端允许写入的字段、校验与持久化逻辑；仅改前端 Schema 不会自动建列或保存新字段。更多规则见[页面 Schema、表格与表单参考](/guide/page-schema-crud)。

### 第 4 步：验证完整读写

重新类型检查、构建并发布前端资产，刷新 Schema 后打开新增 / 编辑表单：输入客户名称、提交、重新打开记录确认值已持久化；再验证空值、只读与禁用状态。无需掌握 Vue 内部机制，但必须理解 props、`update:modelValue` 事件、TypeScript 基础类型及后端字段契约。

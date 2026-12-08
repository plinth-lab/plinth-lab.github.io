---
title: Schema 属性字典
---

# Schema 属性字典

本页为后端 PHP Schema 构建器的工程参考手册，所有方法均对应 `packages/php/src/Core/` 中的真实类签名，适合日常开发直接速查。

---

## 1. 页面级：`PageSchema`

命名空间：`Plinth\DeckCore\Core\Page\PageSchema`

| 方法签名 | 说明 |
|---|---|
| `PageSchema::make($key, $title)` | 创建页面定义，`$key` 为全局唯一页面标识 |
| `->description($description)` | 页面标题下方说明文字 |
| `->density($density)` | 界面密度：`compact` / `default` / `comfortable` |
| `->listApi($url)` | 列表数据接口地址 |
| `->saveApi($url)` | 表单保存接口地址 |
| `->exportApi($url)` | CSV/Excel 导出接口地址 |
| `->exportAction($enabled = true)` | 是否在工具栏自动显示导出按钮 |
| `->filters($callback)` | 注册顶部筛选栏构建回调 |
| `->table($rowKey, $callback, $kind = 'functional')` | 注册表格，`$kind` 可选 `functional`（功能表）或 `data`（高密度报表） |
| `->form($key, $title, $callback)` | 注册弹窗/抽屉表单定义 |
| `->actions($callback)` | 注册工具栏与批量操作动作 |
| `->initialQuery($enabled = true)` | 进入页面时是否自动触发首次列表查询 |
| `->cellCopy($enabled = true)` | 开启单元格点击/快捷键复制 |
| `->reportCharts($enabled = true)` | 开启类 Excel 鼠标框选统计与内容区弹窗制图 |
| `->columnPrefs($enabled = true)` | 开启列显隐/列宽/排序偏好持久化 |
| `->searchPresets($enabled = true)` | 开启筛选方案保存与快速切换 |
| `->watermark($text, $enabled = true)` | 为当前页面内容区叠加防泄密水印 |
| `->dataScopeFeature($enabled = true)` | 声明启用行级数据范围管控 |
| `->fieldPermissionsFeature($enabled = true)` | 声明启用字段级显隐/脱敏控制 |

---

## 2. 表格容器：`Table`

命名空间：`Plinth\DeckCore\Core\Table\Table`

| 方法签名 | 说明 |
|---|---|
| `Table::functional($rowKey)` | 创建业务 CRUD 配置功能表 |
| `Table::data($rowKey)` | 创建高密度万行数据报表（自动适配虚拟滚动与框选统计） |
| `->selection($selection)` | 行选择模式：`none` / `single` / `multiple` |
| `->pageSize($pageSize)` | 默认每页条数 |
| `->pageSizes(array $pageSizes)` | 可选分页大小列表，如 `[20, 50, 100]` |
| `->simplePagination()` | 启用无总条数轻量分页（适合千万级大表） |
| `->freezeColumns($left, $lockReorder = true, $lockVisibility = true)` | 左侧冻结前 `$left` 列 |
| `->freezeRows($top, $lockDrag = true)` | 顶部冻结前 `$top` 行（如汇总行） |
| `->multiline($enabled = true, $preserveEmptyLines = true)` | 开启单元格多行显示 |
| `->autoWidthMax($width = 300)` | 自动列宽上限（像素） |
| `->cellCopy($enabled = true)` | 开启单元格复制 |
| `->column(Column $column)` | 追加一列定义 |

---

## 3. 表格列：`Column`

命名空间：`Plinth\DeckCore\Core\Table\Column`

### 3.1 列类型工厂方法

| 静态方法 | 渲染效果 |
|---|---|
| `Column::text($key, $title)` | 普通文本列 |
| `Column::link($key, $title)` | 可点击外链或路由跳转列 |
| `Column::image($key, $title)` | 缩略图列（点击支持灯箱预览） |
| `Column::media($key, $title)` | 图片/视频多媒体列（支持在线播放预览） |
| `Column::tag($key, $title)` | 彩色状态标签列（配合 `->tagTypeField()`） |
| `Column::emailTags($key, $title)` | 多邮箱/多标签折叠显示列 |
| `Column::money($key, $title)` | 千分位金额格式化列 |
| `Column::html($key, $title)` | 受控富文本/HTML 渲染列 |
| `Column::detail($key, $title)` | 点击弹窗查看长文本/JSON 详情列 |
| `Column::multiline($key, $title, array $lines)` | 单列内纵向堆叠多个字段值 |
| `Column::actions($actions, $title = '操作')` | 行尾操作按钮列（配合 `->inlineActionLimit()` 自动收纳更多） |

### 3.2 常用链式属性

| 方法签名 | 说明 |
|---|---|
| `->width($width)` / `->maxWidth($width)` | 固定列宽 / 最大列宽（像素） |
| `->fixedLeft()` / `->fixedRight()` | 固定到表格左侧 / 右侧 |
| `->alignLeft()` / `->alignCenter()` / `->alignRight()` | 列对齐方式 |
| `->copyable($copyable = true)` | 单元格悬停一键复制 |
| `->emptyValue($value)` | 空值占位符（如 `'-'`） |
| `->tagTypeField($field)` | 指定行数据中决定标签色阶的字段（`success`/`warning`/`danger`/`info`） |
| `->tagMaxVisible($maxVisible = 2)` | 多标签列最多直接显示个数 |
| `->reportRole($role)` | 报表列角色：`dimension`（维度）/ `metric`（指标） |
| `->mapped($mode = '[value]label', array $map = [])` | 字典值映射展示 |
| `->optionsApi($api)` | 从远程字典接口自动翻译 ID 为中文名 |
| `->switchAction($action, $field, array $options = [])` | 行内直接切换开关并提交接口 |
| `->editAction($action, $field = '')` | 行内双击快速编辑 |
| `->help($help)` | 表头问号提示气泡文案 |
| `->permission($permission)` | 列级权限点（无权限自动隐藏整列） |

---

## 4. 筛选器：`Filter`

命名空间：`Plinth\DeckCore\Core\Filter\Filter`

### 4.1 筛选控件工厂方法

| 静态方法 | 控件类型 |
|---|---|
| `Filter::text($key, $label = '')` | 文本输入框 |
| `Filter::select($key, $label = '')` | 单选下拉（超阈值自动切虚拟滚动） |
| `Filter::multiSelect($key, $label = '')` | 多选下拉（支持 10 万项虚拟列表与搜索） |
| `Filter::checkboxGroup($key, $label = '')` | 复选框组 |
| `Filter::treeSelect($key, $label = '')` | 树形下拉选择器 |
| `Filter::numberRange($key, $label = '')` | 数值区间（最小 ~ 最大） |
| `Filter::dateRange($key, $label = '')` | 日期范围（内置今日/近7日/本月快捷项） |
| `Filter::weekRange($key, $label = '')` / `monthRange` | 周范围 / 月范围选择器 |
| `Filter::dateTimeRange($key, $label = '')` | 日期时间范围选择器 |
| `Filter::switchField($key, $label = '')` | 布尔开关筛选 |
| `Filter::sliderRange($key, $label = '')` | 滑块区间筛选 |

### 4.2 常用链式属性与联动

| 方法签名 | 说明 |
|---|---|
| `->placeholder($placeholder)` / `->defaultValue($value)` | 占位提示与默认值 |
| `->width($width)` / `->span($span)` / `->breakAfter()` | 筛选栏宽度、跨列与强制换行 |
| `->options(array $options)` | 静态选项 `[['value' => ..., 'label' => ...]]` |
| `->optionsApi($url)` | 远程选项接口（返回 `content.items`） |
| `->frontendCacheApi($enabled = true)` | 开启前端跨页面/跨标签选项缓存 |
| `->dependsOn($fieldKey)` | 声明级联依赖的上级筛选项 |
| `->remoteOnDependencyChange($enabled = true)` | 上级变化时自动重新拉取本项远程选项 |
| `->remoteOnOpen($enabled = true)` | 下拉展开时再按需拉取远程选项 |
| `->exact()` / `->fuzzy($mode = 'contains')` | 声明精确匹配或模糊匹配语义 |
| `->reportGranularity($target, array $dimensions = [], $default = 'day')` | 报表时间粒度切换（时/日/周/月） |

---

## 5. 表单与字段：`FormSchema` & `Field`

命名空间：`Plinth\DeckCore\Core\Form\FormSchema`、`Plinth\DeckCore\Core\Form\Field`

### 5.1 表单控件全集（`Field::*`）

| 分类 | 可用静态工厂方法 |
|---|---|
| **基础输入** | `text`、`textarea`、`number`、`password`、`staticText`、`hidden` |
| **选择与开关** | `select`、`multiSelect`、`radio`、`checkbox`、`switchField` |
| **日期与时间** | `date`、`monthDay`、`dateRange`、`monthRange`、`time`、`dateTime`、`dateTimeRange` |
| **媒体与富文本** | `upload`、`imageUpload`、`richText`、`jsonEditor` |
| **复杂结构化** | `repeatableGroup`、`fieldGroup`、`fieldMatrix`、`structuredRows`、`selectionTable`、`fieldOrder` |
| **自定义组件** | `Field::custom($key, $label, $componentKey, array $componentProps = [])` |

### 5.2 表单校验与行为链式方法

| 方法签名 | 说明 |
|---|---|
| `->required($required = true, $message = '')` | 设为必填项及自定义提示文案 |
| `->requiredWhen(array $conditions, $message = '必填', $logic = 'and')` | 条件必填（如某开关开启时才必填） |
| `->maxLength($maxLength)` / `->step($step)` | 最大长度 / 数字步长 |
| `->defaultValue($value)` | 新建模式下的默认值 |
| `->noEmpty($noEmpty = true)` | 禁止提交纯空白字符串 |
| `->virtualThreshold($threshold)` | 下拉选项超过该数量自动启用虚拟滚动 |
| `FormSchema::make($key, $title)->diffConfirm($diffApi = '')` | 编辑提交前自动弹出前后字段 Diff 确认框 |
| `FormSchema::make($key, $title)->bulkCreate($tpl, $preview, $commit, $perm)` | 开启 Excel/CSV 批量导入创建流程 |

---

## 6. 动作按钮：`Action`

命名空间：`Plinth\DeckCore\Core\Action\Action`

| 方法签名 | 说明 |
|---|---|
| `Action::toolbar($key, $label)` | 表格顶部工具栏按钮 |
| `Action::row($key, $label)` | 表格行尾操作按钮 |
| `Action::batch($key, $label)` | 勾选多行后出现的批量操作按钮 |
| `->style($style)` | 样式：`primary` / `default` / `danger` / `warning` |
| `->permission($permission)` | 所需权限点（无权限自动隐藏或置灰） |
| `->form($formKey)` | 点击后打开指定的弹窗表单 |
| `->api($url)` | 直接调用指定后端接口 |
| `->confirm($title, $message)` | 执行前弹出二次确认框 |
| `->preview($enabled = true)` / `->previewApi($url)` | 高危操作先拉取变更影响预览再执行 |
| `->idempotent($requestField = 'request_id')` | 自动注入幂等请求号防重复提交 |
| `->requiresSelection($required = true)` | 必须至少勾选一行才能点击 |
| `->formExt(array $jsonFields = [], array $groups = [])` | 绑定在线动态扩展字段配置弹窗 |
| `->audit($operation, array $options = [])` | 标记操作类型供审计日志记录 |
| `->reload($reload = true)` | 执行成功后自动刷新列表 |

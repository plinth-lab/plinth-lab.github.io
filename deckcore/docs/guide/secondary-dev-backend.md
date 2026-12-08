# 后端开发与全量能力开启手册（PHP 7.2 ~ 8.5）

> 本文面向**所有使用磐台（Plinth DeckCore）开发业务后台的后端工程师**。所有类名、方法名、参数签名与契约均逐行核验自 `packages/php/src/Core/` 真实源码。

---

## 1. 通用响应契约（`Plinth\DeckCore\Core\Response\ResponseEnvelope`）

- **成功包络**：`['ret' => 1, 'msg' => 'ok', 'content' => [...]]`
- **失败包络**：`['ret' => 0, 'msg' => '错误说明', 'content' => [], 'error' => ['code' => '...', 'retryable' => false]]`

| 接口类型 | 必须返回的 `content` 字段 | 说明 |
| :--- | :--- | :--- |
| **Schema 接口** | `['schema' => $page->toArray()]` | 前端首次打开菜单标签时拉取 |
| **列表接口** | `['rows' => [...], 'total' => 128, 'page' => 1, 'pageSize' => 20, 'pagination' => ['page' => 1, 'pageSize' => 20, 'total' => 128]]` | 可选 `summary`（置顶汇总行）、`columns`（动态列）、`hasMore`（无 COUNT 分页） |
| **远程选项 `optionsApi`** | `['items' => [['value' => '1', 'label' => '名称'], ...]]` | **键名必须为 `items`**（`OptionItems::normalize()` 规范化） |
| **单条记录 `record`** | 字段键值对象 `['id' => 1, ...]` | 打开编辑/详情弹窗前拉取回填 |

---

## 2. 最小完整启动闭环（任意 PHP 7.2 ~ 8.5 框架通用）

磐台通过 `DeckCoreStarterKit` + `RequestContext` + `ResponseSpec` 屏蔽框架差异，ThinkPHP 5/6/8、Laravel 8–12、Symfony、Yii2 或原生 PHP 均可按以下闭环接入（完整框架示例见仓库 `packages/php/examples/laravel-11/` 与 `thinkphp-8/`）：

```php
<?php

declare(strict_types=1);

use Plinth\DeckCore\Core\Auth\PhpSessionStore;
use Plinth\DeckCore\Core\Database\PdoConnection;
use Plinth\DeckCore\Core\Host\DeckCoreInstaller;
use Plinth\DeckCore\Core\Host\DeckCoreStarterKit;
use Plinth\DeckCore\Core\Http\RequestContext;
use Plinth\DeckCore\Core\Http\ResponseSpec;

$pdo = new PDO('sqlite:' . __DIR__ . '/storage/app.sqlite');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db = new PdoConnection($pdo);

// 首次安装执行框架迁移 001~008 并初始化管理员（生产建议通过 CLI 执行一次）
$installer = new DeckCoreInstaller();
$installer->migrate($db);
$installer->bootstrapAdmin($db, 'admin', 'ChangeMe123!');

// 构造 StarterKit 并挂载你的业务路由
$starterKit = new DeckCoreStarterKit($db, [
    'sessionStore'  => new PhpSessionStore(),
    'authProviders' => ['local' => true],
]);

$starterKit->dispatcher()->add('GET', '/api/deckcore/biz/ping', function (RequestContext $req) {
    return ResponseSpec::json(['ret' => 1, 'msg' => 'ok', 'content' => ['pong' => true]]);
});

// 分发当前 HTTP 请求（Laravel/TP 中可在任意统一入口控制器调用）
$starterKit->handle(RequestContext::fromGlobals())->sendSapi();
```

---

## 3. 核心能力全量速查与开启方式（`DeckCore::page(...)`）

### 3.1 动态扩展表单配置（工具栏按钮 → 在线配置 `ext_json` 字段）

- **UI 位置**：页面**顶部工具栏按钮**（`scope: 'toolbar'`, `type: 'formExt'`），点击后在壳内打开独立的「扩展表单配置」管理标签页。
- **职责边界（重要）**：
  1. `PageSchema::fieldConfig()` 仅负责把已配置的扩展字段**注入到目标表单的 Schema 中**，**不会**自动修改你的业务保存接口；
  2. 业务保存接口需显式调用 `$fieldConfigRuntime->prepareSave($tableName, $input, $existingRecord)` 校验并合并 `ext_json` 后落库；编辑回填时把 `ext_json` 展开回表单字段。

```php
// 1) 构造 FieldConfigRuntime（以 PDO 适配为例）与页面 Schema 挂载
$fieldRuntime = new FieldConfigRuntime($fieldSupport);
$page = DeckCore::page('ua-apps', '应用配置')
    ->actions(function (PageActionBuilder $action) {
        $action->formExt('formExt', '扩展表单配置', ['ext_json'], ['区域与发行', '回调与开关']);
    })
    ->fieldConfig(
        'ua_apps',
        $fieldRuntime,
        PageFieldConfigBuilder::make()->form('appForm')->injectConfiguredFields(true)
    );

// 2) 业务保存接口中显式校验并合并 ext_json
$prepared = $fieldRuntime->prepareSave('ua_apps', $input, $existingRow);
if (!empty($prepared['errors'])) {
    return ResponseSpec::json(['ret' => 0, 'msg' => '扩展字段校验失败', 'errors' => $prepared['errors']], 422);
}
$extJson = json_encode($prepared['json']['ext_json'] ?? [], JSON_UNESCAPED_UNICODE);
// 将 $extJson 随主表字段一起 UPDATE/INSERT 落库
```

- **后端需挂载的 11 条 `formExt*` 管理路由**（委托给 `ExtensionFieldConfigService` 实例）：
  `GET formExtSchema`、`GET/POST formExtData`、`POST formExtSave`（422 返回 `errors`）、`GET formExtRecord`、`GET formExtSource`、`GET formExtOrder`、`POST formExtOrderSave`、`POST formExtImportPreview`、`POST formExtImportSave`、`POST formExtStatus`、`GET formExtExport`。

---

### 3.2 10 万项虚拟下拉、多级联动与延迟加载（明确区分 `Filter` 与 `Field`）

| 方法 | 搜索区 `Filter` | 表单 `Field` | 说明 |
| :--- | :---: | :---: | :--- |
| `->optionsApi($url)` | ✅ | ✅ | 远程拉取选项（接口返回 `content.items`） |
| `->virtualThreshold(120)` | ✅ | ✅ | 超过阈值自动启用虚拟滚动（支持 10 万项检索） |
| `->dependsOn('mother_id')` | ✅ | ✅ | 声明上级联动依赖字段 |
| `->remoteOnDependencyChange()` | ✅ | ✅ | 上级变化时自动重拉下级选项（`Field` 也支持 `reloadOptionsWhen()`） |
| `->optionPinning(true, 10)` | ✅ | ✅ | 允许右键/图钉置顶常用选项 |
| `->optionSort('value_desc')` | ✅ | ✅ | `none \| value_asc \| value_desc \| label_asc \| label_desc` |
| `->optionPanelMaxWidth(420)` | ✅ | ✅ | 自定义下拉面板最大宽度 |
| `->remoteOnOpen(true)` | ✅ | ❌ | 仅搜索筛选器：点击展开时才请求远程选项 |
| `->deferRemoteOptions(true)` | ✅ | ❌ | 仅搜索筛选器：等首屏列表加载完成后再拉取选项 |
| `->frontendCacheApi(true)` | ✅ | ❌ | 仅搜索筛选器：开启 5 分钟当前账号内快照缓存 |
| `->serverAutoFill($src)` | ❌ | ✅ | 仅表单字段：配合 `PageFormBuilder::deriveFieldsApi()` 服务端派生预填 |

```php
// 搜索区 10 万项虚拟多选（Filter）
$filter->multiSelect('app_id')
    ->hint('应用/素材')
    ->optionsApi('/api/deckcore/options/apps')
    ->virtualThreshold(120)
    ->deferRemoteOptions(true)
    ->optionPinning(true);

// 表单内级联下拉（Field）
$section->select('uapp_id', '子应用')
    ->optionsApi('/api/deckcore/options/sub-apps')
    ->dependsOn('mother_id')
    ->remoteOnDependencyChange();
```

---

### 3.3 结构化明细子表（`structuredRows`）与表单选择表（`selectionTable`）

```php
$section->structuredRows('windows', '维护区间')->rows(function (StructuredRowsBuilder $row) {
    $row->text('start_at', '开始时间')->required()->width(175);
    $row->text('end_at', '结束时间')->required()->width(175);
    $row->select('timezone', '展示时区')->options($tzOptions)->defaultValue('UTC+8');
}, ['format' => 'table', 'storage' => 'rows']); // storage 支持 'rows' 或 'jsonRecord'

// 表单内嵌勾选表格
$section->selectionTable('sku_ids', '选择商品')
    ->columns(function (SelectionTableBuilder $c) {
        $c->text('sku_code', 'SKU 编码');
        $c->money('price', '价格');
    }, ['rowKey' => 'id', 'valueField' => 'id', 'maxHeight' => 280]);
```

---

### 3.4 行内编辑、行内开关、行内下拉

```php
$table->text('app_name', '应用名')
    ->editAction('changeAppName', 'app_name')
    ->actionLabel('修改应用名')
    ->submitTo('inlineEdit', '/api/deckcore/app/inline')
    ->idempotent();

$table->tag('online', '是否上线')
    ->switchAction('changeAppOnline', 'online', [0 => '否', 1 => '是'])
    ->submitTo('inlineEdit', '/api/deckcore/app/inline')
    ->confirm('确认修改上线状态', '确定继续吗？')
    ->reload();
```

---

### 3.5 批量操作（多选 + 预览确认 + 幂等服务端契约）

```php
$table->selection('multiple')->selectionKey('case_key');

$action->batch('batchApprove', '批量通过')
    ->defaults(['status' => 1])
    ->requiresSelection()
    ->api('/api/deckcore/cases/batch-approve')
    ->preview()            // 复用同一 api 做两阶段预检
    ->idempotent()         // 前端自动生成 request_id
    ->confirm('确认批量通过', '操作将写入审计日志')
    ->reload();
```

- **`preview()` 服务端契约（必读）**：
  1. **第一阶段（无副作用预检）**：前端向同一 `api` 发送 `__fd_preview: 1`，服务端**不得执行写入**，而是返回 `['ret' => 1, 'content' => ['preview' => ['summary' => '将影响 12 条', 'conflicts' => 0], 'previewToken' => 'tok_xxx']]`；
  2. **第二阶段（确认提交）**：用户确认后，前端再次向同一 `api` 发送 `__fd_preview_token: 'tok_xxx'`，服务端核验 `previewToken` 有效后再真正落库；
- **`idempotent()` 服务端责任**：前端自动生成并附带 `request_id`，服务端需结合数据库唯一键或 Redis 记录已消费的 `request_id` 实现幂等去重。

---

### 3.6 数据报表、ECharts 图表开关、漏斗图与选区制图

```php
$page
    ->table('row_id', function (PageTableBuilder $table) {
        $table->noPagination(); // 或 $table->chunked(1000)
        $table->text('channel', '渠道')->reportRole('dimension');
        $table->money('cost', '消耗')->reportRole('metric')->alignRight();
        $table->money('revenue', '收入')->reportRole('metric')->alignRight();
        $table->chartDefaults('channel', ['cost', 'revenue']);
        $table->chartDownloads(true);
        // 如需漏斗图：$table->funnelChart(['曝光', '点击', '安装', '付费']);
    }, 'data')
    ->reportCharts(true);
```

---

### 3.7 多行指标列、图片/视频列、富文本、详情、Diff 确认与导出

```php
// 多行指标列 + 图片/媒体列 + JSON 详情列
$table->multiline(true, true);
$table->metricGroup('cost|revenue', '消耗 / 收入', ['cost' => '消耗', 'revenue' => '收入']);
$table->image('icon', '图标');           // 行数据返回 ['src' => '...', 'alt' => '...']
$table->media('creative', '素材预览');    // 行数据返回 ['video' => '...', 'image' => '...']
$table->detail('ext_json', '扩展参数')->maxWidth(180)->detailMode('json');

// 表单富文本、上传、抽屉与 Diff 确认（默认开启，关闭用 disableDiffConfirm()）
$section->richText('notice_content', '公告正文')->width(600);
$section->imageUpload('icon_url', '图标')->uploadApi('/api/deckcore/upload');
$form->drawer()->width(1000)->detailWidth(760)->diffConfirm();
$action->detail('viewDetail', '详情')->form('appForm');

// 页面级数据导出
$page->exportApi('/api/deckcore/biz/export')->exportAction(true);
$table->exportFormats(['excel', 'csv'])->exportMaxRows(100000);
```

---

### 3.8 页面级开关速查表（`PageSchema`）

| 方法 | 作用与 UI 效果 |
| :--- | :--- |
| `->columnPrefs(true)` | 表格工具栏开启列显隐与排序偏好 |
| `->backendTablePreferences(true)` | 列偏好持久化到后端（`TablePreferenceService`） |
| `->searchPresets(true)` | 搜索区开启「保存当前筛选」预设栏（仅推荐报表页开启） |
| `->watermark('{{username}}', true)` | 开启页面防截屏动态水印 |
| `->initialQuery(false)->initialQueryHint('请先选择条件查询')` | 大表禁止首屏自动查库 |
| `->cellCopy(true)` | 开启单元格一键复制 |
| `->pageForm('toolForm')` | 无列表的纯工具表单页 |
| `->dataScopeFeature(true)` / `->fieldPermissionsFeature(true)` | 开启前端数据范围与字段权限感知标志（后端查询仍须显式接入 `DataScopeResolver`） |

---

## 4. 平台级内置服务路由挂载（实例调用）

```php
// 1. 知识文档中心（注意：内置 DocCenterPage.vue 默认请求 /api/flowdesk/docs 前缀）
$docHandler = new \Plinth\DeckCore\DocCenter\DocCenterHandler($docStore);
$docHandler->registerRoutes($starterKit->dispatcher(), '/api/flowdesk/docs');

// 2. AI 数据导出中心（注册 27 条路由；需传入对应仓储与服务依赖）
$exportHandler = new \Plinth\DeckCore\DataExport\DataExportHandler($exportService);
$exportHandler->registerRoutes($starterKit->dispatcher(), '/api/flowdesk/data-export');

// 3. taskd 异步任务调度中心（注册 9 条路由）
$taskHandler = new \Plinth\DeckCore\Task\TaskHandler($taskClient);
$taskHandler->registerRoutes($starterKit->dispatcher(), '/api/flowdesk/taskd');

// 4. Page Copilot AI 副驾驶
$copilotHandler = new \Plinth\DeckCore\Core\Http\CopilotHandler($copilotService);
$copilotHandler->registerRoutes($starterKit->dispatcher(), '/api/deckcore/copilot');
```

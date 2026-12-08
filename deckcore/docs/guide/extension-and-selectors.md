---
title: 动态扩展表单、选项联动与明细子表
---

# 动态扩展表单、选项联动与结构化明细子表手册

> 这是磐台区别于普通 CRUD 框架的核心生产力模块：解决后台业务中最常见的三大硬骨头——**频繁加字段发版、10 万项多级联动筛选、表单内嵌复杂多行 JSON 配置**。

---

## 1. 动态扩展表单（0 代码在线加字段，免改库免发版）

### 适用场景
运营隔三差五要求给“活动配置 / 渠道配置 / 商品配置”加一个新字段（如“审批单号”“返佣比例”“是否自动告警”）。传统做法每次都要改表 DDL、改 Model、改前端表单并走发版流程。

### 接入只需 2 步

**第一步：执行扩展配置表 DDL（`packages/php/sql/mysql/field_config.sql`）并在业务表预留 1 个 JSON/TEXT 扩展列（例如 `ext_json`）**

```sql
-- 1) 首次接入扩展字段能力时，先导入 packages/php/sql/mysql/field_config.sql 创建 flowdesk_field_config 配置表
-- 2) 在需要动态加字段的业务表预留 JSON/TEXT 容器列：
ALTER TABLE biz_activity ADD COLUMN ext_json TEXT NULL COMMENT '动态扩展字段 JSON 容器';
```

**第二步：在宿主应用中初始化 `FieldConfigSupport` 与 `ExtensionFieldConfigService`**

```php
<?php

use Plinth\DeckCore\Core\Database\PdoConnection;
use Plinth\DeckCore\Core\FieldConfig\ExtensionFieldConfigService;
use Plinth\DeckCore\Core\FieldConfig\FieldConfigSupport;

// 1) 初始化扩展字段支撑服务（复用业务 PDO 连接）
$db = new PdoConnection($pdo);
$fieldConfigSupport = new FieldConfigSupport($db);

// 2) 声明业务模块的动态扩展配置服务
$extService = new ExtensionFieldConfigService(
    $fieldConfigSupport,
    'biz_activity',                  // 业务表名
    'activity_manage',               // 功能唯一 key
    ['ext_json'],                    // 允许承载动态字段的 JSON 容器列
    ['基础扩展', '风控与结算', '运营标签'] // 表单分组顺序（后台可按分组展示与拖拽排序）
);

// 3) 导出扩展字段管理页 Schema，并对接配置列表 / 保存接口
$configPageSchema = $extService->schema('/api/activity/ext-fields');
// 列表查询：$extService->rows($request->query());
// 新增/编辑：$extService->save($request->all());
// 运行时合并：$runtime = $fieldConfigSupport->runtime('biz_activity');
```

接入后自动获得：
- 后台在线新增/编辑/排序扩展字段（支持文本、数字、单选、多选、日期、开关等）；
- 扩展字段自动合并进业务页的列表列、弹窗表单与导入导出校验；
- 业务 Model 无需复制任何扩展字段读写代码。

---

## 2. 10 万项选项搜索与多级级联联动配置化

通过 `SelectorConfigService` 与 `Field` / `StructuredRowField` 的联动声明，告别每个页面手写 `watch` 和远程下拉联调：

```php
<?php

use Plinth\DeckCore\Core\Form\Field;

// 一级：大区选择
$regionField = Field::select('region_id', '大区')
    ->optionsApi('/api/deckcore/options/regions')
    ->required();

// 二级：渠道选择（自动监听 region_id 变化重新拉取，超过 100 项自动开启虚拟滚动 + 置顶）
$channelField = Field::multiSelect('channel_ids', '投放渠道')
    ->virtualThreshold(100)
    ->optionPinning(true, 10)
    ->optionPanelMaxWidth(420)
    ->optionsApi('/api/deckcore/options/channels');
```

### 选择器配置核心能力

| 能力 | 配置方式 | 解决的痛点 |
|---|---|---|
| **10 万项虚拟滚动** | `->virtualThreshold(100)` | 渠道/账号/游戏列表达 10 万项时打开下拉依然毫秒响应、不卡浏览器 |
| **常用项置顶（Pin）** | `->optionPinning(true, 10)` | 运营每天只看 3–5 个核心渠道，置顶后无需反复搜索 |
| **共享选项缓存** | `sharedLookupCache` | 多个 Tab 复用同一份选项字典，不重复请求后端 |
| **级联依赖刷新** | `->dependsOn('region_id')->remoteOnDependencyChange(true)` | 上级选项变化自动清空/重拉下级选项，零手写联动 JS |
| **选择器后台配置** | `SelectorConfigService` | 支持单选、单选按钮、多选、复选框形态在线切换与范围展开 |

---

## 3. 结构化明细行表单（`StructuredRowField`）

表单里经常需要配置“多档位阶梯返利”“多条路由规则”“多行商品清单”。以前要么让运营手敲 JSON（极易写错格式），要么前端单独手写几百行动态表格。

使用 `Field::structuredRows()` + `StructuredRowField` 即可纯后端声明：

```php
<?php

use Plinth\DeckCore\Core\Form\Field;
use Plinth\DeckCore\Core\Form\StructuredRowField;

$tiersField = Field::structuredRows('reward_tiers', '阶梯返利配置')
    ->columns([
        StructuredRowField::make('number', 'min_amount', '门槛金额 ($)')
            ->required()
            ->width(130)
            ->valueType('number'),
        StructuredRowField::make('number', 'bonus_rate', '返利比例 (%)')
            ->required()
            ->width(130)
            ->valueType('number'),
        StructuredRowField::make('select', 'channel', '适用渠道')
            ->optionsApi('/api/deckcore/options/channels')
            ->dependsOn('region_id')
            ->remoteOnDependencyChange(true)
            ->width(160),
        StructuredRowField::make('text', 'tag', '档位说明')
            ->width(180)
            ->freeInput(true),
    ]);
```

### `StructuredRowField` 常用方法速查

| 方法 | 说明 |
|---|---|
| `->required($bool)` | 该明细列是否必填 |
| `->readonly($bool)` | 只读展示，禁止行内修改 |
| `->storageKey($bool)` | 标记该列为 Map 结构存储主键 |
| `->storageMode($mode)` | 控制 JSON 数组 / 键值对象序列化模式 |
| `->optionsApi($url)` | 明细列内嵌远程下拉选项接口 |
| `->dependsOn($fieldKey)` | 依赖主表单或同行其他字段联动 |
| `->remoteOnDependencyChange($bool)` | 依赖值变更时自动重新请求 `optionsApi` |
| `->freeInput($bool)` | 允许在下拉外自由输入自定义值 |
| `->multiline($bool)` / `->autoHeight($bool)` | 多行文本输入与自动撑高 |
| `->treeDefaultExpandedKeys($keys)` | 树形选择默认展开节点 |

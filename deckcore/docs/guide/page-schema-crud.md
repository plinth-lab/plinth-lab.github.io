---
title: 页面 Schema、表格与表单全量参考
---

# 页面 Schema、表格与表单全量参考手册

> 像查阅 ThinkPHP 5 / Layui 手册一样直接复制参数与代码：后端声明一份 `PageSchema`，前端自动渲染完整列表、多条件筛选、10 万行表格、弹窗表单、行内编辑与导出。

## 1. 一个完整页面的标准写法（复制即用）

```php
<?php

use Plinth\DeckCore\Core\Column\DateTime;
use Plinth\DeckCore\Core\Column\Money;
use Plinth\DeckCore\Core\Column\Status;
use Plinth\DeckCore\Core\Column\Text;
use Plinth\DeckCore\Core\Form\Field;
use Plinth\DeckCore\Core\Page\PageSchema;

$schema = PageSchema::make('orders_manage', '渠道订单管理')
    ->description('支持按大区/渠道联动筛选、单元格点击复制与流式导出')
    ->density('compact')                       // compact | comfortable | spacious
    ->listApi('/api/deckcore/orders/data')
    ->saveApi('/api/deckcore/orders/save')
    ->exportApi('/api/deckcore/orders/export')
    ->tablePageSize(50)
    ->initialQuery(true)                       // 打开页面自动查询（大表可设 false 防慢查询）
    ->cellCopy(true)                           // 开启单元格一键复制
    ->columnPrefs(true)                        // 开启列显示/列宽偏好记忆
    ->searchPresets(true)                      // 开启常用筛选方案保存
    ->exportAction(true)
    ->watermark('DeckCore · 仅限内部使用')
    ->filters(function ($f) {
        $f->text('order_no', '订单号')->placeholder('精准或模糊搜索单号');
        $f->select('region', '大区')->options([
            ['label' => '华东', 'value' => 'east'],
            ['label' => '北美', 'value' => 'na'],
        ]);
        $f->multiSelect('channel_ids', '投放渠道')
            ->virtualThreshold(100)            // 超过 100 项自动切换虚拟滚动
            ->optionPinning(true, 10)          // 支持置顶最多 10 个常用项
            ->optionsApi('/api/deckcore/orders/channels');
        $f->dateRange('paid_at', '支付时间');
    })
    ->table('id', function ($t) {
        $t->column(Text::make('order_no', '订单号')->width(160)->fixed('left'));
        $t->column(Text::make('channel_name', '渠道')->width(120)->sortable());
        $t->column(Money::make('amount_usd', '营收 (USD)')->width(130)->align('right')->sortable());
        $t->column(Status::make('pay_status', '支付状态')->width(100));
        $t->column(DateTime::make('paid_at', '支付时间')->width(170)->sortable());
    })
    ->form('edit', '编辑订单备注', function ($form) {
        $form->field(Field::text('order_no', '订单号')->required());
        $form->field(Field::number('amount_usd', '营收金额')->step(0.01)->required());
        $form->field(Field::select('pay_status', '状态')->defaultValue(1)->required());
        $form->field(
            Field::textarea('refund_reason', '退款原因')
                ->requiredWhen([['field' => 'pay_status', 'op' => '=', 'value' => 2]], '退款状态必须填写原因')
        );
    });

return $schema->toArray();
```

---

## 2. `PageSchema` 链式方法全量速查表

| 方法签名 | 参数说明 | 默认值 | 用途 |
|---|---|---|---|
| `PageSchema::make($key, $title)` | `$key` 唯一页键，`$title` 页面标题 | 必填 | 创建页面 Schema 实例 |
| `->description($text)` | 页面副标题/操作说明 | `''` | 展示在页面头部 |
| `->density($mode)` | `'compact'` / `'comfortable'` / `'spacious'` | `'compact'` | 控制表格行高与表单密度 |
| `->listApi($url)` | 列表查询接口路径 | 必填 | 前端加载分页/流式数据的 API |
| `->saveApi($url)` | 表单保存接口路径 | 可选 | 新增/编辑提交接口 |
| `->exportApi($url)` | 导出接口路径 | 可选 | 导出 CSV/Excel 接口 |
| `->table($rowKey, $cb, $kind)` | `$rowKey` 主键，`$kind`: `'functional'` / `'report'` | `'functional'` | 声明数据列与行主键 |
| `->tablePageSize($size)` | 每页默认条数 | `20` | 分页器初始页容量 |
| `->tableHeight($height)` | 表格固定高度（像素或 CSS 表达式） | 自适应 | 锁定表头内部滚动 |
| `->initialQuery($bool)` | 进入页面是否立即拉数 | `true` | 超大表建议设为 `false` 配合提示 |
| `->initialQueryHint($text)` | 未查询前的空态引导文案 | `''` | 提示用户先选日期/范围再查询 |
| `->cellCopy($bool)` | 是否开启单元格一键复制 | `false` | 运营高频核对必备 |
| `->columnPrefs($bool)` | 是否允许用户自定义显隐/拖拽列宽 | `true` | 支持本地或后端持久化偏好 |
| `->searchPresets($bool)` | 是否允许保存常用筛选视图 | `true` | 一键复现高频筛选条件 |
| `->reportCharts($bool)` | 是否启用报表图表联动区 | `false` | 报表页配合 ECharts 使用 |
| `->exportAction($bool)` | 工具栏是否显示导出按钮 | `false` | 自动联动 `exportApi` |
| `->permission($key, $visible, $reason)` | 按钮级权限与禁用原因提示 | — | 无权时可隐藏或灰显提示原因 |
| `->watermark($text, $enabled)` | 页面防截屏水印文案 | 关闭 | 政企/核心数据报表合规 |
| `->fieldConfig($table, $runtime, $opts)` | 绑定动态扩展字段运行时 | 可选 | 见《动态扩展表单手册》 |

---

## 3. `Field` 内置表单字段类型全表（28 种）

| 分类 | 工厂方法 | 说明 |
|---|---|---|
| **基础输入** | `text` / `textarea` / `number` / `password` / `staticText` / `hidden` | 常规文本、多行文本、数值、密码、只读文本、隐藏域 |
| **选择与开关** | `select` / `multiSelect` / `radio` / `checkbox` / `switchField` | 单选、多选（支持万级虚拟滚动与置顶）、单选组、复选组、布尔开关 |
| **日期与时间** | `date` / `monthDay` / `dateRange` / `monthRange` / `time` / `dateTime` / `dateTimeRange` | 日期、月日、日期范围、月份范围、时间、日期时间与区间 |
| **富媒体与代码** | `upload` / `imageUpload` / `richText` / `jsonEditor` | 通用文件上传、图片上传（含预览）、类飞书富文本、JSON 编辑器 |
| **高级复合字段** | `structuredRows` / `repeatableGroup` / `fieldGroup` / `fieldMatrix` / `selectionTable` / `fieldOrder` | 结构化明细子表、可重复分组、字段矩阵、表格选择器、拖拽排序字段 |
| **自定义扩展** | `Field::custom($key, $label, $componentKey, $props)` | 挂载前端 `registerFlowDeskCustomField()` 注册的任意 Vue 组件 |

### 常用链式修饰器（通用）

| 方法 | 说明 | 示例 |
|---|---|---|
| `->required($bool, $msg)` | 必填校验与自定义提示 | `->required(true, '请填写渠道名称')` |
| `->requiredWhen($conds, $msg, $logic)` | 条件必填（`and` / `or`） | `->requiredWhen([['field'=>'type','op'=>'=','value'=>2]], '必填')` |
| `->defaultValue($val)` | 表单新建时默认值 | `->defaultValue(1)` |
| `->maxLength($n)` / `->step($n)` | 文本最大长度 / 数字步长 | `->maxLength(120)` / `->step(0.01)` |
| `->virtualThreshold($n)` | 下拉选项超过 N 条自动切虚拟滚动 | `->virtualThreshold(100)` |
| `->optionPinning($bool, $limit)` | 开启常用选项置顶及上限 | `->optionPinning(true, 10)` |
| `->optionSort($mode)` | 选项排序模式（如 `value_desc`） | `->optionSort('value_desc')` |
| `->optionPanelMaxWidth($px)` | 下拉面板最大宽度 | `->optionPanelMaxWidth(480)` |

---

## 4. `BaseColumn` 表格列常用配置

| 方法 | 说明 | 示例 |
|---|---|---|
| `->width($px)` / `->minWidth($px)` | 固定列宽 / 最小列宽 | `->width(160)` |
| `->fixed('left' \| 'right')` | 左侧或右侧冻结列 | `->fixed('left')` |
| `->sortable($custom = true)` | 开启列排序（前端或服务端排序） | `->sortable()` |
| `->align('left' \| 'center' \| 'right')` | 对齐方式（金额/数值推荐 `right`） | `->align('right')` |
| `->headerTip($text)` | 表头问号提示（写指标口径极好用） | `->headerTip('已扣除退款与测试单')` |
| `->slot($name)` | 指定自定义单元格渲染插槽 | `->slot('creative_preview')` |

---
title: 端到端 CRUD 实战
---

# 端到端 CRUD 实战

本节通过一个完整的 **「商业订阅订单管理」** 页面，演示如何仅写后端 PHP 代码（零前端模板），在 5 分钟内跑通：
- 多条件筛选（关键词、虚拟下拉、日期范围）
- 冻结列与金额/标签/操作列渲染
- 弹窗表单新建与编辑（含动态扩展字段 `ext_json`）
- 行级数据权限过滤与一键 CSV 导出

---

## 第一步：建表（MySQL 5.6+ / PG / SQLite 通用）

遵循「**极简主表 + 单个 `ext_json` 扩展容器**」模式，高频查询与排序列放主表，运营随时可能新增的属性统一落入 `ext_json`：

```sql
CREATE TABLE biz_orders (
  id           INTEGER PRIMARY KEY AUTOINCREMENT, -- MySQL 使用 BIGINT AUTO_INCREMENT PRIMARY KEY
  order_no     VARCHAR(48)  NOT NULL,
  customer     VARCHAR(120) NOT NULL,
  plan_code    VARCHAR(32)  NOT NULL DEFAULT 'pro',
  amount_cents BIGINT       NOT NULL DEFAULT 0,
  status       VARCHAR(24)  NOT NULL DEFAULT 'active',
  region_code  VARCHAR(32)  NOT NULL DEFAULT 'cn-north',
  ext_json     TEXT         NULL,                 -- MySQL 5.6 兼容 TEXT/MEDIUMTEXT，不依赖 5.7+ JSON 列
  created_at   DATETIME     NOT NULL,
  updated_at   DATETIME     NOT NULL
);

CREATE UNIQUE INDEX uk_biz_orders_no ON biz_orders (order_no);
CREATE INDEX idx_biz_orders_region_status ON biz_orders (region_code, status);
```

---

## 第二步：声明页面 Schema

使用 `Plinth\DeckCore\Core\Page\PageSchema` 与 `Table` / `Column` / `Filter` / `Field` / `Action` 链式组装页面协议。前端运行时拉取该 JSON 后会自动渲染完整页面：

```php
<?php

use Plinth\DeckCore\Core\Action\Action;
use Plinth\DeckCore\Core\Filter\Filter;
use Plinth\DeckCore\Core\Form\Field;
use Plinth\DeckCore\Core\Form\Section;
use Plinth\DeckCore\Core\Page\PageSchema;
use Plinth\DeckCore\Core\Table\Column;
use Plinth\DeckCore\Core\Table\Table;

function buildOrderPageSchema(): array
{
    $page = PageSchema::make('biz.orders', '商业订阅订单')
        ->description('支持多条件筛选、动态扩展字段在线配置与一键导出')
        ->listApi('/api/biz/orders/list')
        ->saveApi('/api/biz/orders/save')
        ->exportApi('/api/biz/orders/export')
        ->exportAction(true)
        ->cellCopy(true)
        ->dataScopeFeature(true);

    // 1. 顶部筛选栏
    $page->filters(function ($f) {
        $f->add(Filter::text('keyword', '订单/客户')->placeholder('输入订单号或客户名'));
        $f->add(
            Filter::select('plan_code', '授权版本')
                ->options([
                    ['value' => 'pro', 'label' => 'Pro 专业版'],
                    ['value' => 'enterprise', 'label' => 'Enterprise 旗舰版'],
                ])
        );
        $f->add(
            Filter::select('region_code', '所属大区')
                ->optionsApi('/api/biz/options/regions')
                ->frontendCacheApi(true)
        );
        $f->add(Filter::dateRange('created_at', '签约日期'));
    });

    // 2. 数据表格（配置功能表）
    $page->table('id', function (Table $t) {
        $t->selection('multiple')
            ->pageSize(20)
            ->pageSizes([20, 50, 100])
            ->freezeColumns(2)
            ->column(Column::text('order_no', '订单号')->width(160)->fixedLeft()->copyable())
            ->column(Column::text('customer', '客户名称')->width(180)->fixedLeft())
            ->column(Column::tag('plan_code', '版本')->width(120)->tagTypeField('plan_tag'))
            ->column(Column::money('amount_yuan', '合同金额')->width(130)->alignRight())
            ->column(Column::tag('status', '状态')->width(100)->tagTypeField('status_tag'))
            ->column(Column::text('created_at', '签约时间')->width(165))
            ->column(
                Column::actions([
                    Action::row('edit', '编辑')
                        ->form('order_form')
                        ->permission('biz.orders.write'),
                    Action::row('delete', '删除')
                        ->style('danger')
                        ->api('/api/biz/orders/delete')
                        ->confirm('确认删除订单', '删除后不可恢复，操作将写入审计日志。')
                        ->permission('biz.orders.delete'),
                ], '操作')->width(140)->fixedRight()
            );
    }, 'functional');

    // 3. 新建 / 编辑弹窗表单
    $page->form('order_form', '订单信息', function ($form) {
        $form->width('760px')->diffConfirm();

        $form->section(
            Section::make('base', '基础信息')
                ->field(Field::text('order_no', '订单号')->required())
                ->field(Field::text('customer', '客户名称')->required()->maxLength(120))
                ->field(
                    Field::select('plan_code', '授权版本')
                        ->required()
                        ->defaultValue('pro')
                )
                ->field(Field::number('amount_yuan', '合同金额（元）')->required()->step(100))
        );
    });

    // 4. 工具栏动作（含在线动态扩展配置入口）
    $page->actions(function ($a) {
        $a->add(
            Action::toolbar('create', '新建订单')
                ->style('primary')
                ->form('order_form')
                ->permission('biz.orders.write')
        );
        $a->add(
            Action::toolbar('ext_cfg', '扩展字段配置')
                ->formExt(['ext_json'], ['biz.orders'])
                ->permission('biz.orders.config')
        );
    });

    return $page->toArray();
}
```

---

## 第三步：实现列表、保存与扩展字段落库

在列表接口中接入行级数据范围 `DataScopeSqlBuilder`，在保存接口中接入 `FieldConfigRuntime::prepareSave()`，即可同时拥有行级权限隔离与动态扩展字段校验能力：

```php
<?php

use Plinth\DeckCore\Core\DataScope\DataScopeSqlBuilder;
use Plinth\DeckCore\Core\FieldConfig\FieldConfigRuntime;
use Plinth\DeckCore\Core\Http\RequestContext;
use Plinth\DeckCore\Core\Http\ResponseSpec;

// GET /api/biz/orders/list
$dispatcher->add('GET', '/api/biz/orders/list', function (RequestContext $req) use ($pdo, $scopeResolver) {
    $page = max(1, (int) $req->query('page', 1));
    $pageSize = min(100, max(10, (int) $req->query('page_size', 20)));
    $offset = ($page - 1) * $pageSize;

    $where = ['1 = 1'];
    $params = [];

    $keyword = trim((string) $req->query('keyword', ''));
    if ($keyword !== '') {
        $where[] = '(order_no LIKE :kw OR customer LIKE :kw)';
        $params[':kw'] = '%' . $keyword . '%';
    }

    // 接入行级数据范围（例如：大区经理只能看自己大区的订单）
    $scope = $scopeResolver->resolveForCurrentSubject('biz.orders');
    $scopeSql = DataScopeSqlBuilder::buildInClause('region_code', $scope->allowedValues('region_code'), $params);
    $where[] = $scopeSql; // 若允许集合为空，自动生成 1 = 0 显式拒绝

    $whereClause = implode(' AND ', $where);
    $total = (int) $pdo->fetchColumn("SELECT COUNT(*) FROM biz_orders WHERE {$whereClause}", $params);
    $rows = $pdo->fetchAll(
        "SELECT * FROM biz_orders WHERE {$whereClause} ORDER BY id DESC LIMIT {$pageSize} OFFSET {$offset}",
        $params
    );

    return ResponseSpec::json([
        'code' => 0,
        'content' => [
            'items' => $rows,
            'total' => $total,
            'page' => $page,
            'page_size' => $pageSize,
        ],
    ]);
});

// POST /api/biz/orders/save
$dispatcher->add('POST', '/api/biz/orders/save', function (RequestContext $req) use ($pdo, $fieldConfigRuntime) {
    $payload = $req->jsonBody();

    // 校验并序列化运营在线新增的动态扩展字段到 ext_json
    $prepared = $fieldConfigRuntime->prepareSave('biz.orders', $payload, [
        'jsonFields' => ['ext_json'],
    ]);

    // ... 执行 INSERT / UPDATE，并写入 AuditLogger::record() ...
    return ResponseSpec::json(['code' => 0, 'message' => '保存成功', 'content' => ['id' => $savedId]]);
});
```

---

## 第四步：注册菜单与 Schema 路由

把该页面挂进 `bootstrap` 返回的 `menus` 数组中，前端刷新后左侧栏自动出现菜单、点击自动按 Schema 渲染，全程无需编写 `.vue` 文件：

```php
[
    'key' => 'biz.orders',
    'title' => '商业订阅订单',
    'path' => '/biz/orders',
    'schemaApi' => '/api/biz/orders/schema',
]
```

> **进阶阅读**：
> - 查阅所有列、筛选器、表单控件与动作的完整方法列表 → [Schema 属性字典](/guide/schema-reference)
> - 给页面增加自定义 Vue 卡片或局部工具栏按钮 → [前端 SDK 与自定义页](/guide/secondary-dev-frontend)

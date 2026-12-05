---
title: AI 辅助分析（Copilot）与 BI 2.5
---

# AI 辅助分析（Page Copilot）与受控 BI 2.5

磐台将 AI 能力严格限定在**只读、脱敏、可审计、可降级**的生产安全边界内，提供“当前页 AI 辅助分析（Page Copilot）”与“受控语义取数 & 嵌入式 BI 2.5”两大能力。

## 1. Page Copilot（当前页 AI 辅助分析）

### 核心安全与工程特性

- **入模前强制脱敏（`PageCopilotService::sanitizeContext`）**：
  - 自动剥离列键/列标题包含敏感关键词（`password`、`secret`、`token`、`api_key`、`phone`、`mobile`、`email`、`bank_card`、`id_card` 等）的字段，即使全部声明列被脱敏也不会回流到行数据；
  - 递归脱敏 `filters` 与 `rows` 中的嵌套关联对象（限深 3 层、限长截断）；
  - 自动剥离 `route` 中的 Query String 与 Fragment，防止 URL 中的 `access_token` 或邮箱泄露给大模型。
- **确定性统计预分析（`computeSignals`）**：
  - 调用 LLM 前先计算可复核的数学信号：数值列汇总/均值/标准差、z-score 离群点检测（`|z| >= 2.2`）、头部集中度检测（单项占比 `>= 50%`）、以及当前 `summary` 与 `compare_summary` 的环比变化率；
  - 过滤 `INF`/`NAN` 防止溢出破坏 JSON 序列化。
- **双模式与平滑降级**：
  - 配置 OpenAI 兼容模型（`OpenAiCompatibleLlmProvider`）时，走 `mode = 'llm'` 输出结构化归因；
  - 未配置模型或上游异常时，自动降级为 `mode = 'heuristic'`（规则引擎分析），绝不向上游泄漏密钥或原始错误体。

### 后端挂载示例

```php
<?php

use Plinth\DeckCore\Core\Analytics\OpenAiCompatibleLlmProvider;
use Plinth\DeckCore\Core\Analytics\PageCopilotService;
use Plinth\DeckCore\Core\Http\CopilotHandler;
use Plinth\DeckCore\Core\Http\HttpDispatcher;

$llm = new OpenAiCompatibleLlmProvider([
    'base_url' => getenv('DECKCORE_LLM_BASE_URL'),
    'api_key' => getenv('DECKCORE_LLM_API_KEY'),
    'model' => getenv('DECKCORE_LLM_MODEL') ?: 'gpt-4o-mini',
]);

$copilot = new PageCopilotService($llm, [
    'maxRows' => 100,
    'maxColumns' => 40,
    'fallbackToHeuristic' => true,
]);

$handler = new CopilotHandler(
    $copilot,
    $decisionService,   // 强制校验 copilot:analyze 节点权限
    $auditLogger,       // 记录脱敏后的 copilot.analyze 审计事件
    null,
    null,
    'default',
    $sessionStore,
    $writeGuardOptions,
    $licenseManager,    // 可选：强制校验 Ed25519 License 包含 copilot 模块
    $licenseToken
);

$handler->registerRoutes($dispatcher, '/api/deckcore/copilot');
```

### API 契约

| 端点 | 方法 | 作用 |
|---|---|---|
| `/api/deckcore/copilot/capabilities` | `GET` | 查询 Copilot 是否启用、LLM 配置状态、可用模式与 License 授权摘要 |
| `/api/deckcore/copilot/prompts` | `POST` | 根据当前 `page_context` 生成上下文感知的一键提问预设 |
| `/api/deckcore/copilot/analyze` | `POST` | 分析 `page_context`（支持 `summary` / `anomaly` / `trend` / `actions` / `custom` 意图） |

## 2. 受控 AI 取数 2.5 与嵌入式 BI

- **`SemanticCatalog` + `AiQueryPlanner`**：模型提案必须命中已注册的语义维度与指标，禁止虚构表名与字段；
- **`ReadOnlySqlGuard`**：硬性禁止所有 DDL/DML 写语句并强制施加最大返回行数上限；
- **`BiDashboardHandler`**：提供语义目录、数据集管理、看板运行与带创建者不可变数据范围的只读分享链路。

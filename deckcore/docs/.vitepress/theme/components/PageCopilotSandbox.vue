<script setup lang="ts">
/**
 * PageCopilotSandbox
 * Zero-backend interactive preview of DeckCore's Page Copilot contract:
 * demonstrates activePageContext PII redaction, deterministic statistical signals,
 * and structured anomaly / driver / recommendation outputs across business scenarios.
 */
import { computed, ref } from 'vue'

interface CopilotScenario {
  id: string
  label: string
  pageTitle: string
  routeRaw: string
  routeSanitized: string
  redactedFields: string[]
  mode: 'llm' | 'heuristic'
  headline: string
  summary: string
  anomalies: Array<{ metric: string; severity: 'high' | 'medium' | 'low'; finding: string; evidence: string }>
  drivers: Array<{ factor: string; impact: string; evidence: string }>
  recommendations: Array<{ title: string; priority: 'high' | 'medium' | 'low'; action: string }>
}

const scenarios: CopilotScenario[] = [
  {
    id: 'revenue',
    label: '每日营收渠道波动',
    pageTitle: '每日营收汇总',
    routeRaw: '/reports/revenue-daily?access_token=sk-live-***&email=ops@acme.com',
    routeSanitized: '/reports/revenue-daily',
    redactedFields: ['route_query', 'user_phone', 'password_hash', 'api_key'],
    mode: 'llm',
    headline: 'AppStore 驱动整体营收环比上涨 +50%，但头部渠道集中度达 80%',
    summary: '当前筛选区间总营收 150,000（上期 100,000），统计信号检测到显著正向环比波动与单项集中风险，敏感字段已在入模前完成脱敏。',
    anomalies: [
      {
        metric: 'revenue',
        severity: 'high',
        finding: '总营收较对比周期上升 50.0%',
        evidence: '当前 150,000 vs 上期 100,000',
      },
      {
        metric: 'revenue',
        severity: 'high',
        finding: 'AppStore 数值显著偏离均值（z = +2.41）',
        evidence: '单渠道 120,000（均值 25,000）',
      },
    ],
    drivers: [
      {
        factor: 'AppStore（revenue）',
        impact: '单项贡献占比达 80.0%',
        evidence: '120,000 / 150,000',
      },
      {
        factor: 'WebPay 稳定承接',
        impact: '订单转化保持平稳，未出现异常跌落',
        evidence: '260 笔订单 / 7,500 营收',
      },
    ],
    recommendations: [
      {
        title: '拆解 AppStore 增量礼包与复购留存',
        priority: 'high',
        action: '按商品档位下钻 AppStore 明细，确认增量是否来自单一限时活动。',
      },
      {
        title: '持续监控单渠道集中度风险',
        priority: 'medium',
        action: '为 WebPay 与 GooglePlay 设定环比预警阈值，分散单一渠道结算风险。',
      },
    ],
  },
  {
    id: 'payment',
    label: '支付失败率突增（离线启发式）',
    pageTitle: '支付通道健康监控',
    routeRaw: '/ops/payment-gateway?session_id=sess_9912',
    routeSanitized: '/ops/payment-gateway',
    redactedFields: ['route_query', 'bank_card', 'credential'],
    mode: 'heuristic',
    headline: '「支付通道健康监控」检测到 2 项显著波动信号（规则引擎离线模式）',
    summary: '未配置外部 LLM 时自动降级为确定性规则引擎：基于 z-score 离群算法与对比周期汇总，直接给出可复核的异常定位。',
    anomalies: [
      {
        metric: 'fail_rate',
        severity: 'high',
        finding: '通道 GW-EU-02 失败率显著偏高（z = +3.18）',
        evidence: '当前 14.6%（全通道均值 1.9%）',
      },
      {
        metric: 'avg_latency_ms',
        severity: 'medium',
        finding: '平均响应耗时较对比周期上升 38.5%',
        evidence: '当前 612 ms vs 上期 442 ms',
      },
    ],
    drivers: [
      {
        factor: 'GW-EU-02（failed_orders）',
        impact: '单通道贡献 71.4% 失败订单',
        evidence: '450 / 630 笔',
      },
    ],
    recommendations: [
      {
        title: '立即切流 GW-EU-02 至备用通道',
        priority: 'high',
        action: '结合审计日志核查最近 15 分钟上游网关超时错误码并执行权重降级。',
      },
      {
        title: '可选接入内部兼容模型增强归因',
        priority: 'low',
        action: '配置私有 OpenAI 兼容模型后可结合故障知识库自动匹配历史处置手册。',
      },
    ],
  },
]

const activeId = ref<string>('revenue')
const activeScenario = computed(() => {
  return scenarios.find((item) => item.id === activeId.value) || scenarios[0]
})
</script>

<template>
  <div class="dc-card dc-copilot-sandbox">
    <div class="dc-copilot-top">
      <div class="dc-copilot-tabs">
        <button
          v-for="item in scenarios"
          :key="item.id"
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': activeId === item.id }"
          @click="activeId = item.id"
        >
          {{ item.label }}
        </button>
      </div>

      <span
        class="dc-badge"
        :class="activeScenario.mode === 'llm' ? 'dc-badge--accent' : 'dc-badge--ok'"
      >
        模式：{{ activeScenario.mode === 'llm' ? 'LLM 深度归因' : '零 LLM 启发式降级' }}
      </span>
    </div>

    <div class="dc-redaction-bar">
      <div class="dc-redaction-row">
        <strong>入模前自动脱敏：</strong>
        <span
          v-for="field in activeScenario.redactedFields"
          :key="field"
          class="dc-badge dc-badge--warn"
        >
          已剔除 {{ field }}
        </span>
      </div>
      <div class="dc-route-diff">
        <span>原始路由：<code>{{ activeScenario.routeRaw }}</code></span>
        <span>→ 脱敏路由：<code>{{ activeScenario.routeSanitized }}</code></span>
      </div>
    </div>

    <div class="dc-copilot-headline">
      <h4>{{ activeScenario.headline }}</h4>
      <p>{{ activeScenario.summary }}</p>
    </div>

    <div class="dc-copilot-columns">
      <div class="dc-copilot-panel">
        <h5>异常信号（Anomalies）</h5>
        <div
          v-for="item in activeScenario.anomalies"
          :key="item.finding"
          class="dc-copilot-item"
        >
          <div class="dc-item-head">
            <code>{{ item.metric }}</code>
            <span class="dc-badge dc-badge--warn">{{ item.severity.toUpperCase() }}</span>
          </div>
          <div class="dc-item-title">{{ item.finding }}</div>
          <div class="dc-item-sub">{{ item.evidence }}</div>
        </div>
      </div>

      <div class="dc-copilot-panel">
        <h5>核心驱动（Drivers）</h5>
        <div
          v-for="item in activeScenario.drivers"
          :key="item.factor"
          class="dc-copilot-item"
        >
          <div class="dc-item-title">{{ item.factor }}</div>
          <div class="dc-item-sub">{{ item.impact }} · {{ item.evidence }}</div>
        </div>
      </div>

      <div class="dc-copilot-panel">
        <h5>行动建议（Recommendations）</h5>
        <div
          v-for="item in activeScenario.recommendations"
          :key="item.title"
          class="dc-copilot-item"
        >
          <div class="dc-item-head">
            <span class="dc-item-title">{{ item.title }}</span>
            <span class="dc-badge dc-badge--accent">{{ item.priority.toUpperCase() }}</span>
          </div>
          <div class="dc-item-sub">{{ item.action }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-copilot-sandbox {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dc-copilot-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dc-copilot-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dc-redaction-bar {
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
}

.dc-redaction-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dc-route-diff {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: var(--dc-text-muted);
  word-break: break-all;
}

.dc-copilot-headline {
  background: var(--dc-accent-soft);
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  padding: 14px 16px;
}

.dc-copilot-headline h4 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-copilot-headline p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--dc-text-muted);
}

.dc-copilot-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.dc-copilot-panel {
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dc-copilot-panel h5 {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-copilot-item {
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dc-item-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.dc-item-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dc-text);
}

.dc-item-sub {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dc-text-muted);
}

@media (max-width: 900px) {
  .dc-copilot-columns {
    grid-template-columns: 1fr;
  }
}
</style>

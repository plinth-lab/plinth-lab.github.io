<script setup lang="ts">
/**
 * PageCopilotSandbox
 * Split-pane interactive preview of DeckCore Page Copilot:
 * left pane displays the active operational table (with sensitive columns clearly
 * marked for pre-LLM redaction); right pane acts as the Copilot drawer supporting
 * one-click intents, custom questions, and LLM vs offline heuristic mode switching.
 */
import { computed, ref } from 'vue'

interface PageRow {
  channel: string
  revenue: number
  prevRevenue: number
  orders: number
  phone: string
}

const rows: PageRow[] = [
  { channel: 'AppStore', revenue: 120000, prevRevenue: 68000, orders: 2100, phone: '138****8000' },
  { channel: 'GooglePlay', revenue: 8000, prevRevenue: 8400, orders: 280, phone: '139****8001' },
  { channel: 'WebPay', revenue: 7500, prevRevenue: 7100, orders: 260, phone: '136****8002' },
  { channel: 'Steam', revenue: 5200, prevRevenue: 5400, orders: 210, phone: '137****8003' },
  { channel: 'TapTap', revenue: 4800, prevRevenue: 6200, orders: 190, phone: '135****8004' },
  { channel: 'Direct', revenue: 4500, prevRevenue: 4900, orders: 160, phone: '131****8005' },
]

type IntentKey = 'anomaly' | 'trend' | 'concentration' | 'actions'

const mode = ref<'llm' | 'heuristic'>('llm')
const activeIntent = ref<IntentKey>('anomaly')
const customQuery = ref<string>('')
const lastAsked = ref<string>('请排查当前页面数据中的异常波动并说明证据。')

const presets: Array<{ key: IntentKey; label: string; question: string }> = [
  { key: 'anomaly', label: '排查异常波动', question: '请排查当前页面数据中的异常波动并说明证据。' },
  { key: 'trend', label: '解读环比驱动', question: '对比上期营收，拆解本期增长与下跌最明显的渠道。' },
  { key: 'concentration', label: '头部集中度评估', question: '评估当前渠道营收集中度风险并列出前三大贡献项。' },
  { key: 'actions', label: '生成行动建议', question: '基于当前数据表现，给出按优先级排序的运营与风控动作。' },
]

const analysis = computed(() => {
  const isLlm = mode.value === 'llm'
  if (activeIntent.value === 'trend') {
    return {
      headline: isLlm
        ? '本期总营收 $150,000（环比 +50.0%），增量几乎全部由 AppStore 贡献'
        : '环比波动显著：revenue 较对比周期上升 50.0%（规则引擎分析）',
      summary: 'AppStore 较上期暴涨 +76.5%（+$52,000），而 TapTap 环比下滑 -22.6%，其余渠道维持平稳。',
      cards: [
        { tag: 'HIGH · 环比上升', title: 'AppStore 环比 +76.5%', detail: '$120,000 vs 上期 $68,000（净增 $52,000）' },
        { tag: 'MEDIUM · 环比下跌', title: 'TapTap 环比 -22.6%', detail: '$4,800 vs 上期 $6,200，建议核查投放或版本审核状态' },
        { tag: 'ACTION · 优先动作', title: '拆解 AppStore 商品档位与复购', detail: '下钻确认增量来自限时活动包还是自然留存提升' },
      ],
    }
  }
  if (activeIntent.value === 'concentration') {
    return {
      headline: isLlm
        ? '高集中度预警：AppStore 单渠道占总营收 80.0%，存在单点结算依赖'
        : '检测到头部集中度风险：AppStore 单项占比 80.0%（阈值 50%）',
      summary: 'Top 1 渠道占比高达 80%，Top 3（AppStore + GooglePlay + WebPay）合计占比 90.3%。',
      cards: [
        { tag: 'HIGH · 集中度风险', title: 'Top 1 渠道占比 80.0%', detail: 'AppStore $120,000 / 总营收 $150,000' },
        { tag: 'MEDIUM · 渠道结构', title: 'WebPay 直充占比仅 5.0%', detail: '高毛利官网直充仍有较大引导转化空间' },
        { tag: 'ACTION · 优先动作', title: '提升 WebPay 官网活动导流', detail: '通过 WebPay 专属返利降低单一应用商店抽成与结算风险' },
      ],
    }
  }
  if (activeIntent.value === 'actions') {
    return {
      headline: isLlm
        ? '建议按 P0–P2 分层推进：稳住 AppStore 复购、排查 TapTap 下滑、拉升 WebPay'
        : '已基于 2 项异常与 1 项集中度信号生成 3 条行动建议',
      summary: '所有结论均已绑定当前表格可复核数值，并记录脱敏后的 copilot.analyze 审计事件。',
      cards: [
        { tag: 'P0 · 立即核查', title: '定位 TapTap -22.6% 下跌原因', detail: '核查近 7 日广告素材、支付回调失败率与评论区反馈' },
        { tag: 'P1 · 增长放大', title: '复盘 AppStore 爆量活动礼包', detail: '评估高 ARPU 用户 7 日留存并制定次月续费触达策略' },
        { tag: 'P2 · 结构优化', title: '配置集中度与环比自动告警', detail: '在 BI 看板固化周度追踪卡片并授权业务负责人只读分享' },
      ],
    }
  }
  return {
    headline: isLlm
      ? '检测到 2 项高显著异常：总营收环比 +50% 且 AppStore 离群（z = +2.41）'
      : '「每日营收汇总」检测到 2 项显著波动信号（零 LLM 规则引擎模式）',
    summary: '入模前已自动剥离 user_phone、api_key 与 route_query，统计信号验证 AppStore 为核心异常驱动。',
    cards: [
      { tag: 'HIGH · 离群信号', title: 'AppStore 数值显著偏高（z = +2.41）', detail: '单渠道 $120,000，全渠道均值 $25,000' },
      { tag: 'HIGH · 环比异常', title: '总营收较对比周期上升 50.0%', detail: '当前 $150,000 vs 对比周期 $100,000' },
      { tag: 'ACTION · 下一步', title: '按商品档位与地区下钻核对明细', detail: '点击左侧表格即可进一步筛选或一键导出复核' },
    ],
  }
})

function askPreset(preset: { key: IntentKey; question: string }) {
  activeIntent.value = preset.key
  lastAsked.value = preset.question
}

function submitCustom() {
  const q = customQuery.value.trim()
  if (!q) {
    return
  }
  lastAsked.value = q
  if (q.includes('环比') || q.includes('增长') || q.includes('下跌')) {
    activeIntent.value = 'trend'
  } else if (q.includes('集中') || q.includes('占比')) {
    activeIntent.value = 'concentration'
  } else if (q.includes('建议') || q.includes('怎么') || q.includes('优化')) {
    activeIntent.value = 'actions'
  } else {
    activeIntent.value = 'anomaly'
  }
  customQuery.value = ''
}
</script>

<template>
  <div class="vp-raw dc-copilot-layout">
    <div class="dc-copilot-left">
      <div class="dc-pane-head">
        <div>
          <strong>当前激活页面：每日营收汇总</strong>
          <span class="dc-pane-sub">route: <code>/reports/revenue-daily</code>（已剥离 ?access_token=...）</span>
        </div>
        <span class="dc-badge dc-badge--warn">已自动脱敏 4 项敏感字段</span>
      </div>

      <div class="dc-kpi-strip">
        <div class="dc-kpi-box">
          <span>本期总营收</span>
          <strong>$150,000</strong>
          <em>环比 +50.0%</em>
        </div>
        <div class="dc-kpi-box">
          <span>对比期营收</span>
          <strong>$100,000</strong>
          <em>上一周期</em>
        </div>
        <div class="dc-kpi-box">
          <span>总订单量</span>
          <strong>3,200 笔</strong>
          <em>6 个渠道</em>
        </div>
      </div>

      <div class="dc-mini-grid">
        <div class="dc-mini-row dc-mini-row--head">
          <div>渠道</div>
          <div class="dc-r">本期营收</div>
          <div class="dc-r">上期营收</div>
          <div class="dc-r">订单</div>
          <div>手机号 (自动脱敏)</div>
        </div>
        <div v-for="row in rows" :key="row.channel" class="dc-mini-row">
          <div class="dc-strong">{{ row.channel }}</div>
          <div class="dc-r">${{ row.revenue.toLocaleString() }}</div>
          <div class="dc-r dc-muted">${{ row.prevRevenue.toLocaleString() }}</div>
          <div class="dc-r">{{ row.orders }}</div>
          <div class="dc-redacted">🛡️ [REDACTED]</div>
        </div>
      </div>
    </div>

    <div class="dc-copilot-right">
      <div class="dc-pane-head">
        <strong>✨ Page Copilot 辅助分析抽屉</strong>
        <div class="dc-mode-switch">
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': mode === 'llm' }"
            @click="mode = 'llm'"
          >
            LLM 深度模式
          </button>
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': mode === 'heuristic' }"
            @click="mode = 'heuristic'"
          >
            零 LLM 启发式
          </button>
        </div>
      </div>

      <div class="dc-prompt-chips">
        <button
          v-for="p in presets"
          :key="p.key"
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': activeIntent === p.key }"
          @click="askPreset(p)"
        >
          {{ p.label }}
        </button>
      </div>

      <div class="dc-asked-line">
        <span>当前问题：</span>{{ lastAsked }}
      </div>

      <div class="dc-result-banner">
        <div class="dc-result-title">{{ analysis.headline }}</div>
        <div class="dc-result-desc">{{ analysis.summary }}</div>
      </div>

      <div class="dc-result-cards">
        <div v-for="card in analysis.cards" :key="card.title" class="dc-result-card">
          <span class="dc-badge dc-badge--accent">{{ card.tag }}</span>
          <div class="dc-rc-title">{{ card.title }}</div>
          <div class="dc-rc-detail">{{ card.detail }}</div>
        </div>
      </div>

      <form class="dc-ask-form" @submit.prevent="submitCustom">
        <input
          v-model="customQuery"
          type="text"
          class="dc-ask-input"
          placeholder="试试输入：为什么环比增长？集中度高吗？给些优化建议..."
        >
        <button type="submit" class="dc-btn dc-btn--primary">发送分析</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.dc-copilot-layout {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 16px;
}

.dc-copilot-left,
.dc-copilot-right {
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-pane-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--dc-text);
}

.dc-pane-sub {
  display: block;
  font-size: 12px;
  color: var(--dc-text-muted);
  margin-top: 2px;
}

.dc-mode-switch,
.dc-prompt-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dc-kpi-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.dc-kpi-box {
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  border-radius: 9px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dc-kpi-box span {
  font-size: 11.5px;
  color: var(--dc-text-muted);
}

.dc-kpi-box strong {
  font-size: 17px;
  font-weight: 800;
  color: var(--dc-text);
}

.dc-kpi-box em {
  font-style: normal;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dc-emerald);
}

.dc-mini-grid {
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  overflow: hidden;
}

.dc-mini-row {
  display: grid;
  grid-template-columns: 1.1fr 1fr 1fr 0.7fr 1.2fr;
  align-items: center;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dc-border);
  font-size: 12.5px;
  color: var(--dc-text);
}

.dc-mini-row:last-child {
  border-bottom: none;
}

.dc-mini-row--head {
  background: var(--dc-surface-muted);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-r {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dc-strong {
  font-weight: 600;
}

.dc-muted {
  color: var(--dc-text-muted);
}

.dc-redacted {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  color: var(--dc-rose);
  font-weight: 600;
}

.dc-asked-line {
  font-size: 12.5px;
  color: var(--dc-text-muted);
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--dc-surface-muted);
}

.dc-asked-line span {
  font-weight: 700;
  color: var(--dc-text);
}

.dc-result-banner {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--dc-accent-soft);
  border: 1px solid var(--dc-border);
}

.dc-result-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--dc-text);
  margin-bottom: 4px;
}

.dc-result-desc {
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dc-text-muted);
}

.dc-result-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-result-card {
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dc-rc-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-rc-detail {
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-ask-form {
  margin-top: auto;
  display: flex;
  gap: 8px;
}

.dc-ask-input {
  flex: 1;
  height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

@media (max-width: 980px) {
  .dc-copilot-layout {
    grid-template-columns: 1fr;
  }
}
</style>

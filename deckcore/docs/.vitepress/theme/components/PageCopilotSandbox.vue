<script setup lang="ts">
/**
 * PageCopilotSandbox
 * Antigravity / Codex Desktop-inspired split-pane Copilot workspace:
 * - Unified desktop frame with hairline divider (left operational view, right docked agent sidebar)
 * - Multi-turn conversation history with collapsible tool/redaction execution steps
 * - Clean editorial AI response typography (no heavy full-width alert banners)
 * - Floating rounded composer with inline model mode selector, @context badge, and round send button
 */
import { nextTick, ref } from 'vue'

interface PageRow {
  channel: string
  revenue: number
  prevRevenue: number
  orders: number
}

interface TraceStep {
  label: string
  detail: string
}

interface InsightLine {
  dot: 'high' | 'medium' | 'action'
  title: string
  detail: string
}

interface ChatTurn {
  id: number
  role: 'user' | 'assistant'
  text: string
  mode?: 'llm' | 'heuristic'
  steps?: TraceStep[]
  stepsOpen?: boolean
  headline?: string
  insights?: InsightLine[]
  followUps?: string[]
}

const rows: PageRow[] = [
  { channel: 'AppStore', revenue: 120000, prevRevenue: 68000, orders: 2100 },
  { channel: 'GooglePlay', revenue: 8000, prevRevenue: 8400, orders: 280 },
  { channel: 'WebPay', revenue: 7500, prevRevenue: 7100, orders: 260 },
  { channel: 'Steam', revenue: 5200, prevRevenue: 5400, orders: 210 },
  { channel: 'TapTap', revenue: 4800, prevRevenue: 6200, orders: 190 },
  { channel: 'Direct', revenue: 4500, prevRevenue: 4900, orders: 160 },
]

const mode = ref<'llm' | 'heuristic'>('llm')
const inputText = ref<string>('')
const isThinking = ref<boolean>(false)
const threadRef = ref<HTMLElement | null>(null)
let nextTurnId = 3

function buildAssistantTurn(question: string, activeMode: 'llm' | 'heuristic'): ChatTurn {
  const isLlm = activeMode === 'llm'
  const baseSteps: TraceStep[] = [
    { label: '读取 activePageContext', detail: '/reports/revenue-daily · 6 行 · 2 组对比汇总' },
    { label: '入模前自动脱敏', detail: '已剥离 route_query, user_phone, password_hash, api_key' },
    { label: '统计信号预计算', detail: 'z-score = +2.41 · 环比 +50.0% · Top1 占比 80.0%' },
    { label: isLlm ? '调用 AI 大模型归因' : '执行自定义本地业务规则', detail: isLlm ? '结合业务上下文生成深度归因与建议' : '按企业自定义业务阈值完成波动与集中度排查（免模型可用）' },
  ]

  if (question.includes('环比') || question.includes('增长') || question.includes('下跌') || question.includes('驱动')) {
    return {
      id: nextTurnId++,
      role: 'assistant',
      mode: activeMode,
      steps: baseSteps,
      stepsOpen: false,
      headline: isLlm
        ? '本期总营收 $150,000（环比 +50.0%），增量几乎全部由 AppStore 贡献。'
        : '环比显著波动：总营收较上期上升 50.0%（规则引擎）。',
      text: '对比上一周期（$100,000），各渠道分化明显：',
      insights: [
        { dot: 'high', title: 'AppStore 环比 +76.5%（+$52,000）', detail: '$120,000 vs 上期 $68,000，是本期总营收跃升的唯一主驱动。' },
        { dot: 'medium', title: 'TapTap 环比 -22.6%（-$1,400）', detail: '$4,800 vs 上期 $6,200，建议核查近 7 日投放素材与支付回调。' },
        { dot: 'action', title: '建议动作：按商品档位下钻 AppStore 增量', detail: '区分限时活动礼包拉动与自然复购增长，评估次月留存。' },
      ],
      followUps: ['评估当前渠道集中度风险', '给出 P0–P2 优化行动清单'],
    }
  }

  if (question.includes('集中') || question.includes('占比') || question.includes('风险')) {
    return {
      id: nextTurnId++,
      role: 'assistant',
      mode: activeMode,
      steps: baseSteps,
      stepsOpen: false,
      headline: isLlm
        ? '头部集中度偏高：AppStore 单渠道占总营收 80.0%，存在单点渠道依赖。'
        : '集中度告警：AppStore 单项贡献占比 80.0%（超过 50% 阈值）。',
      text: 'Top 3 渠道（AppStore + GooglePlay + WebPay）合计占比 90.3%：',
      insights: [
        { dot: 'high', title: 'AppStore 单项占比 80.0%', detail: '$120,000 / $150,000，一旦审核或结算波动将直接影响大盘。' },
        { dot: 'medium', title: 'WebPay 官网直充仅占 5.0%', detail: '当前 $7,500（260 笔），高毛利直充通道仍有较大引导空间。' },
        { dot: 'action', title: '建议动作：配置 WebPay 返利活动分流', detail: '降低单一应用商店抽成与政策风险，并固化周度集中度看板。' },
      ],
      followUps: ['对比上期拆解增长与下跌渠道', '给出 P0–P2 优化行动清单'],
    }
  }

  if (question.includes('建议') || question.includes('行动') || question.includes('清单') || question.includes('优化')) {
    return {
      id: nextTurnId++,
      role: 'assistant',
      mode: activeMode,
      steps: baseSteps,
      stepsOpen: false,
      headline: isLlm
        ? '建议按 P0–P2 分层推进：止损 TapTap、复盘 AppStore 留存、拉升 WebPay。'
        : '已基于 2 项异常与 1 项集中度信号生成 3 条行动建议。',
      text: '所有建议均绑定当前页面可复核数据，本次分析已写入脱敏审计日志：',
      insights: [
        { dot: 'high', title: 'P0 · 核查 TapTap 环比下滑 -22.6%', detail: '排查最近 7 天版本审核、支付回调成功率与评论区异常反馈。' },
        { dot: 'medium', title: 'P1 · 复盘 AppStore 爆量礼包 7 日留存', detail: '锁定高 ARPU 档位用户，提前规划次月续费触达。' },
        { dot: 'action', title: 'P2 · 将当前视图固化至 BI 看板', detail: '开启只读分享（固化创建者 DataScope），供管理层每日巡检。' },
      ],
      followUps: ['排查当前页面数据中的异常波动', '评估当前渠道集中度风险'],
    }
  }

  return {
    id: nextTurnId++,
    role: 'assistant',
    mode: activeMode,
    steps: baseSteps,
    stepsOpen: false,
    headline: isLlm
      ? '检测到 2 项显著异常：总营收环比 +50.0%，且 AppStore 显著离群（z = +2.41）。'
      : '「每日营收汇总」检测到 2 项显著波动信号（本地规则自动分析）。',
    text: '入模前已自动剔除手机号、密钥与 URL 参数，核心证据如下：',
    insights: [
      { dot: 'high', title: 'AppStore 营收离群（z = +2.41）', detail: '单渠道 $120,000，显著高于全渠道均值 $25,000。' },
      { dot: 'high', title: '总营收较对比周期上升 +50.0%', detail: '本期 $150,000 vs 上期 $100,000，订单总量 3,200 笔。' },
      { dot: 'action', title: '下一步建议：下钻商品档位与地区明细', detail: '确认增量是否集中在单一活动礼包，并同步核查 TapTap 下滑。' },
    ],
    followUps: ['对比上期拆解增长与下跌渠道', '评估当前渠道集中度风险', '给出 P0–P2 优化行动清单'],
  }
}

const turns = ref<ChatTurn[]>([
  { id: 1, role: 'user', text: '排查当前页面数据中的异常波动并给出证据' },
  buildAssistantTurn('排查当前页面数据中的异常波动并给出证据', 'llm'),
])

function scrollToBottom() {
  nextTick(() => {
    if (threadRef.value) {
      threadRef.value.scrollTop = threadRef.value.scrollHeight
    }
  })
}

function sendQuestion(text?: string) {
  const q = (text ?? inputText.value).trim()
  if (!q || isThinking.value) {
    return
  }
  inputText.value = ''
  turns.value.push({ id: nextTurnId++, role: 'user', text: q })
  isThinking.value = true
  scrollToBottom()

  setTimeout(() => {
    turns.value.push(buildAssistantTurn(q, mode.value))
    isThinking.value = false
    scrollToBottom()
  }, 260)
}

function resetThread() {
  turns.value = [
    { id: nextTurnId++, role: 'user', text: '排查当前页面数据中的异常波动并给出证据' },
    buildAssistantTurn('排查当前页面数据中的异常波动并给出证据', mode.value),
  ]
  scrollToBottom()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendQuestion()
  }
}
</script>

<template>
  <div class="vp-raw dc-desktop-frame">
    <section class="dc-main-pane">
      <header class="dc-pane-bar">
        <div class="dc-pane-title-group">
          <span class="dc-dot-live" />
          <strong>每日营收汇总</strong>
          <span class="dc-route-pill">/reports/revenue-daily</span>
        </div>
        <span class="dc-shield-pill">🛡️ 已自动脱敏 4 项敏感字段</span>
      </header>

      <div class="dc-main-body">
        <div class="dc-kpi-row">
          <div class="dc-kpi-card">
            <span>本期总营收</span>
            <strong>$150,000</strong>
            <em class="dc-up">环比 +50.0%</em>
          </div>
          <div class="dc-kpi-card">
            <span>对比期营收</span>
            <strong>$100,000</strong>
            <em>上一周期</em>
          </div>
          <div class="dc-kpi-card">
            <span>总订单量</span>
            <strong>3,200 笔</strong>
            <em>6 个活跃渠道</em>
          </div>
        </div>

        <div class="dc-data-table">
          <div class="dc-data-row dc-data-row--head">
            <div>渠道</div>
            <div class="dc-num">本期营收</div>
            <div class="dc-num">上期营收</div>
            <div class="dc-num">订单数</div>
            <div>手机号（入模脱敏）</div>
          </div>
          <div v-for="row in rows" :key="row.channel" class="dc-data-row">
            <div class="dc-strong">{{ row.channel }}</div>
            <div class="dc-num">${{ row.revenue.toLocaleString() }}</div>
            <div class="dc-num dc-muted">${{ row.prevRevenue.toLocaleString() }}</div>
            <div class="dc-num">{{ row.orders.toLocaleString() }}</div>
            <div class="dc-redacted">🛡️ [REDACTED]</div>
          </div>
        </div>

        <div class="dc-context-foot">
          <span>Copilot 上下文绑定：</span>
          <code>page_key=revenue_daily</code>
          <code>rows=6</code>
          <code>compare_summary=enabled</code>
          <code>audit=copilot.analyze</code>
        </div>
      </div>
    </section>

    <aside class="dc-agent-sidebar">
      <div class="dc-agent-notice" role="note">
        离线模拟 · 正式环境支持 OpenAI / Ollama / vLLM
      </div>
      <header class="dc-agent-bar">
        <div class="dc-agent-title">
          <span class="dc-spark">✦</span>
          <strong>DeckCore Copilot</strong>
          <span class="dc-agent-tag">{{ mode === 'llm' ? 'AI 大模型' : '本地规则' }}</span>
        </div>
        <button
          type="button"
          class="dc-icon-btn"
          title="新会话"
          @click="resetThread"
        >
          ＋ 新会话
        </button>
      </header>

      <div ref="threadRef" class="dc-thread">
        <div
          v-for="turn in turns"
          :key="turn.id"
          class="dc-turn"
          :class="turn.role === 'user' ? 'dc-turn--user' : 'dc-turn--ai'"
        >
          <div v-if="turn.role === 'user'" class="dc-user-bubble">
            {{ turn.text }}
          </div>

          <div v-else class="dc-ai-block">
            <button
              v-if="turn.steps"
              type="button"
              class="dc-steps-toggle"
              @click="turn.stepsOpen = !turn.stepsOpen"
            >
              <span class="dc-step-check">✓</span>
              <span>已执行 {{ turn.steps.length }} 步上下文脱敏与信号分析</span>
              <span class="dc-chevron">{{ turn.stepsOpen ? '▾' : '▸' }}</span>
            </button>

            <div v-if="turn.steps && turn.stepsOpen" class="dc-steps-list">
              <div v-for="step in turn.steps" :key="step.label" class="dc-step-row">
                <span class="dc-step-ok">✓</span>
                <strong>{{ step.label }}</strong>
                <span>{{ step.detail }}</span>
              </div>
            </div>

            <div class="dc-ai-headline">{{ turn.headline }}</div>
            <p class="dc-ai-lead">{{ turn.text }}</p>

            <ul v-if="turn.insights" class="dc-insight-list">
              <li v-for="item in turn.insights" :key="item.title">
                <span class="dc-sev-dot" :class="'dc-sev-dot--' + item.dot" />
                <div>
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.detail }}</span>
                </div>
              </li>
            </ul>

            <div v-if="turn.followUps" class="dc-followups">
              <button
                v-for="q in turn.followUps"
                :key="q"
                type="button"
                class="dc-chip"
                @click="sendQuestion(q)"
              >
                ↳ {{ q }}
              </button>
            </div>
          </div>
        </div>

        <div v-if="isThinking" class="dc-thinking">
          <span class="dc-spinner" />
          正在脱敏上下文并计算统计信号...
        </div>
      </div>

      <div class="dc-composer-wrap">
        <div class="dc-composer">
          <textarea
            v-model="inputText"
            rows="2"
            class="dc-composer-input"
            placeholder="向当前页面提问，如：为什么环比增长？集中度高吗？给些优化建议（Enter 发送）"
            @keydown="onKeydown"
          />
          <div class="dc-composer-bar">
            <div class="dc-composer-meta">
              <span class="dc-ctx-chip">@每日营收汇总</span>
              <button
                type="button"
                class="dc-mode-pill"
                @click="mode = mode === 'llm' ? 'heuristic' : 'llm'"
              >
                {{ mode === 'llm' ? '模式：AI 大模型深度分析 ▾' : '模式：自定义本地业务规则 ▾' }}
              </button>
            </div>
            <button
              type="button"
              class="dc-send-btn"
              :disabled="!inputText.trim() || isThinking"
              aria-label="发送分析"
              @click="sendQuestion()"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.dc-desktop-frame {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) 420px;
  border: 1px solid var(--dc-border-strong);
  border-radius: 14px;
  overflow: hidden;
  background: var(--dc-surface);
  min-height: 540px;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06);
}

.dc-main-pane {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--dc-border);
  background: var(--dc-surface);
}

.dc-pane-bar,
.dc-agent-bar {
  height: 46px;
  padding: 0 16px;
  border-bottom: 1px solid var(--dc-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  background: var(--dc-surface-muted);
}

.dc-pane-title-group,
.dc-agent-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--dc-text);
}

.dc-dot-live {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--dc-emerald);
}

.dc-route-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--dc-surface-elevated);
  color: var(--dc-text-muted);
}

.dc-shield-pill {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--dc-emerald-soft);
  color: var(--dc-emerald);
}

.dc-main-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.dc-kpi-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.dc-kpi-card {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dc-kpi-card span {
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-kpi-card strong {
  font-size: 20px;
  font-weight: 800;
  color: var(--dc-text);
}

.dc-kpi-card em {
  font-style: normal;
  font-size: 11.5px;
  color: var(--dc-text-muted);
}

.dc-kpi-card em.dc-up {
  color: var(--dc-emerald);
  font-weight: 700;
}

.dc-data-table {
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  overflow: hidden;
}

.dc-data-row {
  display: grid;
  grid-template-columns: 1.05fr 1fr 1fr 0.85fr 1.35fr;
  column-gap: 12px;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--dc-border);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-data-row:last-child {
  border-bottom: none;
}

.dc-data-row--head {
  background: var(--dc-surface-muted);
  font-size: 12px;
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-num {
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
  font-size: 12px;
  font-weight: 600;
  color: var(--dc-rose);
}

.dc-context-foot {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--dc-text-muted);
  padding-top: 10px;
  border-top: 1px dashed var(--dc-border);
}

.dc-context-foot code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--dc-surface-elevated);
  color: var(--dc-text);
}

.dc-agent-notice {
  padding: 10px 16px;
  border-bottom: 1px solid var(--dc-border);
  color: var(--dc-text-muted);
  font-size: 11px;
  line-height: 1.6;
}

/* Right docked Antigravity / Codex desktop sidebar */
.dc-agent-sidebar {
  display: flex;
  flex-direction: column;
  background: var(--dc-surface-muted);
  height: 540px;
}

.dc-spark {
  color: var(--dc-accent);
  font-size: 14px;
}

.dc-agent-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
}

.dc-icon-btn {
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
}

.dc-icon-btn:hover {
  background: var(--dc-surface-elevated);
}

.dc-thread {
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dc-turn--user {
  display: flex;
  justify-content: flex-end;
}

.dc-user-bubble {
  max-width: 88%;
  padding: 9px 13px;
  border-radius: 12px 12px 4px 12px;
  background: var(--dc-surface-elevated);
  border: 1px solid var(--dc-border);
  font-size: 13px;
  line-height: 1.5;
  color: var(--dc-text);
}

.dc-ai-block {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.dc-steps-toggle {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  color: var(--dc-text-muted);
  font-size: 12px;
  cursor: pointer;
}

.dc-steps-toggle:hover {
  border-color: var(--dc-border-strong);
  color: var(--dc-text);
}

.dc-step-check,
.dc-step-ok {
  color: var(--dc-emerald);
  font-weight: 800;
}

.dc-steps-list {
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dc-step-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  font-size: 11.5px;
  color: var(--dc-text-muted);
}

.dc-step-row strong {
  color: var(--dc-text);
}

.dc-ai-headline {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.45;
  color: var(--dc-text);
}

.dc-ai-lead {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dc-text-muted);
}

.dc-insight-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-insight-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12.5px;
  line-height: 1.5;
}

.dc-insight-list li strong {
  display: block;
  color: var(--dc-text);
  font-weight: 600;
}

.dc-insight-list li span {
  color: var(--dc-text-muted);
}

.dc-sev-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  margin-top: 6px;
  flex-shrink: 0;
}

.dc-sev-dot--high {
  background: var(--dc-rose);
}

.dc-sev-dot--medium {
  background: var(--dc-accent);
}

.dc-sev-dot--action {
  background: var(--dc-emerald);
}

.dc-followups {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 2px;
}

.dc-chip {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  color: var(--dc-text-muted);
  font-size: 11.5px;
  cursor: pointer;
}

.dc-chip:hover {
  border-color: var(--dc-accent);
  color: var(--dc-accent);
}

.dc-thinking {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-spinner {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 2px solid var(--dc-border-strong);
  border-top-color: var(--dc-accent);
  animation: dc-spin 0.7s linear infinite;
}

@keyframes dc-spin {
  to {
    transform: rotate(360deg);
  }
}

.dc-composer-wrap {
  padding: 10px 12px 12px;
  border-top: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
}

.dc-composer {
  border: 1px solid var(--dc-border-strong);
  border-radius: 14px;
  background: var(--dc-surface);
  padding: 10px 10px 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-composer:focus-within {
  border-color: var(--dc-accent);
  box-shadow: 0 0 0 2px var(--dc-accent-soft);
}

.dc-composer-input {
  width: 100%;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dc-text);
  font-size: 13px;
  line-height: 1.5;
  font-family: inherit;
}

.dc-composer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.dc-composer-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dc-ctx-chip {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--dc-surface-elevated);
  color: var(--dc-text);
}

.dc-mode-pill {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--dc-border);
  background: transparent;
  color: var(--dc-text-muted);
  cursor: pointer;
}

.dc-mode-pill:hover {
  color: var(--dc-text);
  border-color: var(--dc-border-strong);
}

.dc-send-btn {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: none;
  background: var(--dc-text);
  color: var(--dc-surface);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dc-send-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

@media (max-width: 980px) {
  .dc-desktop-frame {
    grid-template-columns: 1fr;
  }

  .dc-main-pane {
    border-right: none;
    border-bottom: 1px solid var(--dc-border);
  }

  .dc-agent-sidebar {
    height: 480px;
  }
}
</style>

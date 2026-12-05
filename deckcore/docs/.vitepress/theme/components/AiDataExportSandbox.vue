<script setup lang="ts">
/**
 * AiDataExportSandbox
 * Interactive preview of DeckCore's AI self-service data export workflow:
 * natural-language request -> knowledge-pack matching -> read-only SQL guard +
 * automatic DataScope injection -> sample preview -> async taskd streaming CSV export.
 */
import { computed, onUnmounted, ref } from 'vue'

interface ExportPreset {
  id: string
  label: string
  prompt: string
  knowledgeHit: string
  sql: string
  estimatedRows: number
  columns: string[]
  sampleRows: Array<Record<string, string | number>>
}

const presets: ExportPreset[] = [
  {
    id: 'high-value',
    label: '近 7 天 AppStore 高额付费明细',
    prompt: '拉一下最近 7 天 AppStore 渠道单笔金额大于 500 美元的付费订单明细，按金额降序',
    knowledgeHit: '命中口径《营收与订单表》：pay_status = 1（已到账），自动排除退款与测试账号',
    sql: `SELECT order_no, user_id, channel, region, amount_usd, paid_at
FROM dw_orders_fact
WHERE paid_at >= '2026-11-29 00:00:00'
  AND pay_status = 1
  AND is_test_account = 0
  AND channel = 'AppStore'
  AND amount_usd > 500
  AND org_id IN ('org_cn_east', 'org_global') -- 服务端强制注入行级权限
ORDER BY amount_usd DESC
LIMIT 50000`,
    estimatedRows: 12840,
    columns: ['order_no', 'user_id', 'channel', 'region', 'amount_usd', 'paid_at'],
    sampleRows: [
      { order_no: 'ORD-99281', user_id: 'U_40821', channel: 'AppStore', region: '北美', amount_usd: 1298, paid_at: '2026-12-05 18:22' },
      { order_no: 'ORD-99104', user_id: 'U_18293', channel: 'AppStore', region: '日韩', amount_usd: 998, paid_at: '2026-12-05 14:09' },
      { order_no: 'ORD-98932', user_id: 'U_77210', channel: 'AppStore', region: '华东', amount_usd: 648, paid_at: '2026-12-04 21:41' },
      { order_no: 'ORD-98711', user_id: 'U_51092', channel: 'AppStore', region: '欧洲', amount_usd: 548, paid_at: '2026-12-04 09:15' },
    ],
  },
  {
    id: 'refund-rate',
    label: '各渠道退款率与失败订单汇总',
    prompt: '按渠道和区域汇总近 30 天退款单数、退款金额和退款率，帮我导出 Excel',
    knowledgeHit: '命中口径《退款核算规则》：退款率 = 退款单数 / 总成功单数，过滤已撤销工单',
    sql: `SELECT channel, region, COUNT(*) AS refund_orders,
       ROUND(SUM(refund_usd), 2) AS refund_usd,
       ROUND(COUNT(*) * 100.0 / NULLIF(MAX(total_orders), 0), 2) AS refund_rate_pct
FROM dw_refund_summary
WHERE stat_date >= '2026-11-06'
  AND org_id IN ('org_cn_east', 'org_global') -- 服务端强制注入行级权限
GROUP BY channel, region
ORDER BY refund_usd DESC
LIMIT 5000`,
    estimatedRows: 36,
    columns: ['channel', 'region', 'refund_orders', 'refund_usd', 'refund_rate_pct'],
    sampleRows: [
      { channel: 'AppStore', region: '北美', refund_orders: 142, refund_usd: 8420.5, refund_rate_pct: 1.84 },
      { channel: 'GooglePlay', region: '欧洲', refund_orders: 98, refund_usd: 4190.0, refund_rate_pct: 2.31 },
      { channel: 'WebPay', region: '华东', refund_orders: 19, refund_usd: 912.0, refund_rate_pct: 0.42 },
      { channel: 'TapTap', region: '华南', refund_orders: 27, refund_usd: 1180.0, refund_rate_pct: 0.89 },
    ],
  },
]

const activeId = ref<string>('high-value')
const customPrompt = ref<string>('')
const exportState = ref<'idle' | 'running' | 'done'>('idle')
const progress = ref<number>(0)
const exportTimers = new Set<ReturnType<typeof setTimeout>>()

function clearExportTimers() {
  exportTimers.forEach((timer) => clearTimeout(timer))
  exportTimers.clear()
}

onUnmounted(clearExportTimers)

const current = computed(() => presets.find((p) => p.id === activeId.value) || presets[0])

function switchPreset(id: string) {
  clearExportTimers()
  activeId.value = id
  exportState.value = 'idle'
  progress.value = 0
}

function submitCustomPrompt() {
  const q = customPrompt.value.trim()
  if (!q) return
  switchPreset(q.includes('退款') ? 'refund-rate' : 'high-value')
  customPrompt.value = ''
}

function runAsyncExport() {
  if (exportState.value === 'running') return
  exportState.value = 'running'
  progress.value = 18
  const steps = [42, 74, 100]
  steps.forEach((val, idx) => {
    const timer = setTimeout(() => {
      exportTimers.delete(timer)
      progress.value = val
      if (val === 100) {
        exportState.value = 'done'
      }
    }, (idx + 1) * 320)
    exportTimers.add(timer)
  })
}

function downloadSampleCsv() {
  const cols = current.value.columns
  const lines = [cols.join(',')]
  current.value.sampleRows.forEach((row) => {
    lines.push(cols.map((c) => String(row[c] ?? '')).join(','))
  })
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `deckcore-ai-export-${current.value.id}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="vp-raw dc-export-shell">
    <div class="dc-export-notice" role="note">
      <strong>浏览器离线模拟沙盒（流程演示）</strong>
      <span>SQL、任务进度与通知均为模拟；下载仅包含下方 4 条样本。</span>
    </div>
    <div class="dc-export-left">
      <div class="dc-ex-head">
        <strong>① 运营用自然语言提导数需求</strong>
        <span class="dc-badge dc-badge--ok">只读 SQL 护栏已开启</span>
      </div>

      <div class="dc-ex-presets">
        <button
          v-for="p in presets"
          :key="p.id"
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': activeId === p.id }"
          @click="switchPreset(p.id)"
        >
          {{ p.label }}
        </button>
      </div>

      <div class="dc-ex-bubble">{{ current.prompt }}</div>

      <div class="dc-ex-hit">
        <strong>📚 知识库口径自动命中：</strong>
        <span>{{ current.knowledgeHit }}</span>
      </div>

      <div class="dc-ex-sql-wrap">
        <div class="dc-ex-sql-head">
          <span>AI 生成的受控只读 SQL（已禁止写操作与越权表）</span>
          <span class="dc-badge dc-badge--accent">预估 {{ current.estimatedRows.toLocaleString() }} 行</span>
        </div>
        <pre class="dc-ex-sql">{{ current.sql }}</pre>
      </div>

      <form class="dc-ex-form" @submit.prevent="submitCustomPrompt">
        <input
          v-model="customPrompt"
          type="text"
          class="dc-ex-input"
          placeholder="输入其他导数需求，如：汇总近 30 天各渠道退款率..."
        >
        <button type="submit" class="dc-btn">重新生成 SQL</button>
      </form>
    </div>

    <div class="dc-export-right">
      <div class="dc-ex-head">
        <strong>② 样本预览 &amp; 提交 taskd 异步流式导出</strong>
        <button type="button" class="dc-btn dc-btn--primary" @click="runAsyncExport">
          {{ exportState === 'running' ? 'taskd 导出中...' : '🚀 提交异步导出' }}
        </button>
      </div>

      <div class="dc-sample-table-wrap">
        <div class="dc-sample-table">
          <div
            class="dc-sample-row dc-sample-row--head"
            :style="{ gridTemplateColumns: `repeat(${current.columns.length}, minmax(84px, 1fr))` }"
          >
            <div v-for="col in current.columns" :key="col">{{ col }}</div>
          </div>
          <div
            v-for="(row, idx) in current.sampleRows"
            :key="idx"
            class="dc-sample-row"
            :style="{ gridTemplateColumns: `repeat(${current.columns.length}, minmax(84px, 1fr))` }"
          >
            <div v-for="col in current.columns" :key="col">{{ row[col] }}</div>
          </div>
        </div>
      </div>

      <div class="dc-taskd-card">
        <div class="dc-taskd-head">
          <strong>Go taskd 异步导出任务状态</strong>
          <span class="dc-badge" :class="exportState === 'done' ? 'dc-badge--ok' : 'dc-badge--accent'">
            {{ exportState === 'idle' ? '待提交' : exportState === 'running' ? `流式写入中 ${progress}%` : '模拟完成 · 飞书通知流程演示' }}
          </span>
        </div>
        <div class="dc-progress-track">
          <div class="dc-progress-fill" :style="{ width: progress + '%' }" />
        </div>
        <div class="dc-taskd-foot">
          <span>不阻塞 PHP-FPM · 支持百万行流式写 XLSX/CSV · 随时取消</span>
          <button
            v-if="exportState === 'done'"
            type="button"
            class="dc-btn dc-btn--primary"
            @click="downloadSampleCsv"
          >
            ⬇ 下载 4 条样本 CSV（演示版）
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-export-shell {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 16px;
}

.dc-export-notice {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
  padding: 12px 16px;
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  background: var(--dc-accent-soft);
  color: var(--dc-text);
  font-size: 13px;
  line-height: 1.6;
}

.dc-export-notice span {
  color: var(--dc-text-muted);
}

.dc-export-left,
.dc-export-right {
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-ex-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--dc-text);
}

.dc-ex-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dc-ex-bubble {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dc-surface-elevated);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-ex-hit {
  padding: 9px 12px;
  border-radius: 9px;
  background: var(--dc-emerald-soft);
  font-size: 12.5px;
  color: var(--dc-text);
}

.dc-ex-sql-wrap {
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  overflow: hidden;
}

.dc-ex-sql-head {
  padding: 7px 12px;
  background: var(--dc-surface-muted);
  border-bottom: 1px solid var(--dc-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-ex-sql {
  margin: 0;
  padding: 12px;
  background: #0f172a;
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.55;
  overflow-x: auto;
}

.dc-ex-form {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

.dc-ex-input {
  flex: 1;
  height: 35px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-sample-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--dc-border);
  border-radius: 10px;
}

.dc-sample-row {
  display: grid;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dc-border);
  font-size: 12px;
  color: var(--dc-text);
}

.dc-sample-row:last-child {
  border-bottom: none;
}

.dc-sample-row--head {
  background: var(--dc-surface-muted);
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-taskd-card {
  margin-top: auto;
  padding: 14px;
  border-radius: 10px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dc-taskd-head,
.dc-taskd-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dc-text-muted);
}

.dc-taskd-head strong {
  color: var(--dc-text);
}

.dc-progress-track {
  height: 10px;
  border-radius: 999px;
  background: var(--dc-surface-elevated);
  overflow: hidden;
}

.dc-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--dc-accent), #10b981);
  transition: width 0.25s ease;
}

@media (max-width: 960px) {
  .dc-export-shell {
    grid-template-columns: 1fr;
  }
}
</style>

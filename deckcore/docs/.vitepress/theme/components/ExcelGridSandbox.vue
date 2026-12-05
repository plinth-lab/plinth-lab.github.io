<script setup lang="ts">
/**
 * ExcelGridSandbox
 * Flagship 100,000-row high-density Excel-like grid demo (wrapped in vp-raw):
 * - 30,000 / 100,000 rows switchable with TypedArray index sorting
 * - True multi-column sorting (Shift+click or multi-sort toggle, showing 1↓ 2↑ priority badges)
 * - Mouse drag range selection with live Excel status bar (Count / Sum / Avg / Min / Max)
 * - Range-to-Chart one-click bar chart modal from selected rows
 * - Click-to-copy cell & TSV range copy (paste directly into Excel)
 * - Image thumbnail column (lightbox preview) & Video column (preview modal)
 */
import { computed, onMounted, onUnmounted, ref } from 'vue'

interface GridRow {
  id: number
  orderNo: string
  channel: string
  region: string
  creativeTitle: string
  thumbColorA: string
  thumbColorB: string
  videoDuration: string
  revenue: number
  orders: number
  conversion: number
}

type SortKey = 'revenue' | 'orders' | 'conversion'
type NumericColKey = 'revenue' | 'orders' | 'conversion'

interface SortRule {
  key: SortKey
  dir: 'asc' | 'desc'
}

const channels = ['AppStore', 'GooglePlay', 'WebPay', 'Steam', 'TapTap', 'Direct']
const regions = ['华东', '华南', '华北', '北美', '日韩', '欧洲']
const creatives = ['周年庆主KV', '限时礼包横幅', '主播口播素材', '新角色PV剪辑', '首充双倍海报', '海外落地页视频']
const palettes: Array<[string, string]> = [
  ['#f59e0b', '#b45309'],
  ['#0ea5e9', '#0369a1'],
  ['#10b981', '#047857'],
  ['#6366f1', '#4338ca'],
  ['#ec4899', '#be185d'],
  ['#14b8a6', '#0f766e'],
]
const durations = ['00:15', '00:30', '00:45', '01:02', '00:22', '00:18']
const rowHeight = 44
const viewportHeight = 380

function buildDataset(total: number) {
  const rows: GridRow[] = new Array(total)
  const revArr = new Float64Array(total)
  const ordArr = new Int32Array(total)
  const convArr = new Float64Array(total)

  for (let i = 0; i < total; i++) {
    const channel = channels[i % channels.length]
    const region = regions[(i * 7) % regions.length]
    const creativeTitle = creatives[(i * 5) % creatives.length]
    const pal = palettes[i % palettes.length]
    const base = ((i * 9301 + 49297) % 233280) / 233280
    const revenue = Math.round((800 + base * 98000) * 100) / 100
    const orders = 10 + ((i * 31) % 640)
    const conversion = Math.round((1.2 + base * 11.4) * 100) / 100

    rows[i] = {
      id: i,
      orderNo: `DC-${100000 + i}`,
      channel,
      region,
      creativeTitle,
      thumbColorA: pal[0],
      thumbColorB: pal[1],
      videoDuration: durations[i % durations.length],
      revenue,
      orders,
      conversion,
    }
    revArr[i] = revenue
    ordArr[i] = orders
    convArr[i] = conversion
  }

  return { rows, revArr, ordArr, convArr }
}

const fullDataset = buildDataset(100000)
const rowScale = ref<30000 | 100000>(100000)
const selectedChannel = ref<string>('ALL')
const keyword = ref<string>('')
const multiSortMode = ref<boolean>(true)
const sortRules = ref<SortRule[]>([
  { key: 'revenue', dir: 'desc' },
  { key: 'orders', dir: 'desc' },
])
const pinOrderCol = ref<boolean>(true)
const scrollTop = ref<number>(0)
const isMounted = ref<boolean>(false)
const copyToast = ref<string>('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

// Range selection state over visible rows & numeric columns
const numericCols: NumericColKey[] = ['revenue', 'orders', 'conversion']
const isDragging = ref<boolean>(false)
const anchorCell = ref<{ rowPos: number; colIdx: number } | null>({ rowPos: 0, colIdx: 0 })
const focusCell = ref<{ rowPos: number; colIdx: number } | null>({ rowPos: 4, colIdx: 1 })

// Chart & media preview modals
const showChart = ref<boolean>(false)
const mediaPreview = ref<{ type: 'image' | 'video'; row: GridRow } | null>(null)

function handleMouseUp() {
  isDragging.value = false
}

onMounted(() => {
  isMounted.value = true
  window.addEventListener('mouseup', handleMouseUp)
})

onUnmounted(() => {
  window.removeEventListener('mouseup', handleMouseUp)
})

const sortResult = computed(() => {
  const start = isMounted.value && typeof performance !== 'undefined' ? performance.now() : 0
  const limit = rowScale.value
  const ch = selectedChannel.value
  const kw = keyword.value.trim().toLowerCase()

  const indices: number[] = []
  for (let i = 0; i < limit; i++) {
    const row = fullDataset.rows[i]
    if (ch !== 'ALL' && row.channel !== ch) {
      continue
    }
    if (kw !== '' && !row.orderNo.toLowerCase().includes(kw)
      && !row.region.toLowerCase().includes(kw)
      && !row.creativeTitle.toLowerCase().includes(kw)
    ) {
      continue
    }
    indices.push(i)
  }

  const idxArr = Int32Array.from(indices)
  const rules = sortRules.value
  if (rules.length > 0) {
    const arrays = rules.map((r) => ({
      arr: r.key === 'revenue' ? fullDataset.revArr : r.key === 'orders' ? fullDataset.ordArr : fullDataset.convArr,
      dir: r.dir === 'desc' ? -1 : 1,
    }))
    idxArr.sort((a, b) => {
      for (let r = 0; r < arrays.length; r++) {
        const diff = (arrays[r].arr[a] - arrays[r].arr[b]) * arrays[r].dir
        if (diff !== 0) {
          return diff
        }
      }
      return a - b
    })
  }

  const sortMs = isMounted.value && typeof performance !== 'undefined'
    ? Math.round((performance.now() - start) * 10) / 10
    : 0

  return { indices: idxArr, sortMs }
})

const totalHeight = computed(() => sortResult.value.indices.length * rowHeight)

const visibleSlice = computed(() => {
  const idxArr = sortResult.value.indices
  const startIndex = Math.max(0, Math.floor(scrollTop.value / rowHeight) - 2)
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + 6
  const endIndex = Math.min(idxArr.length, startIndex + visibleCount)
  const items: Array<{ rowPos: number; row: GridRow }> = []
  for (let i = startIndex; i < endIndex; i++) {
    items.push({ rowPos: i, row: fullDataset.rows[idxArr[i]] })
  }
  return {
    offsetY: startIndex * rowHeight,
    items,
  }
})

const selectionBounds = computed(() => {
  if (!anchorCell.value || !focusCell.value || sortResult.value.indices.length === 0) {
    return null
  }
  const maxRow = sortResult.value.indices.length - 1
  return {
    r1: Math.min(maxRow, Math.min(anchorCell.value.rowPos, focusCell.value.rowPos)),
    r2: Math.min(maxRow, Math.max(anchorCell.value.rowPos, focusCell.value.rowPos)),
    c1: Math.min(anchorCell.value.colIdx, focusCell.value.colIdx),
    c2: Math.max(anchorCell.value.colIdx, focusCell.value.colIdx),
  }
})

const rangeSummary = computed(() => {
  const b = selectionBounds.value
  if (!b) {
    return null
  }
  const idxArr = sortResult.value.indices
  let count = 0
  let sum = 0
  let min = Infinity
  let max = -Infinity
  const chartRows: GridRow[] = []

  const maxInspectRows = Math.min(b.r2, b.r1 + 500)
  for (let r = b.r1; r <= maxInspectRows; r++) {
    const row = fullDataset.rows[idxArr[r]]
    if (chartRows.length < 12) {
      chartRows.push(row)
    }
    for (let c = b.c1; c <= b.c2; c++) {
      const val = row[numericCols[c]]
      count++
      sum += val
      if (val < min) min = val
      if (val > max) max = val
    }
  }

  return {
    count,
    rowCount: b.r2 - b.r1 + 1,
    sum: Math.round(sum * 100) / 100,
    avg: count > 0 ? Math.round((sum / count) * 100) / 100 : 0,
    min: Number.isFinite(min) ? min : 0,
    max: Number.isFinite(max) ? max : 0,
    chartRows,
  }
})

function isCellSelected(rowPos: number, colIdx: number): boolean {
  const b = selectionBounds.value
  if (!b) {
    return false
  }
  return rowPos >= b.r1 && rowPos <= b.r2 && colIdx >= b.c1 && colIdx <= b.c2
}

function startSelect(rowPos: number, colIdx: number) {
  isDragging.value = true
  anchorCell.value = { rowPos, colIdx }
  focusCell.value = { rowPos, colIdx }
}

function moveSelect(rowPos: number, colIdx: number) {
  if (!isDragging.value) {
    return
  }
  focusCell.value = { rowPos, colIdx }
}

function onScroll(event: Event) {
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop
}

function sortBadge(key: SortKey): string {
  const idx = sortRules.value.findIndex((r) => r.key === key)
  if (idx === -1) {
    return '↕'
  }
  const arrow = sortRules.value[idx].dir === 'desc' ? '↓' : '↑'
  return sortRules.value.length > 1 ? `${idx + 1}${arrow}` : arrow
}

function toggleSort(key: SortKey, event?: MouseEvent) {
  const additive = multiSortMode.value || Boolean(event?.shiftKey)
  const existing = sortRules.value.findIndex((r) => r.key === key)

  if (!additive) {
    if (existing !== -1 && sortRules.value.length === 1) {
      sortRules.value = [{ key, dir: sortRules.value[0].dir === 'desc' ? 'asc' : 'desc' }]
    } else {
      sortRules.value = [{ key, dir: 'desc' }]
    }
    return
  }

  if (existing !== -1) {
    const next = sortRules.value.slice()
    if (next[existing].dir === 'desc') {
      next[existing] = { key, dir: 'asc' }
    } else {
      next.splice(existing, 1)
    }
    sortRules.value = next
  } else {
    sortRules.value = [...sortRules.value, { key, dir: 'desc' }]
  }
}

function showToast(msg: string) {
  copyToast.value = msg
  if (toastTimer) {
    clearTimeout(toastTimer)
  }
  toastTimer = setTimeout(() => {
    copyToast.value = ''
  }, 2000)
}

function copyValue(text: string, label?: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
  showToast(label || `已复制：${text}`)
}

function copySelectedRange() {
  const b = selectionBounds.value
  if (!b) {
    return
  }
  const idxArr = sortResult.value.indices
  const lines: string[] = []
  const maxRows = Math.min(b.r2, b.r1 + 200)
  for (let r = b.r1; r <= maxRows; r++) {
    const row = fullDataset.rows[idxArr[r]]
    const vals: string[] = []
    for (let c = b.c1; c <= b.c2; c++) {
      vals.push(String(row[numericCols[c]]))
    }
    lines.push(vals.join('\t'))
  }
  copyValue(lines.join('\n'), `已复制 ${b.r2 - b.r1 + 1} 行 × ${b.c2 - b.c1 + 1} 列（可直接粘贴进 Excel）`)
}

const maxChartRev = computed(() => {
  const list = rangeSummary.value?.chartRows || []
  return Math.max(1, ...list.map((r) => r.revenue))
})
</script>

<template>
  <div class="vp-raw dc-excel-wrap">
    <div class="dc-excel-toolbar">
      <div class="dc-excel-left">
        <div class="dc-scale-pills">
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': rowScale === 30000 }"
            @click="rowScale = 30000"
          >
            30,000 行
          </button>
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': rowScale === 100000 }"
            @click="rowScale = 100000"
          >
            100,000 行（10 万行）
          </button>
        </div>
        <span class="dc-badge dc-badge--ok">
          当前 {{ sortResult.indices.length.toLocaleString() }} 行 · 多列排序 {{ sortResult.sortMs }} ms
        </span>
        <span v-if="copyToast" class="dc-badge dc-badge--accent">{{ copyToast }}</span>
      </div>

      <div class="dc-excel-controls">
        <input
          v-model="keyword"
          type="text"
          class="dc-input-mini"
          placeholder="搜索单号 / 区域 / 素材..."
          aria-label="搜索"
        >
        <select v-model="selectedChannel" class="dc-select-mini" aria-label="渠道筛选">
          <option value="ALL">全部渠道</option>
          <option v-for="ch in channels" :key="ch" :value="ch">{{ ch }}</option>
        </select>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': multiSortMode }"
          title="开启后点击多列可叠加第 1 / 2 / 3 排序优先级"
          @click="multiSortMode = !multiSortMode"
        >
          {{ multiSortMode ? '多列排序：开' : '多列排序：关' }}
        </button>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': pinOrderCol }"
          @click="pinOrderCol = !pinOrderCol"
        >
          {{ pinOrderCol ? '📌 已冻结首列' : '📌 冻结首列' }}
        </button>
      </div>
    </div>

    <div class="dc-excel-viewport" :style="{ height: viewportHeight + 'px' }" @scroll="onScroll">
      <div class="dc-excel-canvas">
        <div class="dc-excel-header">
          <div class="dc-cell dc-cell--head" :class="{ 'dc-cell--pin': pinOrderCol }">单号 (点击复制)</div>
          <div class="dc-cell dc-cell--head">图片列 (点击放大)</div>
          <div class="dc-cell dc-cell--head">视频列 (点击播放)</div>
          <div class="dc-cell dc-cell--head">渠道 / 区域</div>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            @click="toggleSort('revenue', $event)"
          >
            营收 (USD) <span class="dc-sort-tag">{{ sortBadge('revenue') }}</span>
          </button>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            @click="toggleSort('orders', $event)"
          >
            订单数 <span class="dc-sort-tag">{{ sortBadge('orders') }}</span>
          </button>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            @click="toggleSort('conversion', $event)"
          >
            转化率 <span class="dc-sort-tag">{{ sortBadge('conversion') }}</span>
          </button>
        </div>

        <div class="dc-excel-body" :style="{ height: totalHeight + 'px' }">
          <div class="dc-excel-slice" :style="{ transform: `translateY(${visibleSlice.offsetY}px)` }">
            <div v-for="entry in visibleSlice.items" :key="entry.row.id" class="dc-excel-row">
              <div
                class="dc-cell dc-cell--mono dc-cell--copy"
                :class="{ 'dc-cell--pin': pinOrderCol }"
                title="点击一键复制单号"
                @click="copyValue(entry.row.orderNo)"
              >
                {{ entry.row.orderNo }}
              </div>

              <div class="dc-cell">
                <button
                  type="button"
                  class="dc-media-thumb"
                  :style="{ background: `linear-gradient(135deg, ${entry.row.thumbColorA}, ${entry.row.thumbColorB})` }"
                  title="点击放大预览图片"
                  @click="mediaPreview = { type: 'image', row: entry.row }"
                >
                  <span>IMG</span>
                </button>
                <span class="dc-media-label">{{ entry.row.creativeTitle }}</span>
              </div>

              <div class="dc-cell">
                <button
                  type="button"
                  class="dc-video-chip"
                  title="点击预览视频素材"
                  @click="mediaPreview = { type: 'video', row: entry.row }"
                >
                  ▶ {{ entry.row.videoDuration }}
                </button>
              </div>

              <div class="dc-cell">{{ entry.row.channel }} · {{ entry.row.region }}</div>

              <div
                class="dc-cell dc-cell--num dc-cell--strong dc-cell--selectable"
                :class="{ 'dc-cell--selected': isCellSelected(entry.rowPos, 0) }"
                @mousedown.prevent="startSelect(entry.rowPos, 0)"
                @mouseenter="moveSelect(entry.rowPos, 0)"
                @dblclick="copyValue(String(entry.row.revenue))"
              >
                ${{ entry.row.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>

              <div
                class="dc-cell dc-cell--num dc-cell--selectable"
                :class="{ 'dc-cell--selected': isCellSelected(entry.rowPos, 1) }"
                @mousedown.prevent="startSelect(entry.rowPos, 1)"
                @mouseenter="moveSelect(entry.rowPos, 1)"
                @dblclick="copyValue(String(entry.row.orders))"
              >
                {{ entry.row.orders }}
              </div>

              <div
                class="dc-cell dc-cell--num dc-cell--selectable"
                :class="{ 'dc-cell--selected': isCellSelected(entry.rowPos, 2) }"
                @mousedown.prevent="startSelect(entry.rowPos, 2)"
                @mouseenter="moveSelect(entry.rowPos, 2)"
                @dblclick="copyValue(entry.row.conversion + '%')"
              >
                {{ entry.row.conversion }}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="rangeSummary" class="dc-range-bar">
      <div class="dc-range-stats">
        <span class="dc-badge dc-badge--accent">鼠标拖拽数值列框选实时统计</span>
        <span>选中 <strong>{{ rangeSummary.count }}</strong> 格</span>
        <span>· 求和 <strong>{{ rangeSummary.sum.toLocaleString('en-US') }}</strong></span>
        <span>· 均值 <strong>{{ rangeSummary.avg.toLocaleString('en-US') }}</strong></span>
        <span>· 最小 <strong>{{ rangeSummary.min.toLocaleString('en-US') }}</strong></span>
        <span>· 最大 <strong>{{ rangeSummary.max.toLocaleString('en-US') }}</strong></span>
      </div>
      <div class="dc-range-actions">
        <button type="button" class="dc-btn" @click="copySelectedRange">复制选区 (进 Excel)</button>
        <button type="button" class="dc-btn dc-btn--primary" @click="showChart = !showChart">
          {{ showChart ? '收起选区图表' : '📊 选区一键制图' }}
        </button>
      </div>
    </div>

    <div v-if="showChart && rangeSummary" class="dc-chart-panel">
      <div class="dc-chart-head">
        <strong>选区前 {{ rangeSummary.chartRows.length }} 行营收对比图（由当前框选数据实时生成）</strong>
        <button type="button" class="dc-btn" @click="showChart = false">关闭</button>
      </div>
      <div class="dc-bars">
        <div v-for="r in rangeSummary.chartRows" :key="'bar-' + r.id" class="dc-bar-row">
          <span class="dc-bar-label">{{ r.orderNo }} ({{ r.channel }})</span>
          <div class="dc-bar-track">
            <div
              class="dc-bar-fill"
              :style="{ width: Math.max(4, Math.round((r.revenue / maxChartRev) * 100)) + '%' }"
            />
          </div>
          <span class="dc-bar-val">${{ r.revenue.toLocaleString('en-US') }}</span>
        </div>
      </div>
    </div>

    <div v-if="mediaPreview" class="dc-modal-mask" @click.self="mediaPreview = null">
      <div class="dc-modal-box">
        <div class="dc-modal-head">
          <strong>
            {{ mediaPreview.type === 'image' ? '🖼️ 图片素材灯箱预览' : '🎬 视频列在线预览' }} · {{ mediaPreview.row.orderNo }}
          </strong>
          <button type="button" class="dc-btn" @click="mediaPreview = null">关闭</button>
        </div>
        <div
          class="dc-modal-stage"
          :style="{ background: `linear-gradient(135deg, ${mediaPreview.row.thumbColorA}, ${mediaPreview.row.thumbColorB})` }"
        >
          <div class="dc-modal-badge">
            {{ mediaPreview.type === 'image' ? '高清图片原图预览' : `▶ 视频播放中 · 时长 ${mediaPreview.row.videoDuration}` }}
          </div>
          <div class="dc-modal-title">{{ mediaPreview.row.creativeTitle }}</div>
          <div class="dc-modal-meta">
            渠道：{{ mediaPreview.row.channel }} · 区域：{{ mediaPreview.row.region }} · 营收：${{ mediaPreview.row.revenue.toLocaleString('en-US') }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-excel-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-excel-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dc-excel-left,
.dc-excel-controls,
.dc-scale-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-input-mini,
.dc-select-mini {
  height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-input-mini {
  width: 175px;
}

.dc-excel-viewport {
  overflow: auto;
  border: 1px solid var(--dc-border-strong);
  border-radius: 10px;
  background: var(--dc-surface);
  position: relative;
  user-select: none;
}

.dc-excel-canvas {
  min-width: 940px;
}

.dc-excel-header,
.dc-excel-row {
  display: grid;
  grid-template-columns: 130px 190px 115px 145px 145px 105px 105px;
  align-items: center;
}

.dc-excel-header {
  position: sticky;
  top: 0;
  z-index: 4;
  height: 38px;
  background: var(--dc-surface-muted);
  border-bottom: 1px solid var(--dc-border-strong);
}

.dc-excel-body {
  position: relative;
}

.dc-excel-slice {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.dc-excel-row {
  height: 44px;
  border-bottom: 1px solid var(--dc-border);
  background: var(--dc-surface);
}

.dc-excel-row:hover {
  background: var(--dc-surface-muted);
}

.dc-cell {
  height: 100%;
  padding: 0 10px;
  font-size: 13px;
  color: var(--dc-text);
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dc-cell--head {
  font-size: 12px;
  font-weight: 700;
  color: var(--dc-text-muted);
  background: transparent;
  border: none;
}

.dc-cell--sort {
  cursor: pointer;
  justify-content: flex-end;
}

.dc-cell--sort:hover {
  color: var(--dc-accent);
}

.dc-sort-tag {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
}

.dc-cell--num {
  justify-content: flex-end;
  font-variant-numeric: tabular-nums;
}

.dc-cell--strong {
  font-weight: 600;
}

.dc-cell--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
  color: var(--dc-accent);
}

.dc-cell--copy {
  cursor: pointer;
}

.dc-cell--selectable {
  cursor: cell;
  border-left: 1px solid transparent;
}

.dc-cell--selected {
  background: var(--dc-accent-soft) !important;
  outline: 1px solid var(--dc-accent);
  outline-offset: -1px;
}

.dc-cell--pin {
  position: sticky;
  left: 0;
  z-index: 3;
  background: var(--dc-surface);
  border-right: 1px solid var(--dc-border);
  box-shadow: 2px 0 8px rgba(15, 23, 42, 0.08);
}

.dc-excel-header .dc-cell--pin {
  z-index: 5;
  background: var(--dc-surface-muted);
}

.dc-media-thumb {
  width: 34px;
  height: 26px;
  border-radius: 6px;
  border: none;
  color: #ffffff;
  font-size: 9px;
  font-weight: 800;
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dc-media-label {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12.5px;
}

.dc-video-chip {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface-elevated);
  color: var(--dc-text);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.dc-video-chip:hover {
  border-color: var(--dc-accent);
  color: var(--dc-accent);
}

.dc-range-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-range-stats,
.dc-range-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-chart-panel {
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-chart-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13.5px;
  color: var(--dc-text);
}

.dc-bars {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-bar-row {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr) 95px;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
}

.dc-bar-label {
  color: var(--dc-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dc-bar-track {
  height: 16px;
  border-radius: 999px;
  background: var(--dc-surface-elevated);
  overflow: hidden;
}

.dc-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--dc-accent), #f59e0b);
}

.dc-bar-val {
  text-align: right;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--dc-text);
}

.dc-modal-mask {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.dc-modal-box {
  width: 100%;
  max-width: 480px;
  border-radius: 14px;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border-strong);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--dc-text);
}

.dc-modal-stage {
  border-radius: 10px;
  padding: 36px 20px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dc-modal-badge {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.45);
}

.dc-modal-title {
  font-size: 20px;
  font-weight: 800;
}

.dc-modal-meta {
  font-size: 12.5px;
  opacity: 0.92;
}
</style>

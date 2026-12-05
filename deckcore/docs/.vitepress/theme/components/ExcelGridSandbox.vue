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
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import GridFilterDropdowns from './GridFilterDropdowns.vue'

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

const regionChannelMap: Record<string, string[]> = {
  ALL: channels,
  '华东': ['AppStore', 'WebPay', 'TapTap'],
  '华南': ['WebPay', 'TapTap', 'Direct'],
  '华北': ['AppStore', 'WebPay', 'Steam'],
  '北美': ['AppStore', 'GooglePlay', 'Steam'],
  '日韩': ['AppStore', 'GooglePlay', 'Direct'],
  '欧洲': ['GooglePlay', 'Steam', 'Direct'],
}

// 100,000-option true virtualized dropdown dataset (pinned favorites always surfaced first)
const hugeOptions = Array.from({ length: 100000 }, (_, i) => ({
  id: `OPT-${String(i + 1).padStart(6, '0')}`,
  label: `${channels[i % channels.length]} · ${regions[(i * 7) % regions.length]} · 投放账号 #${i + 1}`,
  lowerLabel: `${channels[i % channels.length]} · ${regions[(i * 7) % regions.length]} · 投放账号 #${i + 1} opt-${String(i + 1).padStart(6, '0')}`.toLowerCase(),
  channel: channels[i % channels.length],
  region: regions[(i * 7) % regions.length],
}))

const fullDataset = buildDataset(100000)
const rowScale = ref<30000 | 100000>(100000)
const selectedRegion = ref<string>('ALL')
const selectedChannel = ref<string>('ALL')
const selectedGroupPairs = ref<string[]>([])
const keyword = ref<string>('')
const multiSortMode = ref<boolean>(true)

// Virtual 100k selector state
const vSelectRowHeight = 34
const vSelectViewportHeight = 238
const vSelectOpen = ref<boolean>(false)
const vSelectQuery = ref<string>('')
const vSelectScrollTop = ref<number>(0)
const vSelectSelected = ref<string>('')
const pinnedOptIds = ref<string[]>(['OPT-000001', 'OPT-000002'])

const availableChannels = computed(() => regionChannelMap[selectedRegion.value] || channels)

function onRegionChange() {
  if (selectedChannel.value !== 'ALL' && !availableChannels.value.includes(selectedChannel.value)) {
    selectedChannel.value = 'ALL'
  }
}

watch(selectedRegion, onRegionChange)

const filteredHugeOptions = computed(() => {
  const q = vSelectQuery.value.trim().toLowerCase()
  const pinSet = new Set(pinnedOptIds.value)
  const pinned: typeof hugeOptions = []
  const normal: typeof hugeOptions = []
  for (let i = 0; i < hugeOptions.length; i++) {
    const item = hugeOptions[i]
    if (q && !item.lowerLabel.includes(q)) {
      continue
    }
    if (pinSet.has(item.id)) {
      pinned.push(item)
    } else {
      normal.push(item)
    }
  }
  return pinned.concat(normal)
})

const vSelectTotalHeight = computed(() => filteredHugeOptions.value.length * vSelectRowHeight)

const vSelectVisibleSlice = computed(() => {
  const list = filteredHugeOptions.value
  const start = Math.max(0, Math.floor(vSelectScrollTop.value / vSelectRowHeight) - 2)
  const count = Math.ceil(vSelectViewportHeight / vSelectRowHeight) + 6
  const end = Math.min(list.length, start + count)
  return {
    offsetY: start * vSelectRowHeight,
    items: list.slice(start, end),
  }
})

function onVSelectScroll(event: Event) {
  const target = event.target as HTMLElement
  vSelectScrollTop.value = target.scrollTop
}

function onVSelectQueryInput() {
  vSelectScrollTop.value = 0
}

function togglePinOpt(id: string) {
  const idx = pinnedOptIds.value.indexOf(id)
  if (idx === -1) pinnedOptIds.value.push(id)
  else pinnedOptIds.value.splice(idx, 1)
}

function pickHugeOption(opt: { id: string; label: string; channel: string; region: string }) {
  vSelectSelected.value = opt.label
  selectedRegion.value = opt.region
  selectedChannel.value = opt.channel
  selectedGroupPairs.value = []
  vSelectOpen.value = false
  showToast(`已联动筛选：${opt.region} → ${opt.channel}`)
}
const sortRules = ref<SortRule[]>([
  { key: 'revenue', dir: 'desc' },
  { key: 'orders', dir: 'desc' },
])
const pinOrderCol = ref<boolean>(true)
const frozenColCount = ref<number>(1)
const colWidths = [130, 190, 115, 145, 145, 105, 105] as const
const headerMenu = ref<{
  x: number
  y: number
  colIdx: number
  label: string
  sortKey: SortKey | null
} | null>(null)

function colPinStyle(colIdx: number): Record<string, string> | undefined {
  if (colIdx >= frozenColCount.value) {
    return undefined
  }
  let left = 0
  for (let i = 0; i < colIdx; i++) {
    left += colWidths[i]
  }
  return { left: `${left}px` }
}

function colPinClass(colIdx: number) {
  return {
    'dc-cell--pin': colIdx < frozenColCount.value,
    'dc-cell--pin-edge': colIdx === frozenColCount.value - 1 && frozenColCount.value > 0,
  }
}

function openHeaderMenu(colIdx: number, label: string, sortKey: SortKey | null, event: MouseEvent) {
  headerMenu.value = {
    x: Math.min(event.clientX, window.innerWidth - 230),
    y: Math.min(event.clientY, window.innerHeight - 200),
    colIdx,
    label,
    sortKey,
  }
}

function setFrozenCount(count: number) {
  const clamped = Math.max(0, Math.min(4, count))
  frozenColCount.value = clamped
  pinOrderCol.value = clamped > 0
  headerMenu.value = null
  showToast(clamped === 0 ? '已取消全部冻结列' : `已冻结左侧前 ${clamped} 列`)
}

function applyHeaderSort(key: SortKey, dir: 'asc' | 'desc') {
  sortRules.value = [{ key, dir }]
  headerMenu.value = null
  showToast(`已按 ${key === 'revenue' ? '营收' : key === 'orders' ? '订单数' : '转化率'} ${dir === 'asc' ? '升序' : '降序'}`)
}

function togglePinToolbar() {
  if (frozenColCount.value > 0) {
    setFrozenCount(0)
  } else {
    setFrozenCount(1)
  }
}

function closeHeaderMenu() {
  headerMenu.value = null
}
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
const chartType = ref<'bar' | 'line'>('bar')
const chartMetricOverride = ref<NumericColKey | null>(null)
/** Own the offline media clock and dialog lifecycle without coupling them to grid sorting. */
function useMediaPreview() {
  const mediaPreview = ref<{ type: 'image' | 'video'; row: GridRow } | null>(null)
  const mediaDialog = ref<HTMLElement | null>(null)
  const videoPlaying = ref(false)
  const videoTime = ref(0)
  let previousFocus: HTMLElement | null = null
  let timer: ReturnType<typeof setInterval> | null = null
  const videoDuration = computed(() => {
    const parts = (mediaPreview.value?.row.videoDuration || '00:00').split(':').map(Number)
    return parts[0] * 60 + parts[1]
  })
  const videoProgress = computed(() => videoDuration.value ? videoTime.value / videoDuration.value * 100 : 0)
  const videoClock = computed(() => {
    const seconds = Math.floor(videoTime.value)
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  })

  function stopClock() {
    if (timer !== null) clearInterval(timer)
    timer = null
  }

  function closeMedia() {
    videoPlaying.value = false
    stopClock()
    mediaPreview.value = null
  }

  function toggleVideo() {
    if (videoTime.value >= videoDuration.value) videoTime.value = 0
    videoPlaying.value = !videoPlaying.value
  }

  function seekVideo(event: Event) {
    videoTime.value = Number((event.target as HTMLInputElement).value)
    if (videoTime.value >= videoDuration.value) videoPlaying.value = false
  }

  function trapMediaFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return
    const controls = mediaDialog.value?.querySelectorAll<HTMLElement>('button, input')
    if (!controls?.length) return
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && (document.activeElement === first || document.activeElement === mediaDialog.value)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  watch(mediaPreview, (preview) => {
    stopClock()
    videoPlaying.value = false
    videoTime.value = 0
    if (preview) {
      previousFocus = document.activeElement as HTMLElement | null
      mediaDialog.value?.focus()
    } else {
      previousFocus?.focus()
    }
  }, { flush: 'post' })

  watch(videoPlaying, (playing) => {
    stopClock()
    if (!playing) return
    // Measure elapsed time instead of counting ticks so background-tab throttling does not slow playback.
    let previousTick = performance.now()
    timer = setInterval(() => {
      const now = performance.now()
      videoTime.value = Math.min(videoDuration.value, videoTime.value + (now - previousTick) / 1000)
      previousTick = now
      if (videoTime.value >= videoDuration.value) videoPlaying.value = false
    }, 100)
  }, { flush: 'sync' })

  onUnmounted(stopClock)
  return {
    mediaPreview, mediaDialog, videoPlaying, videoTime, videoProgress, videoClock,
    videoDuration, closeMedia, toggleVideo, seekVideo, trapMediaFocus,
  }
}

const {
  mediaPreview, mediaDialog, videoPlaying, videoTime, videoProgress, videoClock,
  videoDuration, closeMedia, toggleVideo, seekVideo, trapMediaFocus,
} = useMediaPreview()

function handleMouseUp() {
  isDragging.value = false
}

onMounted(() => {
  isMounted.value = true
  window.addEventListener('mouseup', handleMouseUp)
  window.addEventListener('click', closeHeaderMenu)
})

onUnmounted(() => {
  window.removeEventListener('mouseup', handleMouseUp)
  window.removeEventListener('click', closeHeaderMenu)
})

const sortResult = computed(() => {
  const start = isMounted.value && typeof performance !== 'undefined' ? performance.now() : 0
  const limit = rowScale.value
  const reg = selectedRegion.value
  const ch = selectedChannel.value
  const groupPairSet = selectedGroupPairs.value.length > 0 ? new Set(selectedGroupPairs.value) : null
  const kw = keyword.value.trim().toLowerCase()

  const indices: number[] = []
  for (let i = 0; i < limit; i++) {
    const row = fullDataset.rows[i]
    if (reg !== 'ALL' && row.region !== reg) {
      continue
    }
    if (ch !== 'ALL' && row.channel !== ch) {
      continue
    }
    if (groupPairSet !== null && !groupPairSet.has(`${row.region}::${row.channel}`)) {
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

const numericColLabels: Record<NumericColKey, string> = {
  revenue: '营收 (USD)',
  orders: '订单数',
  conversion: '转化率 (%)',
}

const selectedMetricKeys = computed<NumericColKey[]>(() => {
  const b = selectionBounds.value
  if (!b) return ['revenue']
  return numericCols.slice(b.c1, b.c2 + 1)
})

const activeChartMetric = computed<NumericColKey>(() => {
  const keys = selectedMetricKeys.value
  if (chartMetricOverride.value && keys.includes(chartMetricOverride.value)) {
    return chartMetricOverride.value
  }
  return keys[0]
})

const chartPoints = computed(() => {
  const rows = rangeSummary.value?.chartRows || []
  const key = activeChartMetric.value
  const vals = rows.map((r) => r[key])
  const maxVal = Math.max(1, ...vals)
  return rows.map((r, idx) => ({
    id: r.id,
    label: `${r.orderNo} (${r.channel})`,
    shortLabel: r.orderNo.slice(-4),
    value: r[key],
    pct: Math.max(4, Math.round((r[key] / maxVal) * 100)),
    x: rows.length > 1 ? 36 + (idx * 428) / (rows.length - 1) : 250,
    y: 165 - Math.round((r[key] / maxVal) * 135),
  }))
})

const linePolyline = computed(() => chartPoints.value.map((p) => `${p.x},${p.y}`).join(' '))

function formatMetricVal(val: number, key: NumericColKey): string {
  if (key === 'revenue') return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2 })
  if (key === 'conversion') return val + '%'
  return val.toLocaleString('en-US')
}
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
        <div class="dc-vselect-wrap">
          <button type="button" class="dc-btn" @click="vSelectOpen = !vSelectOpen">
            🔎 {{ vSelectSelected ? vSelectSelected.slice(0, 18) + '…' : '100,000 项虚拟下拉搜索 ▾' }}
          </button>
          <div v-if="vSelectOpen" class="dc-vselect-pop" @wheel.stop>
            <input
              v-model="vSelectQuery"
              type="text"
              class="dc-input-mini dc-input-full"
              placeholder="从 100,000 个账号中秒搜（支持置顶）..."
              @input="onVSelectQueryInput"
            >
            <div class="dc-vselect-meta">
              <span>真实虚拟滚动：共 <strong>{{ filteredHugeOptions.length.toLocaleString() }}</strong> 项</span>
              <button type="button" class="dc-link-close" @click="vSelectOpen = false">关闭</button>
            </div>
            <div
              class="dc-vselect-list"
              :style="{ height: vSelectViewportHeight + 'px' }"
              @scroll="onVSelectScroll"
            >
              <div class="dc-vselect-spacer" :style="{ height: vSelectTotalHeight + 'px' }">
                <div class="dc-vselect-slice" :style="{ transform: `translateY(${vSelectVisibleSlice.offsetY}px)` }">
                  <div v-for="opt in vSelectVisibleSlice.items" :key="opt.id" class="dc-vselect-item">
                    <button type="button" class="dc-vselect-pick" @click="pickHugeOption(opt)">
                      {{ opt.label }}
                    </button>
                    <button
                      type="button"
                      class="dc-pin-mini"
                      :class="{ 'dc-pin-mini--on': pinnedOptIds.includes(opt.id) }"
                      title="置顶常用项"
                      @click.stop="togglePinOpt(opt.id)"
                    >
                      📌
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <GridFilterDropdowns
          v-model:selected-region="selectedRegion"
          v-model:selected-channel="selectedChannel"
          v-model:selected-group-pairs="selectedGroupPairs"
          :regions="regions"
          :available-channels="availableChannels"
          :region-channel-map="regionChannelMap"
          @notify="showToast"
        />

        <input
          v-model="keyword"
          type="text"
          class="dc-input-mini"
          placeholder="搜索单号 / 素材..."
          aria-label="搜索"
        >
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
          :class="{ 'dc-btn--active': frozenColCount > 0 }"
          title="右键点击任意表头可自定义冻结前 1~4 列或取消冻结"
          @click="togglePinToolbar"
        >
          {{ frozenColCount > 0 ? `📌 已冻结前 ${frozenColCount} 列（右键表头可改）` : '📌 冻结列（右键表头）' }}
        </button>
      </div>
    </div>

    <div class="dc-excel-viewport" :style="{ height: viewportHeight + 'px' }" @scroll="onScroll">
      <div class="dc-excel-canvas">
        <div class="dc-excel-header">
          <div
            class="dc-cell dc-cell--head"
            :class="colPinClass(0)"
            :style="colPinStyle(0)"
            title="右键自定义冻结"
            @contextmenu.prevent="openHeaderMenu(0, '单号', null, $event)"
          >
            单号 (点击复制)
          </div>
          <div
            class="dc-cell dc-cell--head"
            :class="colPinClass(1)"
            :style="colPinStyle(1)"
            title="右键自定义冻结"
            @contextmenu.prevent="openHeaderMenu(1, '图片列', null, $event)"
          >
            图片列 (点击放大)
          </div>
          <div
            class="dc-cell dc-cell--head"
            :class="colPinClass(2)"
            :style="colPinStyle(2)"
            title="右键自定义冻结"
            @contextmenu.prevent="openHeaderMenu(2, '视频列', null, $event)"
          >
            视频列 (点击播放)
          </div>
          <div
            class="dc-cell dc-cell--head"
            :class="colPinClass(3)"
            :style="colPinStyle(3)"
            title="右键自定义冻结"
            @contextmenu.prevent="openHeaderMenu(3, '渠道 / 区域', null, $event)"
          >
            渠道 / 区域
          </div>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            title="左键排序，右键打开列菜单"
            @click="toggleSort('revenue', $event)"
            @contextmenu.prevent="openHeaderMenu(4, '营收 (USD)', 'revenue', $event)"
          >
            营收 (USD) <span class="dc-sort-tag">{{ sortBadge('revenue') }}</span>
          </button>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            title="左键排序，右键打开列菜单"
            @click="toggleSort('orders', $event)"
            @contextmenu.prevent="openHeaderMenu(5, '订单数', 'orders', $event)"
          >
            订单数 <span class="dc-sort-tag">{{ sortBadge('orders') }}</span>
          </button>
          <button
            type="button"
            class="dc-cell dc-cell--head dc-cell--sort dc-cell--num"
            title="左键排序，右键打开列菜单"
            @click="toggleSort('conversion', $event)"
            @contextmenu.prevent="openHeaderMenu(6, '转化率', 'conversion', $event)"
          >
            转化率 <span class="dc-sort-tag">{{ sortBadge('conversion') }}</span>
          </button>
        </div>

        <div class="dc-excel-body" :style="{ height: totalHeight + 'px' }">
          <div class="dc-excel-slice" :style="{ transform: `translateY(${visibleSlice.offsetY}px)` }">
            <div v-for="entry in visibleSlice.items" :key="entry.row.id" class="dc-excel-row">
              <div
                class="dc-cell dc-cell--mono dc-cell--copy"
                :class="colPinClass(0)"
                :style="colPinStyle(0)"
                title="点击一键复制单号"
                @click="copyValue(entry.row.orderNo)"
              >
                {{ entry.row.orderNo }}
              </div>

              <div class="dc-cell" :class="colPinClass(1)" :style="colPinStyle(1)">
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

              <div class="dc-cell" :class="colPinClass(2)" :style="colPinStyle(2)">
                <button
                  type="button"
                  class="dc-video-chip"
                  title="点击预览视频素材"
                  @click="mediaPreview = { type: 'video', row: entry.row }"
                >
                  ▶ {{ entry.row.videoDuration }}
                </button>
              </div>

              <div class="dc-cell" :class="colPinClass(3)" :style="colPinStyle(3)">
                {{ entry.row.channel }} · {{ entry.row.region }}
              </div>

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

    <!-- 表头右键自定义冻结菜单 -->
    <div
      v-if="headerMenu"
      class="dc-ctx-menu"
      :style="{ left: `${headerMenu.x}px`, top: `${headerMenu.y}px` }"
      @click.stop
    >
      <div class="dc-ctx-title">列操作：{{ headerMenu.label }}</div>
      <button
        v-if="headerMenu.colIdx <= 3"
        type="button"
        class="dc-ctx-item"
        @click="setFrozenCount(headerMenu.colIdx + 1)"
      >
        📌 冻结至当前列（前 {{ headerMenu.colIdx + 1 }} 列）
      </button>
      <button
        v-if="frozenColCount > 0"
        type="button"
        class="dc-ctx-item"
        @click="setFrozenCount(0)"
      >
        🔓 取消全部冻结
      </button>
      <button
        v-if="frozenColCount !== 1"
        type="button"
        class="dc-ctx-item"
        @click="setFrozenCount(1)"
      >
        ↩️ 恢复默认冻结（仅首列）
      </button>
      <template v-if="headerMenu.sortKey">
        <div class="dc-ctx-divider" />
        <button type="button" class="dc-ctx-item" @click="applyHeaderSort(headerMenu.sortKey, 'asc')">
          ⬆️ 按此列升序排序
        </button>
        <button type="button" class="dc-ctx-item" @click="applyHeaderSort(headerMenu.sortKey, 'desc')">
          ⬇️ 按此列降序排序
        </button>
      </template>
    </div>

    <div v-if="showChart && rangeSummary" class="dc-modal-mask" @click.self="showChart = false">
      <div class="dc-modal-box dc-chart-modal">
        <div class="dc-modal-head">
          <strong>📊 框选数据实时图表（共读取 {{ rangeSummary.chartRows.length }} 行 · {{ numericColLabels[activeChartMetric] }}）</strong>
          <button type="button" class="dc-btn" @click="showChart = false">关闭</button>
        </div>

        <div class="dc-chart-controls">
          <div class="dc-scale-pills">
            <button
              v-for="mKey in selectedMetricKeys"
              :key="mKey"
              type="button"
              class="dc-btn"
              :class="{ 'dc-btn--active': activeChartMetric === mKey }"
              @click="chartMetricOverride = mKey"
            >
              {{ numericColLabels[mKey] }}
            </button>
          </div>
          <div class="dc-scale-pills">
            <button
              type="button"
              class="dc-btn"
              :class="{ 'dc-btn--active': chartType === 'bar' }"
              @click="chartType = 'bar'"
            >柱状图</button>
            <button
              type="button"
              class="dc-btn"
              :class="{ 'dc-btn--active': chartType === 'line' }"
              @click="chartType = 'line'"
            >折线图</button>
          </div>
        </div>

        <div v-if="chartType === 'bar'" class="dc-bars">
          <div v-for="pt in chartPoints" :key="'bar-' + pt.id" class="dc-bar-row">
            <span class="dc-bar-label">{{ pt.label }}</span>
            <div class="dc-bar-track">
              <div class="dc-bar-fill" :style="{ width: pt.pct + '%' }" />
            </div>
            <span class="dc-bar-val">{{ formatMetricVal(pt.value, activeChartMetric) }}</span>
          </div>
        </div>

        <div v-else class="dc-line-wrap">
          <svg viewBox="0 0 500 195" class="dc-line-svg">
            <line
              x1="28"
              y1="165"
              x2="478"
              y2="165"
              stroke="currentColor"
              stroke-opacity="0.2"
            />
            <polyline
              :points="linePolyline"
              fill="none"
              stroke="#d97706"
              stroke-width="2.5"
            />
            <g v-for="pt in chartPoints" :key="'pt-' + pt.id">
              <circle
                :cx="pt.x"
                :cy="pt.y"
                r="4.5"
                fill="#d97706"
              />
              <text
                :x="pt.x"
                y="184"
                text-anchor="middle"
                font-size="10"
                fill="currentColor"
                opacity="0.7"
              >
                {{ pt.shortLabel }}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>

    <div v-if="mediaPreview" class="dc-modal-mask" @click.self="closeMedia">
      <div
        ref="mediaDialog"
        class="dc-modal-box dc-media-modal"
        role="dialog"
        aria-modal="true"
        aria-label="素材预览"
        tabindex="-1"
        @keydown.esc.stop="closeMedia"
        @keydown="trapMediaFocus"
      >
        <div class="dc-modal-head">
          <strong>
            {{ mediaPreview.type === 'image' ? '图片素材 · 海报预览' : '视频素材 · 离线模拟播放器' }}
          </strong>
          <button type="button" class="dc-btn" @click="closeMedia">关闭</button>
        </div>
        <figure
          class="dc-media-art"
          :class="{ 'dc-media-art--playing': videoPlaying }"
          :style="{ '--frame-shift': `${videoProgress * 0.18}px` }"
        >
          <svg
            viewBox="0 0 1200 628"
            width="1200"
            height="628"
            role="img"
            :aria-label="`${mediaPreview.row.creativeTitle}广告海报，转化率 ${mediaPreview.row.conversion}%`"
          >
            <rect width="1200" height="628" fill="#f6f0e4" />
            <path d="M680 0H1200V628H900L620 240Z" :fill="mediaPreview.row.thumbColorB" />
            <path d="M0 596H1200V628H0Z" fill="#172b28" />
            <text
              x="64"
              y="76"
              fill="#172b28"
              font-size="22"
              font-weight="700"
            >PLINTH / CREATIVE STUDIO</text>
            <path d="M64 103H268" stroke="#172b28" stroke-width="3" />
            <text
              x="64"
              y="166"
              fill="#425952"
              font-size="20"
              letter-spacing="5"
            >年度特别企划 / SEASON 12</text>
            <text
              x="60"
              y="256"
              fill="#172b28"
              font-size="76"
              font-weight="900"
            >让每一份热爱</text>
            <text
              x="60"
              y="348"
              fill="#172b28"
              font-size="76"
              font-weight="900"
            >都有回响。</text>
            <text
              x="64"
              y="404"
              fill="#425952"
              font-size="24"
            >{{ mediaPreview.row.creativeTitle }} · 限时活动现已开启</text>
            <rect
              x="64"
              y="450"
              width="252"
              height="70"
              rx="35"
              fill="#172b28"
            />
            <text
              x="100"
              y="494"
              fill="#ffffff"
              font-size="25"
              font-weight="700"
            >即刻探索  ↗</text>
            <text
              x="64"
              y="560"
              fill="#425952"
              font-size="18"
            >{{ mediaPreview.row.channel }} / {{ mediaPreview.row.region }} · 演示创意素材</text>
            <g class="dc-art-orbit">
              <circle
                cx="916"
                cy="315"
                r="198"
                fill="none"
                stroke="#ffffff"
                stroke-width="1"
                opacity="0.4"
              />
              <ellipse
                cx="916"
                cy="315"
                rx="248"
                ry="100"
                fill="none"
                stroke="#ffffff"
                stroke-width="2"
                transform="rotate(-32 916 315)"
              />
              <circle
                cx="1075"
                cy="166"
                r="18"
                fill="#e9ee98"
              />
              <circle
                cx="755"
                cy="470"
                r="10"
                fill="#ffffff"
              />
            </g>
            <g class="dc-art-sculpture">
              <path d="M790 290L914 219L1054 291L928 369Z" fill="#ffffff" />
              <path d="M790 290V400L928 482V369Z" fill="#d9e8db" />
              <path d="M928 369L1054 291V400L928 482Z" :fill="mediaPreview.row.thumbColorA" />
              <path d="M818 201L914 145L1024 202L927 262Z" fill="#eff2a9" />
              <path d="M818 201V250L927 315V262Z" fill="#c9d776" />
              <path d="M927 262L1024 202V251L927 315Z" fill="#9daf4d" />
              <path d="M851 154L916 116L990 155L924 195Z" fill="#ffffff" />
              <path d="M851 154V170L924 214V195Z" fill="#d9e8db" />
              <path d="M924 195L990 155V171L924 214Z" fill="#b6d2bf" />
            </g>
            <rect
              x="967"
              y="42"
              width="188"
              height="92"
              rx="14"
              fill="#172b28"
            />
            <text
              x="988"
              y="75"
              fill="#d9e8db"
              font-size="16"
            >样本转化率 / CVR</text>
            <text
              x="988"
              y="113"
              fill="#eff2a9"
              font-size="34"
              font-weight="800"
            >{{ mediaPreview.row.conversion }}%</text>
            <text
              x="1136"
              y="570"
              fill="#ffffff"
              font-size="16"
              text-anchor="end"
            >DECKCORE · CAMPAIGN 2026</text>
          </svg>
          <figcaption v-if="mediaPreview.type === 'video'" class="dc-video-caption">
            <span>创意短片 · 模拟画面</span>
            <strong>{{ videoTime < videoDuration / 2 ? '每一份热爱，即刻启程' : '让灵感发生，让热爱回响' }}</strong>
          </figcaption>
        </figure>
        <div v-if="mediaPreview.type === 'video'" class="dc-video-controls">
          <button
            type="button"
            class="dc-btn dc-btn--primary"
            :aria-label="videoPlaying ? '暂停视频' : '播放视频'"
            :aria-pressed="videoPlaying"
            @click="toggleVideo"
          >
            {{ videoPlaying ? 'Ⅱ 暂停' : videoTime >= videoDuration ? '↻ 重播' : '▶ 播放' }}
          </button>
          <input
            class="dc-video-seek"
            type="range"
            min="0"
            :max="videoDuration"
            step="0.1"
            :value="videoTime"
            aria-label="视频播放进度"
            :aria-valuetext="`${videoClock} / ${mediaPreview.row.videoDuration}`"
            @input="seekVideo"
          >
          <span class="dc-video-clock">{{ videoClock }} / {{ mediaPreview.row.videoDuration }}</span>
        </div>
        <div class="dc-media-details">
          <strong>{{ mediaPreview.row.creativeTitle }} · {{ mediaPreview.row.orderNo }}</strong>
          <span v-if="mediaPreview.type === 'image'">1200×628 PNG · 高清广告位规格 · 当前以 SVG 矢量呈现</span>
          <span v-else>本地动画与计时交互演示 · 无音轨 · 未加载真实视频文件</span>
          <span>渠道：{{ mediaPreview.row.channel }} · 区域：{{ mediaPreview.row.region }}</span>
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
  overscroll-behavior: contain;
  border: 1px solid var(--dc-border-strong);
  border-radius: 6px;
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
  border-right: 1px solid var(--dc-border);
}

.dc-cell:last-child {
  border-right: none;
}

.dc-cell--pin-edge {
  box-shadow: 4px 0 10px -2px rgba(15, 23, 42, 0.12);
}

.dc-ctx-menu {
  position: fixed;
  z-index: 90;
  min-width: 215px;
  padding: 5px;
  border-radius: 6px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  box-shadow: var(--dc-shadow-md);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dc-ctx-title {
  padding: 4px 8px 6px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--dc-text-muted);
  border-bottom: 1px solid var(--dc-border);
  margin-bottom: 2px;
}

.dc-ctx-item {
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--dc-text);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
}

.dc-ctx-item:hover {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
}

.dc-ctx-divider {
  height: 1px;
  background: var(--dc-border);
  margin: 3px 0;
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

.dc-media-modal {
  max-width: 860px;
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
}

.dc-media-art {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: 10px;
  background: #172b28;
}

.dc-media-art svg {
  display: block;
  width: 100%;
  height: auto;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

.dc-art-sculpture {
  transform: translateY(var(--frame-shift, 0px));
}

.dc-art-orbit {
  transform-origin: 916px 315px;
  animation: dc-orbit-turn 12s linear infinite;
  animation-play-state: paused;
}

.dc-media-art--playing .dc-art-orbit {
  animation-play-state: running;
}

.dc-video-caption {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  padding: 10px 16px;
  background: rgba(10, 29, 25, 0.92);
  color: #ffffff;
  font-size: clamp(10px, 1.8vw, 14px);
}

.dc-video-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.dc-video-seek {
  flex: 1;
  min-width: 80px;
  accent-color: var(--dc-accent);
  cursor: pointer;
}

.dc-video-clock {
  color: var(--dc-text);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dc-media-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--dc-text-muted);
  font-size: 12px;
  line-height: 1.6;
}

.dc-media-details strong {
  color: var(--dc-text);
}

@keyframes dc-orbit-turn {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dc-art-orbit {
    animation: none;
  }

  .dc-art-sculpture {
    transform: none;
  }
}

.dc-vselect-wrap {
  position: relative;
}

.dc-vselect-pop {
  position: absolute;
  top: 40px;
  left: 0;
  z-index: 30;
  width: 310px;
  padding: 10px;
  border-radius: 10px;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border-strong);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-input-full {
  width: 100%;
}

.dc-vselect-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
  color: var(--dc-text-muted);
}

.dc-link-close {
  border: none;
  background: transparent;
  color: var(--dc-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.dc-vselect-list {
  overflow-y: auto;
  overscroll-behavior: contain;
  position: relative;
}

.dc-vselect-spacer {
  position: relative;
  width: 100%;
}

.dc-vselect-slice {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.dc-vselect-item {
  height: 34px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.dc-vselect-pick {
  flex: 1;
  text-align: left;
  padding: 6px 8px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--dc-text);
  font-size: 12px;
  cursor: pointer;
}

.dc-vselect-pick:hover {
  background: var(--dc-surface-elevated);
}

.dc-pin-mini {
  border: none;
  background: transparent;
  opacity: 0.35;
  cursor: pointer;
  font-size: 12px;
}

.dc-pin-mini--on {
  opacity: 1;
}

.dc-chart-modal {
  max-width: 640px;
}

.dc-chart-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.dc-line-wrap {
  padding: 8px 4px;
  color: var(--dc-text);
}

.dc-line-svg {
  width: 100%;
  height: 210px;
  display: block;
}
</style>

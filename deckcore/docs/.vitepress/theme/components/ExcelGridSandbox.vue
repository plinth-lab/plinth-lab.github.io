<script setup lang="ts">
/**
 * ExcelGridSandbox
 * High-density 30,000-row virtualized grid using CSS Grid (zero .vp-doc table leakage),
 * pre-extracted Float64Array sort keys for ~15-25ms sorting, sticky pinned first column,
 * live keyword/channel filtering, summary footer, click-to-copy toast, and CSV export.
 */
import { computed, onMounted, ref } from 'vue'

interface GridRow {
  id: number
  orderNo: string
  channel: string
  region: string
  sku: string
  revenue: number
  orders: number
  conversion: number
  status: '正常' | '波动' | '头部'
}

type SortKey = 'revenue' | 'orders' | 'conversion'

const channels = ['AppStore', 'GooglePlay', 'WebPay', 'Steam', 'TapTap', 'Direct']
const regions = ['华东', '华南', '华北', '北美', '日韩', '欧洲']
const skus = ['月卡 Pro', '年度企业版', '钻石礼包 648', '季度席位包', 'AI 扩容包']
const rowHeight = 36
const viewportHeight = 360

function buildDataset(total: number) {
  const rows: GridRow[] = new Array(total)
  const revArr = new Float64Array(total)
  const ordArr = new Int32Array(total)
  const convArr = new Float64Array(total)

  for (let i = 0; i < total; i++) {
    const channel = channels[i % channels.length]
    const region = regions[(i * 7) % regions.length]
    const sku = skus[(i * 5) % skus.length]
    const base = ((i * 9301 + 49297) % 233280) / 233280
    const revenue = Math.round((800 + base * 98000) * 100) / 100
    const orders = 10 + ((i * 31) % 640)
    const conversion = Math.round((1.2 + base * 11.4) * 100) / 100
    const status: GridRow['status'] = revenue > 85000 ? '头部' : conversion < 2.2 ? '波动' : '正常'

    rows[i] = {
      id: i,
      orderNo: `DC-${100000 + i}`,
      channel,
      region,
      sku,
      revenue,
      orders,
      conversion,
      status,
    }
    revArr[i] = revenue
    ordArr[i] = orders
    convArr[i] = conversion
  }

  return { rows, revArr, ordArr, convArr }
}

const dataset = buildDataset(30000)
const selectedChannel = ref<string>('ALL')
const keyword = ref<string>('')
const primarySort = ref<SortKey>('revenue')
const sortDir = ref<'desc' | 'asc'>('desc')
const pinOrderCol = ref<boolean>(true)
const scrollTop = ref<number>(0)
const isMounted = ref<boolean>(false)
const copyToast = ref<string>('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  isMounted.value = true
})

const sortResult = computed(() => {
  const start = isMounted.value && typeof performance !== 'undefined' ? performance.now() : 0
  const ch = selectedChannel.value
  const kw = keyword.value.trim().toLowerCase()

  const indices: number[] = []
  let totalRevenue = 0
  let totalOrders = 0
  let totalConv = 0

  for (let i = 0; i < dataset.rows.length; i++) {
    const row = dataset.rows[i]
    if (ch !== 'ALL' && row.channel !== ch) {
      continue
    }
    if (kw !== '' && !row.orderNo.toLowerCase().includes(kw)
      && !row.region.toLowerCase().includes(kw)
      && !row.sku.toLowerCase().includes(kw)
    ) {
      continue
    }
    indices.push(i)
    totalRevenue += row.revenue
    totalOrders += row.orders
    totalConv += row.conversion
  }

  // Sort compact numeric indices against typed arrays for near-native speed.
  const idxArr = Int32Array.from(indices)
  const keyArr = primarySort.value === 'revenue'
    ? dataset.revArr
    : primarySort.value === 'orders'
      ? dataset.ordArr
      : dataset.convArr
  const dir = sortDir.value === 'desc' ? -1 : 1

  idxArr.sort((a, b) => {
    const diff = (keyArr[a] - keyArr[b]) * dir
    return diff !== 0 ? diff : dataset.ordArr[b] - dataset.ordArr[a]
  })

  const sortMs = isMounted.value && typeof performance !== 'undefined'
    ? Math.round((performance.now() - start) * 10) / 10
    : 0

  return {
    indices: idxArr,
    sortMs,
    totalRevenue: Math.round(totalRevenue),
    totalOrders,
    avgConversion: idxArr.length > 0 ? (totalConv / idxArr.length).toFixed(2) : '0.00',
  }
})

const totalHeight = computed(() => sortResult.value.indices.length * rowHeight)

const visibleSlice = computed(() => {
  const idxArr = sortResult.value.indices
  const startIndex = Math.max(0, Math.floor(scrollTop.value / rowHeight) - 3)
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + 8
  const endIndex = Math.min(idxArr.length, startIndex + visibleCount)
  const items: GridRow[] = []
  for (let i = startIndex; i < endIndex; i++) {
    items.push(dataset.rows[idxArr[i]])
  }
  return {
    offsetY: startIndex * rowHeight,
    items,
  }
})

function onScroll(event: Event) {
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop
}

function toggleSort(key: SortKey) {
  if (primarySort.value === key) {
    sortDir.value = sortDir.value === 'desc' ? 'asc' : 'desc'
  } else {
    primarySort.value = key
    sortDir.value = 'desc'
  }
}

function copyCell(value: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(value).catch(() => {})
  }
  copyToast.value = `已复制：${value}`
  if (toastTimer) {
    clearTimeout(toastTimer)
  }
  toastTimer = setTimeout(() => {
    copyToast.value = ''
  }, 1800)
}

function exportCsvSample() {
  const idxArr = sortResult.value.indices
  const limit = Math.min(idxArr.length, 500)
  const lines = ['单号,渠道,区域,商品档位,营收(USD),订单数,转化率(%),状态']
  for (let i = 0; i < limit; i++) {
    const r = dataset.rows[idxArr[i]]
    lines.push(`${r.orderNo},${r.channel},${r.region},${r.sku},${r.revenue},${r.orders},${r.conversion},${r.status}`)
  }
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `deckcore-grid-top${limit}.csv`
  link.click()
  URL.revokeObjectURL(url)
  copyCell(`已导出前 ${limit} 行 CSV`)
}
</script>

<template>
  <div class="vp-raw dc-excel-wrap">
    <div class="dc-excel-toolbar">
      <div class="dc-excel-left">
        <span class="dc-badge dc-badge--accent">
          {{ sortResult.indices.length.toLocaleString() }} 行实时虚拟渲染
        </span>
        <span class="dc-badge dc-badge--ok">
          TypedArray 双列排序 {{ sortResult.sortMs }} ms
        </span>
        <span v-if="copyToast" class="dc-badge dc-badge--accent">
          {{ copyToast }}
        </span>
      </div>

      <div class="dc-excel-controls">
        <input
          v-model="keyword"
          type="text"
          class="dc-input-mini"
          placeholder="搜索单号 / 区域 / 商品..."
          aria-label="搜索单号或区域"
        >
        <select v-model="selectedChannel" class="dc-select-mini" aria-label="按渠道筛选">
          <option value="ALL">全部渠道 (30,000)</option>
          <option v-for="ch in channels" :key="ch" :value="ch">仅看 {{ ch }}</option>
        </select>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': pinOrderCol }"
          @click="pinOrderCol = !pinOrderCol"
        >
          {{ pinOrderCol ? '📌 已冻结首列' : '📌 冻结首列' }}
        </button>
        <button type="button" class="dc-btn dc-btn--primary" @click="exportCsvSample">
          导出 CSV
        </button>
      </div>
    </div>

    <div class="dc-excel-viewport" :style="{ height: viewportHeight + 'px' }" @scroll="onScroll">
      <div class="dc-excel-canvas">
        <div class="dc-excel-header">
          <div class="dc-cell dc-cell--head" :class="{ 'dc-cell--pin': pinOrderCol }">单号 (点击复制)</div>
          <div class="dc-cell dc-cell--head">渠道</div>
          <div class="dc-cell dc-cell--head">区域</div>
          <div class="dc-cell dc-cell--head">商品档位</div>
          <button type="button" class="dc-cell dc-cell--head dc-cell--sort dc-cell--num" @click="toggleSort('revenue')">
            营收 (USD) {{ primarySort === 'revenue' ? (sortDir === 'desc' ? '↓' : '↑') : '↕' }}
          </button>
          <button type="button" class="dc-cell dc-cell--head dc-cell--sort dc-cell--num" @click="toggleSort('orders')">
            订单数 {{ primarySort === 'orders' ? (sortDir === 'desc' ? '↓' : '↑') : '↕' }}
          </button>
          <button type="button" class="dc-cell dc-cell--head dc-cell--sort dc-cell--num" @click="toggleSort('conversion')">
            转化率 {{ primarySort === 'conversion' ? (sortDir === 'desc' ? '↓' : '↑') : '↕' }}
          </button>
          <div class="dc-cell dc-cell--head">状态</div>
        </div>

        <div class="dc-excel-body" :style="{ height: totalHeight + 'px' }">
          <div class="dc-excel-slice" :style="{ transform: `translateY(${visibleSlice.offsetY}px)` }">
            <div
              v-for="row in visibleSlice.items"
              :key="row.id"
              class="dc-excel-row"
            >
              <div
                class="dc-cell dc-cell--mono dc-cell--copy"
                :class="{ 'dc-cell--pin': pinOrderCol }"
                title="点击复制单号"
                @click="copyCell(row.orderNo)"
              >
                {{ row.orderNo }}
              </div>
              <div class="dc-cell">{{ row.channel }}</div>
              <div class="dc-cell">{{ row.region }}</div>
              <div class="dc-cell">{{ row.sku }}</div>
              <div class="dc-cell dc-cell--num dc-cell--strong">
                ${{ row.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
              <div class="dc-cell dc-cell--num">{{ row.orders }}</div>
              <div class="dc-cell dc-cell--num">{{ row.conversion }}%</div>
              <div class="dc-cell">
                <span
                  class="dc-pill"
                  :class="row.status === '头部' ? 'dc-pill--amber' : row.status === '波动' ? 'dc-pill--rose' : 'dc-pill--ok'"
                >
                  {{ row.status }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="dc-excel-footer">
      <span>当前筛选汇总：</span>
      <strong>总营收 ${{ sortResult.totalRevenue.toLocaleString('en-US') }}</strong>
      <span>·</span>
      <strong>总订单 {{ sortResult.totalOrders.toLocaleString('en-US') }} 笔</strong>
      <span>·</span>
      <strong>平均转化率 {{ sortResult.avgConversion }}%</strong>
      <span class="dc-footer-tip">提示：点击任意单号体验一键复制，横向滚动体验表头首列冻结</span>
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
.dc-excel-controls {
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
  width: 190px;
}

.dc-excel-viewport {
  overflow: auto;
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  background: var(--dc-surface);
  position: relative;
}

.dc-excel-canvas {
  min-width: 860px;
}

.dc-excel-header,
.dc-excel-row {
  display: grid;
  grid-template-columns: 140px 110px 80px 130px 135px 95px 95px 75px;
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
  height: 36px;
  border-bottom: 1px solid var(--dc-border);
  background: var(--dc-surface);
}

.dc-excel-row:hover {
  background: var(--dc-surface-elevated);
}

.dc-cell {
  padding: 0 12px;
  font-size: 13px;
  color: var(--dc-text);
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
  text-align: left;
  height: 100%;
  display: flex;
  align-items: center;
}

.dc-cell--sort {
  cursor: pointer;
  justify-content: flex-end;
}

.dc-cell--sort:hover {
  color: var(--dc-accent);
}

.dc-cell--num {
  text-align: right;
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

.dc-excel-row:hover .dc-cell--pin {
  background: var(--dc-surface-elevated);
}

.dc-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}

.dc-pill--amber {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
}

.dc-pill--ok {
  background: var(--dc-emerald-soft);
  color: var(--dc-emerald);
}

.dc-pill--rose {
  background: var(--dc-rose-soft);
  color: var(--dc-rose);
}

.dc-excel-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-footer-tip {
  margin-left: auto;
  font-size: 12px;
  color: var(--dc-text-muted);
}
</style>

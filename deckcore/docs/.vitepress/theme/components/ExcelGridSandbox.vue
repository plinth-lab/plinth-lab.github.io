<script setup lang="ts">
/**
 * ExcelGridSandbox
 * Zero-backend interactive benchmark of DeckCore's high-density virtualized grid:
 * generates 30,000 realistic rows, measures real client-side multi-column sort time,
 * supports sticky left-column pinning and instant channel filtering.
 */
import { computed, onMounted, ref } from 'vue'

interface GridRow {
  id: number
  orderNo: string
  channel: string
  region: string
  revenue: number
  orders: number
  conversion: number
}

type SortKey = 'revenue' | 'orders' | 'conversion'

const channels = ['AppStore', 'GooglePlay', 'WebPay', 'Steam', 'TapTap', 'Direct']
const regions = ['华东', '华南', '华北', '北美', '日韩', '欧洲']
const rowHeight = 34
const viewportHeight = 272

function buildDataset(total: number): GridRow[] {
  const list: GridRow[] = new Array(total)
  for (let i = 0; i < total; i++) {
    const channel = channels[i % channels.length]
    const region = regions[(i * 7) % regions.length]
    const base = ((i * 9301 + 49297) % 233280) / 233280
    const revenue = Math.round((800 + base * 98000) * 100) / 100
    const orders = 10 + ((i * 31) % 640)
    const conversion = Math.round((1.2 + base * 11.4) * 100) / 100
    list[i] = {
      id: i + 1,
      orderNo: `DC-${String(100000 + i)}`,
      channel,
      region,
      revenue,
      orders,
      conversion,
    }
  }
  return list
}

const rawRows = ref<GridRow[]>(buildDataset(30000))
const selectedChannel = ref<string>('ALL')
const primarySort = ref<SortKey>('revenue')
const sortDir = ref<'desc' | 'asc'>('desc')
const pinOrderCol = ref<boolean>(true)
const scrollTop = ref<number>(0)
const isMounted = ref<boolean>(false)

onMounted(() => {
  isMounted.value = true
})

const sortResult = computed(() => {
  const start = isMounted.value && typeof performance !== 'undefined' ? performance.now() : 0
  const filtered = selectedChannel.value === 'ALL'
    ? rawRows.value.slice()
    : rawRows.value.filter((row) => row.channel === selectedChannel.value)

  const key = primarySort.value
  const dir = sortDir.value === 'desc' ? -1 : 1
  filtered.sort((a, b) => {
    const diff = (a[key] - b[key]) * dir
    if (diff !== 0) {
      return diff
    }
    return b.orders - a.orders
  })

  const sortMs = isMounted.value && typeof performance !== 'undefined'
    ? Math.round((performance.now() - start) * 10) / 10
    : 0

  return {
    rows: filtered,
    sortMs,
  }
})

const processedRows = computed(() => sortResult.value.rows)
const lastSortMs = computed(() => sortResult.value.sortMs)

const totalHeight = computed(() => processedRows.value.length * rowHeight)

const visibleSlice = computed(() => {
  const startIndex = Math.max(0, Math.floor(scrollTop.value / rowHeight) - 3)
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + 8
  const endIndex = Math.min(processedRows.value.length, startIndex + visibleCount)
  return {
    offsetY: startIndex * rowHeight,
    items: processedRows.value.slice(startIndex, endIndex),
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
</script>

<template>
  <div class="dc-card dc-grid-sandbox">
    <div class="dc-grid-toolbar">
      <div class="dc-grid-stats">
        <span class="dc-badge dc-badge--accent">
          当前 {{ processedRows.length.toLocaleString() }} 行
        </span>
        <span class="dc-badge dc-badge--ok">
          本次双列排序耗时 {{ lastSortMs }} ms
        </span>
      </div>

      <div class="dc-grid-controls">
        <select v-model="selectedChannel" class="dc-select" aria-label="按渠道筛选">
          <option value="ALL">全部渠道（30,000 行）</option>
          <option v-for="ch in channels" :key="ch" :value="ch">仅看 {{ ch }}</option>
        </select>

        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': pinOrderCol }"
          @click="pinOrderCol = !pinOrderCol"
        >
          {{ pinOrderCol ? '已冻结首列' : '冻结首列' }}
        </button>

        <button type="button" class="dc-btn" @click="toggleSort('revenue')">
          营收 {{ primarySort === 'revenue' ? (sortDir === 'desc' ? '↓' : '↑') : '' }}
        </button>
        <button type="button" class="dc-btn" @click="toggleSort('orders')">
          订单数 {{ primarySort === 'orders' ? (sortDir === 'desc' ? '↓' : '↑') : '' }}
        </button>
        <button type="button" class="dc-btn" @click="toggleSort('conversion')">
          转化率 {{ primarySort === 'conversion' ? (sortDir === 'desc' ? '↓' : '↑') : '' }}
        </button>
      </div>
    </div>

    <div
      class="dc-grid-viewport"
      :style="{ height: viewportHeight + 'px' }"
      @scroll="onScroll"
    >
      <div class="dc-grid-spacer" :style="{ height: totalHeight + 'px' }">
        <table class="dc-vtable">
          <thead>
            <tr>
              <th :class="{ 'dc-col-pin': pinOrderCol }">单号</th>
              <th>渠道</th>
              <th>区域</th>
              <th class="dc-num">营收 (USD)</th>
              <th class="dc-num">订单数</th>
              <th class="dc-num">转化率</th>
            </tr>
          </thead>
          <tbody :style="{ transform: `translateY(${visibleSlice.offsetY}px)` }">
            <tr v-for="row in visibleSlice.items" :key="row.id">
              <td :class="{ 'dc-col-pin': pinOrderCol }"><code>{{ row.orderNo }}</code></td>
              <td>{{ row.channel }}</td>
              <td>{{ row.region }}</td>
              <td class="dc-num">${{ row.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</td>
              <td class="dc-num">{{ row.orders }}</td>
              <td class="dc-num">{{ row.conversion }}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-grid-sandbox {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dc-grid-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dc-grid-stats,
.dc-grid-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-select {
  height: 33px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-grid-viewport {
  overflow: auto;
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  background: var(--dc-surface);
  position: relative;
}

.dc-grid-spacer {
  position: relative;
  min-width: 640px;
}

.dc-vtable {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
  font-size: 13px;
  table-layout: fixed;
}

.dc-vtable thead {
  position: sticky;
  top: 0;
  z-index: 3;
}

.dc-vtable th {
  height: 36px;
  padding: 0 12px;
  text-align: left;
  background: var(--dc-surface-muted);
  border-bottom: 1px solid var(--dc-border);
  color: var(--dc-text-muted);
  font-weight: 700;
  font-size: 12px;
}

.dc-vtable td {
  height: 34px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dc-border);
  color: var(--dc-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dc-num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dc-col-pin {
  position: sticky;
  left: 0;
  z-index: 2;
  background: var(--dc-surface);
  box-shadow: 2px 0 6px rgba(15, 23, 42, 0.06);
}

.dc-vtable thead .dc-col-pin {
  z-index: 4;
  background: var(--dc-surface-muted);
}
</style>

<script setup lang="ts">
/**
 * GridFilterDropdowns
 * Replaces browser-native <select> controls in ExcelGridSandbox with custom
 * DeckCore-styled popovers and adds a 3-level grouped multi-select tree
 * (Region Group -> Region -> Channel) with tri-state checkboxes and search.
 */
import { computed, onMounted, onUnmounted, ref } from 'vue'

export interface RegionGroupNode {
  id: string
  label: string
  regions: Array<{
    region: string
    channels: string[]
  }>
}

const props = defineProps<{
  regions: string[]
  availableChannels: string[]
  regionChannelMap: Record<string, string[]>
  selectedRegion: string
  selectedChannel: string
  selectedGroupPairs: string[]
}>()

const emit = defineEmits<{
  'update:selectedRegion': [value: string]
  'update:selectedChannel': [value: string]
  'update:selectedGroupPairs': [value: string[]]
  notify: [message: string]
}>()

const rootRef = ref<HTMLElement | null>(null)
const activePanel = ref<'region' | 'channel' | 'tree' | null>(null)
const treeQuery = ref<string>('')
const expandedGroups = ref<string[]>(['domestic', 'overseas'])
const expandedRegions = ref<string[]>(['华东', '北美'])

const groupTree = computed<RegionGroupNode[]>(() => [
  {
    id: 'domestic',
    label: '国内大区',
    regions: ['华东', '华南', '华北'].map((r) => ({
      region: r,
      channels: props.regionChannelMap[r] || [],
    })),
  },
  {
    id: 'overseas',
    label: '海外大区',
    regions: ['北美', '日韩', '欧洲'].map((r) => ({
      region: r,
      channels: props.regionChannelMap[r] || [],
    })),
  },
])

const allLeafKeys = computed<string[]>(() => {
  const keys: string[] = []
  for (const g of groupTree.value) {
    for (const r of g.regions) {
      for (const ch of r.channels) {
        keys.push(`${r.region}::${ch}`)
      }
    }
  }
  return keys
})

const selectedSet = computed(() => new Set(props.selectedGroupPairs))

const filteredTree = computed<RegionGroupNode[]>(() => {
  const q = treeQuery.value.trim().toLowerCase()
  if (!q) {
    return groupTree.value
  }
  const result: RegionGroupNode[] = []
  for (const g of groupTree.value) {
    const groupHit = g.label.toLowerCase().includes(q)
    const matchedRegions: RegionGroupNode['regions'] = []
    for (const r of g.regions) {
      const regionHit = r.region.toLowerCase().includes(q)
      const matchedChannels = groupHit || regionHit
        ? r.channels
        : r.channels.filter((ch) => ch.toLowerCase().includes(q))
      if (matchedChannels.length > 0) {
        matchedRegions.push({ region: r.region, channels: matchedChannels })
      }
    }
    if (matchedRegions.length > 0) {
      result.push({ id: g.id, label: g.label, regions: matchedRegions })
    }
  }
  return result
})

const treeButtonSummary = computed(() => {
  const list = props.selectedGroupPairs
  if (list.length === 0) {
    return '多级分组多选（大类 / 大区 / 渠道）'
  }
  if (list.length === allLeafKeys.value.length) {
    return `多级分组：全选 (${list.length})`
  }
  const first = list[0].replace('::', '·')
  if (list.length === 1) {
    return `多级分组：${first}`
  }
  return `多级分组：${first} 等 ${list.length} 项`
})

function togglePanel(panel: 'region' | 'channel' | 'tree') {
  activePanel.value = activePanel.value === panel ? null : panel
}

function selectRegion(value: string) {
  emit('update:selectedRegion', value)
  activePanel.value = null
}

function selectChannel(value: string) {
  emit('update:selectedChannel', value)
  activePanel.value = null
}

function groupLeafKeys(group: RegionGroupNode): string[] {
  const keys: string[] = []
  for (const r of group.regions) {
    for (const ch of r.channels) {
      keys.push(`${r.region}::${ch}`)
    }
  }
  return keys
}

function regionLeafKeys(region: string, channels: string[]): string[] {
  return channels.map((ch) => `${region}::${ch}`)
}

function checkState(keys: string[]): 'all' | 'partial' | 'none' {
  if (keys.length === 0) {
    return 'none'
  }
  let count = 0
  for (const k of keys) {
    if (selectedSet.value.has(k)) {
      count++
    }
  }
  if (count === 0) {
    return 'none'
  }
  if (count === keys.length) {
    return 'all'
  }
  return 'partial'
}

function toggleKeys(keys: string[]) {
  const next = new Set(props.selectedGroupPairs)
  const allSelected = keys.every((k) => next.has(k))
  if (allSelected) {
    for (const k of keys) {
      next.delete(k)
    }
  } else {
    for (const k of keys) {
      next.add(k)
    }
  }
  emit('update:selectedGroupPairs', Array.from(next))
}

function toggleGroupExpand(id: string) {
  const idx = expandedGroups.value.indexOf(id)
  if (idx === -1) {
    expandedGroups.value.push(id)
  } else {
    expandedGroups.value.splice(idx, 1)
  }
}

function toggleRegionExpand(region: string) {
  const idx = expandedRegions.value.indexOf(region)
  if (idx === -1) {
    expandedRegions.value.push(region)
  } else {
    expandedRegions.value.splice(idx, 1)
  }
}

function isGroupExpanded(id: string): boolean {
  return treeQuery.value.trim() !== '' || expandedGroups.value.includes(id)
}

function isRegionExpanded(region: string): boolean {
  return treeQuery.value.trim() !== '' || expandedRegions.value.includes(region)
}

function selectAllTree() {
  emit('update:selectedGroupPairs', [...allLeafKeys.value])
  emit('notify', `已全选 ${allLeafKeys.value.length} 个大区渠道组合`)
}

function selectOverseasOnly() {
  const overseas = groupTree.value.find((g) => g.id === 'overseas')
  const keys = overseas ? groupLeafKeys(overseas) : []
  emit('update:selectedGroupPairs', keys)
  emit('notify', `已筛选海外大区全部 ${keys.length} 个渠道组合`)
}

function clearTreeSelection() {
  emit('update:selectedGroupPairs', [])
}

function handleDocumentPointerDown(event: MouseEvent) {
  if (!activePanel.value || !rootRef.value) {
    return
  }
  if (!rootRef.value.contains(event.target as Node)) {
    activePanel.value = null
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && activePanel.value) {
    activePanel.value = null
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleDocumentPointerDown)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleDocumentPointerDown)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="rootRef" class="dc-filter-group">
    <!-- ① 一级大区自绘下拉 -->
    <div class="dc-pop-wrap">
      <button
        type="button"
        class="dc-btn dc-pop-trigger"
        :class="{ 'dc-btn--active': selectedRegion !== 'ALL' || activePanel === 'region' }"
        :aria-expanded="activePanel === 'region'"
        @click="togglePanel('region')"
      >
        <span>① {{ selectedRegion === 'ALL' ? '全部大区' : selectedRegion }}</span>
        <span class="dc-caret">▾</span>
      </button>

      <div v-if="activePanel === 'region'" class="dc-pop-menu dc-pop-menu--compact" @wheel.stop>
        <div class="dc-pop-head">
          <span>一级大区筛选</span>
          <button
            v-if="selectedRegion !== 'ALL'"
            type="button"
            class="dc-pop-clear"
            @click="selectRegion('ALL')"
          >
            重置
          </button>
        </div>
        <div class="dc-pop-list">
          <button
            type="button"
            class="dc-pop-option"
            :class="{ 'dc-pop-option--on': selectedRegion === 'ALL' }"
            @click="selectRegion('ALL')"
          >
            <span class="dc-pop-check">{{ selectedRegion === 'ALL' ? '✓' : '' }}</span>
            <span class="dc-pop-label">全部大区</span>
            <span class="dc-pop-count">{{ regions.length }} 区</span>
          </button>
          <button
            v-for="reg in regions"
            :key="reg"
            type="button"
            class="dc-pop-option"
            :class="{ 'dc-pop-option--on': selectedRegion === reg }"
            @click="selectRegion(reg)"
          >
            <span class="dc-pop-check">{{ selectedRegion === reg ? '✓' : '' }}</span>
            <span class="dc-pop-label">{{ reg }}</span>
            <span class="dc-pop-count">{{ (regionChannelMap[reg] || []).length }} 渠道</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ② 二级渠道自绘下拉（随大区联动） -->
    <div class="dc-pop-wrap">
      <button
        type="button"
        class="dc-btn dc-pop-trigger"
        :class="{ 'dc-btn--active': selectedChannel !== 'ALL' || activePanel === 'channel' }"
        :aria-expanded="activePanel === 'channel'"
        @click="togglePanel('channel')"
      >
        <span>
          ② {{ selectedChannel === 'ALL' ? `全部渠道 (${availableChannels.length})` : selectedChannel }}
        </span>
        <span class="dc-caret">▾</span>
      </button>

      <div v-if="activePanel === 'channel'" class="dc-pop-menu dc-pop-menu--compact" @wheel.stop>
        <div class="dc-pop-head">
          <span>二级渠道联动</span>
          <button
            v-if="selectedChannel !== 'ALL'"
            type="button"
            class="dc-pop-clear"
            @click="selectChannel('ALL')"
          >
            重置
          </button>
        </div>
        <div class="dc-pop-list">
          <button
            type="button"
            class="dc-pop-option"
            :class="{ 'dc-pop-option--on': selectedChannel === 'ALL' }"
            @click="selectChannel('ALL')"
          >
            <span class="dc-pop-check">{{ selectedChannel === 'ALL' ? '✓' : '' }}</span>
            <span class="dc-pop-label">全部可用渠道</span>
            <span class="dc-pop-count">{{ availableChannels.length }}</span>
          </button>
          <button
            v-for="ch in availableChannels"
            :key="ch"
            type="button"
            class="dc-pop-option"
            :class="{ 'dc-pop-option--on': selectedChannel === ch }"
            @click="selectChannel(ch)"
          >
            <span class="dc-pop-check">{{ selectedChannel === ch ? '✓' : '' }}</span>
            <span class="dc-pop-label">{{ ch }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ③ 多级分组多选（大类 -> 大区 -> 渠道） -->
    <div class="dc-pop-wrap">
      <button
        type="button"
        class="dc-btn dc-pop-trigger"
        :class="{ 'dc-btn--active': selectedGroupPairs.length > 0 || activePanel === 'tree' }"
        :aria-expanded="activePanel === 'tree'"
        @click="togglePanel('tree')"
      >
        <span>🌳 {{ treeButtonSummary }}</span>
        <span
          v-if="selectedGroupPairs.length > 0"
          class="dc-tag-clear"
          title="清空多级分组筛选"
          @click.stop="clearTreeSelection"
        >
          ×
        </span>
        <span class="dc-caret">▾</span>
      </button>

      <div v-if="activePanel === 'tree'" class="dc-pop-menu dc-pop-menu--tree" @wheel.stop>
        <div class="dc-tree-search-wrap">
          <input
            v-model="treeQuery"
            type="text"
            class="dc-tree-search"
            placeholder="搜大类 / 大区 / 渠道（如 海外、北美、Steam）..."
          >
        </div>

        <div class="dc-tree-body">
          <div v-if="filteredTree.length === 0" class="dc-tree-empty">
            未匹配到分组或渠道
          </div>

          <div v-for="group in filteredTree" :key="group.id" class="dc-tree-group">
            <div class="dc-tree-row dc-tree-row--lvl1">
              <button
                type="button"
                class="dc-tree-expand"
                :aria-label="isGroupExpanded(group.id) ? '折叠分组' : '展开分组'"
                @click="toggleGroupExpand(group.id)"
              >
                {{ isGroupExpanded(group.id) ? '▾' : '▸' }}
              </button>
              <button
                type="button"
                class="dc-tree-check-btn"
                @click="toggleKeys(groupLeafKeys(group))"
              >
                <span
                  class="dc-chk"
                  :class="`dc-chk--${checkState(groupLeafKeys(group))}`"
                >
                  {{ checkState(groupLeafKeys(group)) === 'all' ? '✓' : checkState(groupLeafKeys(group)) === 'partial' ? '−' : '' }}
                </span>
                <span class="dc-tree-title">{{ group.label }}</span>
                <span class="dc-pop-count">{{ groupLeafKeys(group).length }} 组合</span>
              </button>
            </div>

            <div v-if="isGroupExpanded(group.id)" class="dc-tree-children">
              <div v-for="regNode in group.regions" :key="regNode.region" class="dc-tree-region">
                <div class="dc-tree-row dc-tree-row--lvl2">
                  <button
                    type="button"
                    class="dc-tree-expand"
                    :aria-label="isRegionExpanded(regNode.region) ? '折叠大区' : '展开大区'"
                    @click="toggleRegionExpand(regNode.region)"
                  >
                    {{ isRegionExpanded(regNode.region) ? '▾' : '▸' }}
                  </button>
                  <button
                    type="button"
                    class="dc-tree-check-btn"
                    @click="toggleKeys(regionLeafKeys(regNode.region, regNode.channels))"
                  >
                    <span
                      class="dc-chk"
                      :class="`dc-chk--${checkState(regionLeafKeys(regNode.region, regNode.channels))}`"
                    >
                      {{
                        checkState(regionLeafKeys(regNode.region, regNode.channels)) === 'all'
                          ? '✓'
                          : checkState(regionLeafKeys(regNode.region, regNode.channels)) === 'partial'
                            ? '−'
                            : ''
                      }}
                    </span>
                    <span class="dc-tree-subtitle">{{ regNode.region }}</span>
                    <span class="dc-pop-count">{{ regNode.channels.length }}</span>
                  </button>
                </div>

                <div v-if="isRegionExpanded(regNode.region)" class="dc-tree-leaves">
                  <button
                    v-for="ch in regNode.channels"
                    :key="`${regNode.region}::${ch}`"
                    type="button"
                    class="dc-tree-leaf"
                    :class="{ 'dc-tree-leaf--on': selectedSet.has(`${regNode.region}::${ch}`) }"
                    @click="toggleKeys([`${regNode.region}::${ch}`])"
                  >
                    <span
                      class="dc-chk"
                      :class="selectedSet.has(`${regNode.region}::${ch}`) ? 'dc-chk--all' : 'dc-chk--none'"
                    >
                      {{ selectedSet.has(`${regNode.region}::${ch}`) ? '✓' : '' }}
                    </span>
                    <span>{{ ch }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="dc-tree-footer">
          <div class="dc-tree-quick">
            <button type="button" class="dc-pop-clear" @click="selectAllTree">全选</button>
            <button type="button" class="dc-pop-clear" @click="selectOverseasOnly">仅选海外</button>
            <button type="button" class="dc-pop-clear" @click="clearTreeSelection">清空</button>
          </div>
          <button type="button" class="dc-tree-done" @click="activePanel = null">
            确定 ({{ selectedGroupPairs.length }})
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-filter-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-pop-wrap {
  position: relative;
}

.dc-pop-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.dc-caret {
  font-size: 11px;
  opacity: 0.72;
}

.dc-tag-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}

.dc-tag-clear:hover {
  background: var(--dc-accent);
  color: #ffffff;
}

.dc-pop-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 30;
  border-radius: 12px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  box-shadow: var(--dc-shadow-md);
  overscroll-behavior: contain;
}

.dc-pop-menu--compact {
  width: 210px;
  padding: 8px;
}

.dc-pop-menu--tree {
  width: 320px;
  padding: 10px;
}

.dc-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 6px 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dc-text-muted);
  border-bottom: 1px solid var(--dc-border);
  margin-bottom: 6px;
}

.dc-pop-clear {
  border: none;
  background: transparent;
  color: var(--dc-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 4px;
}

.dc-pop-clear:hover {
  text-decoration: underline;
}

.dc-pop-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.dc-pop-option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--dc-text);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}

.dc-pop-option:hover {
  background: var(--dc-surface-muted);
}

.dc-pop-option--on {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-weight: 600;
}

.dc-pop-check {
  width: 14px;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

.dc-pop-label {
  flex: 1;
}

.dc-pop-count {
  font-size: 11px;
  color: var(--dc-text-muted);
  font-variant-numeric: tabular-nums;
}

.dc-tree-search-wrap {
  margin-bottom: 8px;
}

.dc-tree-search {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface-muted);
  color: var(--dc-text);
  font-size: 12.5px;
}

.dc-tree-body {
  max-height: 270px;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 2px;
}

.dc-tree-empty {
  padding: 20px 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--dc-text-muted);
}

.dc-tree-group {
  border: 1px solid var(--dc-border);
  border-radius: 8px;
  padding: 4px 6px;
  background: var(--dc-surface-muted);
}

.dc-tree-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dc-tree-expand {
  width: 20px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--dc-text-muted);
  font-size: 11px;
  cursor: pointer;
  flex-shrink: 0;
}

.dc-tree-check-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  padding: 4px 4px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dc-text);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
}

.dc-tree-check-btn:hover {
  background: var(--dc-surface);
}

.dc-tree-title {
  flex: 1;
  font-weight: 700;
}

.dc-tree-subtitle {
  flex: 1;
  font-weight: 600;
}

.dc-tree-children {
  margin-top: 2px;
  padding-left: 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dc-tree-leaves {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 4px 4px 6px 24px;
}

.dc-tree-leaf {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 12px;
  cursor: pointer;
}

.dc-tree-leaf:hover {
  border-color: var(--dc-accent);
}

.dc-tree-leaf--on {
  border-color: var(--dc-accent);
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-weight: 600;
}

.dc-chk {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  border: 1.5px solid var(--dc-border-strong);
  background: var(--dc-surface);
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
  flex-shrink: 0;
}

.dc-chk--all,
.dc-chk--partial {
  border-color: var(--dc-accent);
  background: var(--dc-accent);
  color: #ffffff;
}

.dc-tree-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--dc-border);
}

.dc-tree-quick {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dc-tree-done {
  padding: 4px 12px;
  border-radius: 7px;
  border: none;
  background: var(--dc-accent);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
</style>

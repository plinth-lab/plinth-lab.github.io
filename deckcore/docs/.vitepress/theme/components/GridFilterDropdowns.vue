<script setup lang="ts">
/**
 * GridFilterDropdowns
 * Framework-styled custom filter controls matching FlowDeskFormDialog.virtual-tree.css:
 * - Custom popover Region -> Channel cascade (zero native <select>)
 * - Horizontal 3-column cascading tree multi-select (树状横栏: 大类 | 大区 | 渠道)
 *   with tri-state checkboxes, hover column navigation, and keyword search.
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
const activeGroupId = ref<string>('domestic')
const activeRegionName = ref<string>('华东')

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

const activeGroupNode = computed(() => {
  return groupTree.value.find((g) => g.id === activeGroupId.value) || groupTree.value[0]
})

const activeRegionNode = computed(() => {
  const list = activeGroupNode.value?.regions || []
  return list.find((r) => r.region === activeRegionName.value) || list[0]
})

const searchMatches = computed(() => {
  const q = treeQuery.value.trim().toLowerCase()
  if (!q) {
    return []
  }
  const hits: Array<{ key: string; path: string }> = []
  for (const g of groupTree.value) {
    for (const r of g.regions) {
      for (const ch of r.channels) {
        const path = `${g.label} / ${r.region} / ${ch}`
        if (path.toLowerCase().includes(q)) {
          hits.push({ key: `${r.region}::${ch}`, path })
        }
      }
    }
  }
  return hits
})

const treeButtonSummary = computed(() => {
  const list = props.selectedGroupPairs
  if (list.length === 0) {
    return '多级分组多选'
  }
  if (list.length === allLeafKeys.value.length) {
    return `多级分组：全部 (${list.length})`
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

function focusGroup(group: RegionGroupNode) {
  activeGroupId.value = group.id
  if (group.regions.length > 0 && !group.regions.some((r) => r.region === activeRegionName.value)) {
    activeRegionName.value = group.regions[0].region
  }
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

function selectedCount(keys: string[]): number {
  let count = 0
  for (const k of keys) {
    if (selectedSet.value.has(k)) {
      count++
    }
  }
  return count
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
          <span>一级大区</span>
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
            <span class="dc-pop-count">{{ regions.length }}</span>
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
            <span class="dc-pop-count">{{ (regionChannelMap[reg] || []).length }}</span>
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

    <!-- ③ 树状横栏多级分组多选（大类 | 大区 | 渠道 三栏级联） -->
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

      <div v-if="activePanel === 'tree'" class="dc-pop-menu dc-pop-menu--cascader" @wheel.stop>
        <div class="dc-cascader-top">
          <input
            v-model="treeQuery"
            type="text"
            class="dc-cascader-search"
            placeholder="搜大类 / 大区 / 渠道（如 海外、北美、Steam）..."
          >
        </div>

        <!-- 搜索命中平铺列表 -->
        <div v-if="treeQuery.trim() !== ''" class="dc-cascader-hits">
          <div v-if="searchMatches.length === 0" class="dc-cascader-empty">
            未找到匹配的分组或渠道
          </div>
          <button
            v-for="hit in searchMatches"
            :key="hit.key"
            type="button"
            class="dc-cas-item"
            :class="{ 'dc-cas-item--on': selectedSet.has(hit.key) }"
            @click="toggleKeys([hit.key])"
          >
            <span
              class="dc-chk"
              :class="selectedSet.has(hit.key) ? 'dc-chk--all' : 'dc-chk--none'"
            >
              {{ selectedSet.has(hit.key) ? '✓' : '' }}
            </span>
            <span class="dc-cas-label">{{ hit.path }}</span>
          </button>
        </div>

        <!-- 三栏横排树状级联（大类 | 大区 | 渠道） -->
        <div v-else class="dc-cascader-cols">
          <!-- 第 1 栏：大类 -->
          <div class="dc-cas-col">
            <div class="dc-cas-col-head">一级大类</div>
            <div class="dc-cas-col-body">
              <div
                v-for="group in groupTree"
                :key="group.id"
                class="dc-cas-row"
                :class="{ 'dc-cas-row--active': activeGroupId === group.id }"
                @mouseenter="focusGroup(group)"
                @click="focusGroup(group)"
              >
                <button
                  type="button"
                  class="dc-chk-hit"
                  :aria-label="`勾选 ${group.label}`"
                  @click.stop="toggleKeys(groupLeafKeys(group))"
                >
                  <span
                    class="dc-chk"
                    :class="`dc-chk--${checkState(groupLeafKeys(group))}`"
                  >
                    {{
                      checkState(groupLeafKeys(group)) === 'all'
                        ? '✓'
                        : checkState(groupLeafKeys(group)) === 'partial'
                          ? '−'
                          : ''
                    }}
                  </span>
                </button>
                <span class="dc-cas-label">{{ group.label }}</span>
                <span v-if="selectedCount(groupLeafKeys(group)) > 0" class="dc-cas-badge">
                  {{ selectedCount(groupLeafKeys(group)) }}
                </span>
                <span class="dc-cas-arrow">›</span>
              </div>
            </div>
          </div>

          <!-- 第 2 栏：大区 -->
          <div class="dc-cas-col">
            <div class="dc-cas-col-head">二级大区</div>
            <div class="dc-cas-col-body">
              <div
                v-for="regNode in activeGroupNode.regions"
                :key="regNode.region"
                class="dc-cas-row"
                :class="{ 'dc-cas-row--active': activeRegionNode?.region === regNode.region }"
                @mouseenter="activeRegionName = regNode.region"
                @click="activeRegionName = regNode.region"
              >
                <button
                  type="button"
                  class="dc-chk-hit"
                  :aria-label="`勾选 ${regNode.region}`"
                  @click.stop="toggleKeys(regionLeafKeys(regNode.region, regNode.channels))"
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
                </button>
                <span class="dc-cas-label">{{ regNode.region }}</span>
                <span
                  v-if="selectedCount(regionLeafKeys(regNode.region, regNode.channels)) > 0"
                  class="dc-cas-badge"
                >
                  {{ selectedCount(regionLeafKeys(regNode.region, regNode.channels)) }}
                </span>
                <span class="dc-cas-arrow">›</span>
              </div>
            </div>
          </div>

          <!-- 第 3 栏：渠道叶子 -->
          <div class="dc-cas-col">
            <div class="dc-cas-col-head">三级渠道</div>
            <div class="dc-cas-col-body">
              <button
                v-for="ch in activeRegionNode?.channels || []"
                :key="`${activeRegionNode.region}::${ch}`"
                type="button"
                class="dc-cas-item"
                :class="{ 'dc-cas-item--on': selectedSet.has(`${activeRegionNode.region}::${ch}`) }"
                @click="toggleKeys([`${activeRegionNode.region}::${ch}`])"
              >
                <span
                  class="dc-chk"
                  :class="selectedSet.has(`${activeRegionNode.region}::${ch}`) ? 'dc-chk--all' : 'dc-chk--none'"
                >
                  {{ selectedSet.has(`${activeRegionNode.region}::${ch}`) ? '✓' : '' }}
                </span>
                <span class="dc-cas-label">{{ ch }}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="dc-cascader-footer">
          <div class="dc-cascader-quick">
            <button type="button" class="dc-pop-clear" @click="selectAllTree">全选</button>
            <button type="button" class="dc-pop-clear" @click="selectOverseasOnly">仅选海外</button>
            <button type="button" class="dc-pop-clear" @click="clearTreeSelection">清空</button>
          </div>
          <button type="button" class="dc-cascader-done" @click="activePanel = null">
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
  top: calc(100% + 5px);
  left: 0;
  z-index: 30;
  border-radius: 6px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  box-shadow: var(--dc-shadow-md);
  overscroll-behavior: contain;
}

.dc-pop-menu--compact {
  width: 196px;
  padding: 6px;
}

.dc-pop-menu--cascader {
  width: 516px;
  overflow: hidden;
}

.dc-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 8px 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dc-text-muted);
  border-bottom: 1px solid var(--dc-border);
  margin-bottom: 4px;
}

.dc-pop-clear {
  border: none;
  background: transparent;
  color: var(--dc-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}

.dc-pop-clear:hover {
  background: var(--dc-accent-soft);
}

.dc-pop-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-height: 240px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.dc-pop-option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: 4px;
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
  font-size: 11.5px;
  color: var(--dc-text-muted);
  font-variant-numeric: tabular-nums;
}

.dc-cascader-top {
  padding: 8px 10px;
  border-bottom: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
}

.dc-cascader-search {
  width: 100%;
  height: 30px;
  padding: 0 10px;
  border-radius: 5px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 12.5px;
  outline: none;
}

.dc-cascader-search:focus {
  border-color: var(--dc-accent);
}

.dc-cascader-cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  height: 210px;
}

.dc-cas-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-right: 1px solid var(--dc-border);
}

.dc-cas-col:last-child {
  border-right: none;
}

.dc-cas-col-head {
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dc-text-muted);
  background: var(--dc-surface-muted);
  border-bottom: 1px solid var(--dc-border);
}

.dc-cas-col-body {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dc-cas-row,
.dc-cas-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--dc-text);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  user-select: none;
}

.dc-cas-row:hover,
.dc-cas-item:hover {
  background: var(--dc-surface-muted);
}

.dc-cas-row--active {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-weight: 600;
}

.dc-cas-item--on {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-weight: 600;
}

.dc-chk-hit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.dc-cas-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dc-cas-badge {
  padding: 0 5px;
  border-radius: 999px;
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.dc-cas-arrow {
  font-size: 15px;
  line-height: 1;
  color: var(--dc-text-muted);
}

.dc-cascader-hits {
  height: 210px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dc-cascader-empty {
  padding: 40px 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--dc-text-muted);
}

.dc-chk {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border-radius: 3px;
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

.dc-cascader-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  border-top: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
}

.dc-cascader-quick {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dc-cascader-done {
  padding: 4px 14px;
  border-radius: 5px;
  border: none;
  background: var(--dc-accent);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.dc-cascader-done:hover {
  opacity: 0.9;
}
</style>

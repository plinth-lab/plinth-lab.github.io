<script setup lang="ts">
/**
 * CrudExtensionSandbox
 * Interactive demonstration of DeckCore's Schema-driven CRUD + Dynamic Extension Form
 * (ExtensionFieldConfigService) + Structured Row sub-table (StructuredRowField):
 * - Multi-filter CRUD list, inline status toggle, batch enable/disable bar
 * - Drawer form with real-time "Add Extension Field" (0-code JSON extension columns)
 * - Repeatable structured-row tier table with add/remove/undo
 */
import { computed, ref } from 'vue'
import { FdButton, FdInput, FdSelect } from '../../../../vendor/deckcore-ui/flowdesk-ui.es.js'

const channelFilterOptions = [
  { label: '全部渠道', value: 'ALL' },
  { label: 'AppStore', value: 'AppStore' },
  { label: 'WebPay', value: 'WebPay' },
  { label: 'GooglePlay', value: 'GooglePlay' },
]

const channelFormOptions = [
  { label: 'AppStore', value: 'AppStore' },
  { label: 'WebPay', value: 'WebPay' },
  { label: 'GooglePlay', value: 'GooglePlay' },
]

const extTypeOptions = [
  { label: '文本输入', value: 'text' },
  { label: '数字输入', value: 'number' },
  { label: '下拉单选', value: 'select' },
  { label: '布尔开关', value: 'switch' },
]

interface ExtFieldDef {
  key: string
  label: string
  type: 'text' | 'number' | 'select' | 'switch'
  options?: string[]
}

interface TierRow {
  minAmount: number
  bonusRate: number
  tag: string
}

interface ActivityRecord {
  id: number
  code: string
  name: string
  channel: string
  status: boolean
  budget: number
  ext: Record<string, string | number | boolean>
  tiers: TierRow[]
}

const extSchema = ref<ExtFieldDef[]>([
  { key: 'owner', label: '活动负责人', type: 'text' },
  { key: 'target_roi', label: '目标 ROI(%)', type: 'number' },
  { key: 'settlement', label: '结算周期', type: 'select', options: ['T+1 日结', '周结', '月结'] },
  { key: 'auto_alert', label: '超预算自动告警', type: 'switch' },
])

const records = ref<ActivityRecord[]>([
  {
    id: 101,
    code: 'ACT-2026-01',
    name: '12 月周年庆首充双倍',
    channel: 'AppStore',
    status: true,
    budget: 80000,
    ext: { owner: 'Alice', target_roi: 165, settlement: 'T+1 日结', auto_alert: true },
    tiers: [
      { minAmount: 68, bonusRate: 15, tag: '入门档' },
      { minAmount: 328, bonusRate: 25, tag: '主力档' },
      { minAmount: 648, bonusRate: 35, tag: '大R档' },
    ],
  },
  {
    id: 102,
    code: 'ACT-2026-02',
    name: 'WebPay 官网直充返利 10%',
    channel: 'WebPay',
    status: true,
    budget: 50000,
    ext: { owner: 'Bob', target_roi: 210, settlement: 'T+1 日结', auto_alert: true },
    tiers: [
      { minAmount: 100, bonusRate: 10, tag: '标准返利' },
      { minAmount: 500, bonusRate: 18, tag: '高额返利' },
    ],
  },
  {
    id: 103,
    code: 'ACT-2026-03',
    name: '日韩区冬季回流召回',
    channel: 'GooglePlay',
    status: false,
    budget: 32000,
    ext: { owner: 'Ken', target_roi: 140, settlement: '月结', auto_alert: false },
    tiers: [{ minAmount: 50, bonusRate: 20, tag: '回流礼包' }],
  },
])

const keyword = ref('')
const channelFilter = ref('ALL')
const selectedIds = ref<number[]>([])
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

// Drawer form state
const drawerOpen = ref(false)
const editingId = ref<number | null>(null)
const formDraft = ref<ActivityRecord | null>(null)
const tierUndoStack = ref<TierRow[][]>([])

// Online add-extension-field mini panel
const showAddExt = ref(false)
const newExtLabel = ref('')
const newExtType = ref<ExtFieldDef['type']>('text')

function notify(msg: string) {
  toast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2200)
}

const filteredRecords = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return records.value.filter((r) => {
    if (channelFilter.value !== 'ALL' && r.channel !== channelFilter.value) return false
    if (kw && !r.name.toLowerCase().includes(kw) && !r.code.toLowerCase().includes(kw)) return false
    return true
  })
})

function toggleSelect(id: number) {
  const idx = selectedIds.value.indexOf(id)
  if (idx === -1) selectedIds.value.push(id)
  else selectedIds.value.splice(idx, 1)
}

function batchToggleStatus(enable: boolean) {
  records.value.forEach((r) => {
    if (selectedIds.value.includes(r.id)) r.status = enable
  })
  notify(`已批量${enable ? '启用' : '停用'} ${selectedIds.value.length} 条记录`)
  selectedIds.value = []
}

function openCreate() {
  const defaultExt: Record<string, string | number | boolean> = {}
  extSchema.value.forEach((f) => {
    defaultExt[f.key] = f.type === 'number' ? 100 : f.type === 'switch' ? true : f.type === 'select' ? (f.options?.[0] || '') : ''
  })
  editingId.value = null
  tierUndoStack.value = []
  formDraft.value = {
    id: Date.now(),
    code: `ACT-2026-0${records.value.length + 1}`,
    name: '',
    channel: 'AppStore',
    status: true,
    budget: 20000,
    ext: defaultExt,
    tiers: [{ minAmount: 68, bonusRate: 10, tag: '默认档' }],
  }
  drawerOpen.value = true
}

function openEdit(row: ActivityRecord) {
  editingId.value = row.id
  tierUndoStack.value = []
  formDraft.value = JSON.parse(JSON.stringify(row))
  drawerOpen.value = true
}

function addExtField() {
  const label = newExtLabel.value.trim()
  if (!label) return
  const key = 'ext_' + (extSchema.value.length + 1)
  const def: ExtFieldDef = {
    key,
    label,
    type: newExtType.value,
    options: newExtType.value === 'select' ? ['选项 A', '选项 B', '选项 C'] : undefined,
  }
  extSchema.value.push(def)
  const initVal = def.type === 'number' ? 0 : def.type === 'switch' ? false : def.type === 'select' ? '选项 A' : '已配置'
  records.value.forEach((r) => { r.ext[key] = initVal })
  if (formDraft.value) formDraft.value.ext[key] = initVal
  newExtLabel.value = ''
  showAddExt.value = false
  notify(`已在线新增扩展字段「${label}」（存入 JSON 容器，无需改库发版）`)
}

function pushTierSnapshot() {
  if (!formDraft.value) return
  tierUndoStack.value.push(JSON.parse(JSON.stringify(formDraft.value.tiers)))
}

function addTierRow() {
  if (!formDraft.value) return
  pushTierSnapshot()
  formDraft.value.tiers.push({ minAmount: 128, bonusRate: 20, tag: '新增档位' })
}

function removeTierRow(index: number) {
  if (!formDraft.value) return
  pushTierSnapshot()
  formDraft.value.tiers.splice(index, 1)
}

function undoTier() {
  if (!formDraft.value || tierUndoStack.value.length === 0) return
  const prev = tierUndoStack.value.pop()
  if (prev) formDraft.value.tiers = prev
}

function saveForm() {
  if (!formDraft.value) return
  if (!formDraft.value.name.trim()) {
    notify('请填写活动名称')
    return
  }
  const clean = JSON.parse(JSON.stringify(formDraft.value))
  if (editingId.value === null) {
    records.value.unshift(clean)
    notify(`已新增活动「${clean.name}」`)
  } else {
    const idx = records.value.findIndex((r) => r.id === editingId.value)
    if (idx !== -1) records.value[idx] = clean
    notify(`已更新活动「${clean.name}」`)
  }
  drawerOpen.value = false
}
</script>

<template>
  <div class="vp-raw dc-crud-wrap">
    <div class="dc-crud-bar">
      <div class="dc-crud-filters">
        <FdInput v-model="keyword" placeholder="搜索活动编码 / 名称..." style="width: 210px" />
        <FdSelect
          v-model="channelFilter"
          :options="channelFilterOptions"
          placeholder="全部渠道"
          style="width: 148px"
        />
        <span v-if="toast" class="dc-badge dc-badge--ok">{{ toast }}</span>
      </div>

      <div class="dc-crud-actions">
        <FdButton variant="default" @click="showAddExt = !showAddExt">
          ⚙️ 在线加扩展字段 ({{ extSchema.length }})
        </FdButton>
        <FdButton variant="primary" @click="openCreate">
          ＋ 新增配置
        </FdButton>
      </div>
    </div>

    <div v-if="showAddExt" class="dc-ext-creator">
      <strong>动态扩展字段配置（0 代码加字段，自动存入 JSON 扩展列，立即生效到列表与表单）：</strong>
      <div class="dc-ext-creator-row">
        <FdInput v-model="newExtLabel" placeholder="输入新字段名，如：审批单号 / 返佣比例" style="width: 260px" />
        <FdSelect v-model="newExtType" :options="extTypeOptions" style="width: 140px" />
        <FdButton variant="primary" @click="addExtField">立即添加到表单</FdButton>
      </div>
    </div>

    <div v-if="selectedIds.length > 0" class="dc-bulk-bar">
      <span>已勾选 <strong>{{ selectedIds.length }}</strong> 条记录</span>
      <div class="dc-bulk-btns">
        <button type="button" class="dc-btn" @click="batchToggleStatus(true)">批量启用</button>
        <button type="button" class="dc-btn" @click="batchToggleStatus(false)">批量停用</button>
        <button type="button" class="dc-btn" @click="selectedIds = []">取消选择</button>
      </div>
    </div>

    <div class="dc-crud-table-wrap">
      <div class="dc-crud-table">
        <div class="dc-crud-row dc-crud-row--head">
          <div class="dc-col-chk">选</div>
          <div>活动编码 / 名称</div>
          <div>渠道</div>
          <div class="dc-num">预算 (USD)</div>
          <div>行内状态</div>
          <div>动态扩展字段（JSON 容器实时映射）</div>
          <div>操作</div>
        </div>

        <div v-for="row in filteredRecords" :key="row.id" class="dc-crud-row">
          <div class="dc-col-chk">
            <input type="checkbox" :checked="selectedIds.includes(row.id)" @change="toggleSelect(row.id)">
          </div>
          <div>
            <div class="dc-code">{{ row.code }}</div>
            <div class="dc-name">{{ row.name }}</div>
          </div>
          <div><span class="dc-badge">{{ row.channel }}</span></div>
          <div class="dc-num dc-strong">${{ row.budget.toLocaleString() }}</div>
          <div>
            <button
              type="button"
              class="dc-status-toggle"
              :class="{ 'dc-status-toggle--on': row.status }"
              @click="row.status = !row.status; notify(`已${row.status ? '启用' : '停用'} ${row.code}`)"
            >
              {{ row.status ? '● 运行中' : '○ 已停用' }}
            </button>
          </div>
          <div class="dc-ext-summary">
            <span v-for="f in extSchema" :key="f.key" class="dc-ext-pill">
              {{ f.label }}: <strong>{{ typeof row.ext[f.key] === 'boolean' ? (row.ext[f.key] ? '是' : '否') : (row.ext[f.key] ?? '-') }}</strong>
            </span>
          </div>
          <div>
            <button type="button" class="dc-btn" @click="openEdit(row)">编辑 / 明细</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="drawerOpen && formDraft" class="dc-drawer-mask" @click.self="drawerOpen = false">
      <div class="dc-drawer">
        <div class="dc-drawer-head">
          <strong>{{ editingId === null ? '新增渠道活动' : `编辑：${formDraft.code}` }}</strong>
          <button type="button" class="dc-btn" @click="drawerOpen = false">关闭</button>
        </div>

        <div class="dc-drawer-body">
          <div class="dc-form-group-title">一、基础字段（Schema 声明）</div>
          <div class="dc-form-grid">
            <label class="dc-field">
              <span>活动名称</span>
              <input v-model="formDraft.name" type="text" class="dc-ctl-input" placeholder="如：春节返利活动">
            </label>
            <label class="dc-field">
              <span>投放渠道</span>
              <FdSelect v-model="formDraft.channel" :options="channelFormOptions" />
            </label>
            <label class="dc-field">
              <span>活动预算 (USD)</span>
              <input v-model.number="formDraft.budget" type="number" class="dc-ctl-input">
            </label>
          </div>

          <div class="dc-form-group-title">
            <span>二、动态扩展表单（JSON 容器，随时在线增删字段免发版）</span>
            <button type="button" class="dc-btn" @click="showAddExt = true; drawerOpen = false">＋ 加新字段</button>
          </div>
          <div class="dc-form-grid">
            <label v-for="f in extSchema" :key="f.key" class="dc-field">
              <span>{{ f.label }}</span>
              <input v-if="f.type === 'text'" v-model="formDraft.ext[f.key]" type="text" class="dc-ctl-input">
              <input v-else-if="f.type === 'number'" v-model.number="formDraft.ext[f.key]" type="number" class="dc-ctl-input">
              <FdSelect
                v-else-if="f.type === 'select'"
                v-model="formDraft.ext[f.key]"
                :options="(f.options || []).map((opt) => ({ label: opt, value: opt }))"
              />
              <label v-else class="dc-switch-inline">
                <input v-model="formDraft.ext[f.key]" type="checkbox">
                <span>{{ formDraft.ext[f.key] ? '已开启' : '未开启' }}</span>
              </label>
            </label>
          </div>

          <div class="dc-form-group-title">
            <span>三、结构化明细行表单（告别手敲 JSON 数组，支持增删与撤销）</span>
            <div class="dc-tier-btns">
              <button type="button" class="dc-btn" :disabled="tierUndoStack.length === 0" @click="undoTier">↩ 撤销</button>
              <button type="button" class="dc-btn" @click="addTierRow">＋ 加一行</button>
            </div>
          </div>
          <div class="dc-tier-table">
            <div class="dc-tier-row dc-tier-row--head">
              <div>门槛金额 ($)</div>
              <div>返利比例 (%)</div>
              <div>档位标签</div>
              <div>操作</div>
            </div>
            <div v-for="(tier, idx) in formDraft.tiers" :key="idx" class="dc-tier-row">
              <input v-model.number="tier.minAmount" type="number" class="dc-ctl-input">
              <input v-model.number="tier.bonusRate" type="number" class="dc-ctl-input">
              <input v-model="tier.tag" type="text" class="dc-ctl-input">
              <button type="button" class="dc-btn" @click="removeTierRow(idx)">删</button>
            </div>
          </div>
        </div>

        <div class="dc-drawer-foot">
          <button type="button" class="dc-btn" @click="drawerOpen = false">取消</button>
          <button type="button" class="dc-btn dc-btn--primary" @click="saveForm">保存配置</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-crud-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-crud-bar,
.dc-crud-filters,
.dc-crud-actions,
.dc-bulk-bar,
.dc-bulk-btns,
.dc-ext-creator-row,
.dc-tier-btns {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-crud-bar,
.dc-bulk-bar {
  justify-content: space-between;
}

.dc-ctl-input,
.dc-ctl-select {
  height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-ext-creator {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--dc-accent-soft);
  border: 1px solid var(--dc-accent);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--dc-text);
}

.dc-bulk-bar {
  padding: 9px 14px;
  border-radius: 10px;
  background: var(--dc-surface-elevated);
  border: 1px solid var(--dc-border-strong);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-crud-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--dc-border);
  border-radius: 12px;
  background: var(--dc-surface);
}

.dc-crud-table {
  min-width: 920px;
}

.dc-crud-row {
  display: grid;
  grid-template-columns: 44px 190px 100px 110px 95px minmax(220px, 1fr) 110px;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-bottom: 1px solid var(--dc-border);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-crud-row:last-child {
  border-bottom: none;
}

.dc-crud-row--head {
  background: var(--dc-surface-muted);
  font-size: 12px;
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  color: var(--dc-accent);
}

.dc-name {
  font-weight: 600;
}

.dc-num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.dc-strong {
  font-weight: 700;
}

.dc-status-toggle {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface-muted);
  color: var(--dc-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.dc-status-toggle--on {
  background: var(--dc-emerald-soft);
  border-color: transparent;
  color: var(--dc-emerald);
}

.dc-ext-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.dc-ext-pill {
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  color: var(--dc-text-muted);
}

.dc-ext-pill strong {
  color: var(--dc-text);
}

.dc-drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  justify-content: flex-end;
}

.dc-drawer {
  width: 100%;
  max-width: 600px;
  height: 100%;
  background: var(--dc-surface);
  border-left: 1px solid var(--dc-border-strong);
  display: flex;
  flex-direction: column;
}

.dc-drawer-head,
.dc-drawer-foot {
  padding: 14px 18px;
  border-bottom: 1px solid var(--dc-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dc-drawer-foot {
  border-bottom: none;
  border-top: 1px solid var(--dc-border);
  justify-content: flex-end;
}

.dc-drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dc-form-group-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--dc-accent);
  padding-top: 6px;
  border-top: 1px dashed var(--dc-border);
}

.dc-form-group-title:first-child {
  border-top: none;
  padding-top: 0;
}

.dc-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dc-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-switch-inline {
  height: 34px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dc-text);
  font-size: 13px;
}

.dc-tier-table {
  border: 1px solid var(--dc-border);
  border-radius: 10px;
  overflow: hidden;
}

.dc-tier-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr 58px;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dc-border);
  align-items: center;
}

.dc-tier-row:last-child {
  border-bottom: none;
}

.dc-tier-row--head {
  background: var(--dc-surface-muted);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--dc-text-muted);
}
</style>

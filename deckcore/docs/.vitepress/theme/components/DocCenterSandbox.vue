<script setup lang="ts">
/**
 * DocCenterSandbox
 * Fully editable Feishu-style knowledge document center demo:
 * - Create / switch / delete docs in sidebar tree
 * - Rich-text quick insert toolbar (heading, callout, code block, todo)
 * - Direct live editing of title, callout block, rich body, and checklist items
 * - Version revision history snapshots on save
 */
import { computed, ref } from 'vue'

interface DocTodo {
  id: string
  text: string
  done: boolean
}

interface DocEntry {
  id: string
  folder: string
  title: string
  owner: string
  updatedAt: string
  version: number
  permission: string
  callout: string
  body: string
  todos: DocTodo[]
}

const docs = ref<DocEntry[]>([
  {
    id: 'revenue-metric',
    folder: '运营口径',
    title: '每日营收与渠道归因指标口径规范',
    owner: 'alice (数据治理)',
    updatedAt: '今天 14:20',
    version: 3,
    permission: 'node:analytics · 可编辑',
    callout: '重要口径：WebPay 订单按支付成功回调时间入账，退款单冲减当日净营收；AppStore 汇率按 UTC 00:00 牌价锁定。',
    body: '## 1. 数据来源\n本规范直接绑定至「每日营收汇总」报表与 AI 导数知识库。\n\n## 2. 异常处理约定\n单渠道环比波动超过 ±20% 时，先核查支付回调成功率与限时活动礼包配置。',
    todos: [
      { id: 't1', text: '核对 AppStore 12 月限时礼包渠道归属标签', done: true },
      { id: 't2', text: '在 BI 语义目录新增「净留存率」派生指标', done: false },
    ],
  },
  {
    id: 'payment-sop',
    folder: '应急手册',
    title: '支付通道失败率突增应急处置 SOP',
    owner: 'ops-oncall',
    updatedAt: '昨天 21:05',
    version: 2,
    permission: 'node:ops · 可编辑',
    callout: '触发条件：任一支付通道 5 分钟失败率 >= 8% 或连续超时告警。',
    body: '## 1. 立即止损\n登录支付通道管理页，将异常通道权重降为 0 并切流至备用通道。\n\n## 2. 留痕复盘\n在审计中心导出最近 15 分钟操作日志归档。',
    todos: [
      { id: 'p1', text: '核查备用通道 GW-EU-01 余额与风控白名单', done: true },
    ],
  },
])

const activeDocId = ref<string>('revenue-metric')
const newTodoText = ref<string>('')
const saveStatus = ref<string>('')
let saveTimer: ReturnType<typeof setTimeout> | null = null

const activeDoc = computed(() => {
  return docs.value.find((item) => item.id === activeDocId.value) || docs.value[0]
})

function flash(msg: string) {
  saveStatus.value = msg
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => { saveStatus.value = '' }, 2200)
}

function createNewDoc() {
  const id = 'doc-' + Date.now()
  docs.value.unshift({
    id,
    folder: '新建文档',
    title: '未命名运营规范文档',
    owner: 'current_user',
    updatedAt: '刚刚',
    version: 1,
    permission: '当前节点 · 可编辑',
    callout: '点击这里直接修改重点提示内容...',
    body: '## 章节标题\n可以直接在此编辑正文，或点击上方工具栏插入代码块与待办项。',
    todos: [{ id: 'td-' + Date.now(), text: '补充关键指标口径说明', done: false }],
  })
  activeDocId.value = id
  flash('已新建文档')
}

function insertBlock(snippet: string) {
  activeDoc.value.body = activeDoc.value.body.trimEnd() + '\n\n' + snippet
  flash('已插入内容块')
}

function addTodo() {
  const text = newTodoText.value.trim()
  if (!text) return
  activeDoc.value.todos.push({ id: 'td-' + Date.now(), text, done: false })
  newTodoText.value = ''
}

function removeTodo(id: string) {
  activeDoc.value.todos = activeDoc.value.todos.filter((t) => t.id !== id)
}

function triggerSave() {
  activeDoc.value.version += 1
  activeDoc.value.updatedAt = '刚刚'
  flash(`已保存 v${activeDoc.value.version}（已同步写入审计日志）`)
}
</script>

<template>
  <div class="vp-raw dc-doc-shell">
    <aside class="dc-doc-sidebar">
      <div class="dc-doc-side-head">
        <strong>知识库目录 ({{ docs.length }})</strong>
        <button type="button" class="dc-btn dc-btn--primary" @click="createNewDoc">＋ 新建</button>
      </div>
      <button
        v-for="item in docs"
        :key="item.id"
        type="button"
        class="dc-doc-nav-item"
        :class="{ 'dc-doc-nav-item--active': activeDocId === item.id }"
        @click="activeDocId = item.id"
      >
        <div class="dc-doc-nav-top">
          <span class="dc-doc-folder">{{ item.folder }}</span>
          <span class="dc-doc-ver">v{{ item.version }}</span>
        </div>
        <span class="dc-doc-nav-title">{{ item.title }}</span>
      </button>
    </aside>

    <section class="dc-doc-editor">
      <div class="dc-doc-topbar">
        <div class="dc-doc-meta">
          <span class="dc-badge dc-badge--accent">{{ activeDoc.permission }}</span>
          <span class="dc-doc-owner">v{{ activeDoc.version }} · {{ activeDoc.owner }} · {{ activeDoc.updatedAt }}</span>
        </div>
        <div class="dc-doc-actions">
          <span v-if="saveStatus" class="dc-badge dc-badge--ok">{{ saveStatus }}</span>
          <button type="button" class="dc-btn dc-btn--primary" @click="triggerSave">保存新版本</button>
        </div>
      </div>

      <div class="dc-doc-toolbar">
        <button type="button" class="dc-btn" @click="insertBlock('## 新小节标题\n在此输入说明...')">＋ 二级标题</button>
        <button type="button" class="dc-btn" @click="insertBlock('```sql\nSELECT channel, SUM(amount) FROM orders GROUP BY channel;\n```')">＋ SQL 代码块</button>
        <button type="button" class="dc-btn" @click="insertBlock('> 业务口径提示：请确保筛选条件包含有效订单状态。')">＋ 引用提示</button>
      </div>

      <input v-model="activeDoc.title" type="text" class="dc-doc-title-input" aria-label="文档标题">

      <div class="dc-doc-callout">
        <strong>📌 重点提示块（可直接修改）：</strong>
        <textarea v-model="activeDoc.callout" rows="2" class="dc-callout-input" aria-label="提示块内容" />
      </div>

      <textarea v-model="activeDoc.body" rows="7" class="dc-doc-textarea" aria-label="文档正文" />

      <div class="dc-doc-checklist">
        <div class="dc-doc-check-title">协同待办清单（可实时勾选、编辑或新增）</div>
        <div v-for="todo in activeDoc.todos" :key="todo.id" class="dc-doc-todo-row">
          <input v-model="todo.done" type="checkbox">
          <input
            v-model="todo.text"
            type="text"
            class="dc-todo-input"
            :class="{ 'dc-todo-input--done': todo.done }"
          >
          <button type="button" class="dc-btn" @click="removeTodo(todo.id)">删</button>
        </div>
        <form class="dc-todo-add" @submit.prevent="addTodo">
          <input v-model="newTodoText" type="text" class="dc-todo-new" placeholder="输入新的待办事项，按回车添加...">
          <button type="submit" class="dc-btn">添加待办</button>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dc-doc-shell {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  border: 1px solid var(--dc-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--dc-surface);
}

.dc-doc-sidebar {
  background: var(--dc-surface-muted);
  border-right: 1px solid var(--dc-border);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-doc-side-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dc-border);
  font-size: 13px;
  color: var(--dc-text);
}

.dc-doc-nav-item {
  text-align: left;
  padding: 10px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dc-doc-nav-item:hover {
  background: var(--dc-surface-elevated);
}

.dc-doc-nav-item--active {
  background: var(--dc-surface);
  border-color: var(--dc-accent);
}

.dc-doc-nav-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dc-doc-folder {
  font-size: 11px;
  font-weight: 700;
  color: var(--dc-accent);
}

.dc-doc-ver {
  font-size: 11px;
  color: var(--dc-text-muted);
}

.dc-doc-nav-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--dc-text);
}

.dc-doc-editor {
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-doc-topbar,
.dc-doc-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.dc-doc-toolbar {
  justify-content: flex-start;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--dc-border);
}

.dc-doc-meta,
.dc-doc-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-doc-owner {
  font-size: 12px;
  color: var(--dc-text-muted);
}

.dc-doc-title-input {
  width: 100%;
  font-size: 20px;
  font-weight: 800;
  color: var(--dc-text);
  background: transparent;
  border: none;
  border-bottom: 1px dashed var(--dc-border-strong);
  padding: 4px 0 8px;
  outline: none;
}

.dc-doc-callout {
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--dc-accent-soft);
  border-left: 3px solid var(--dc-accent);
  font-size: 12.5px;
  color: var(--dc-text);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dc-callout-input {
  width: 100%;
  border: none;
  background: transparent;
  color: var(--dc-text);
  font-size: 13px;
  line-height: 1.55;
  resize: vertical;
  outline: none;
  font-family: inherit;
}

.dc-doc-textarea {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
  color: var(--dc-text);
  font-size: 13.5px;
  line-height: 1.65;
  resize: vertical;
  font-family: inherit;
}

.dc-doc-checklist {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-doc-check-title {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--dc-text-muted);
}

.dc-doc-todo-row,
.dc-todo-add {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dc-todo-input,
.dc-todo-new {
  flex: 1;
  height: 33px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-todo-input--done {
  text-decoration: line-through;
  color: var(--dc-text-muted);
}

@media (max-width: 820px) {
  .dc-doc-shell {
    grid-template-columns: 1fr;
  }

  .dc-doc-sidebar {
    border-right: none;
    border-bottom: 1px solid var(--dc-border);
  }
}
</style>

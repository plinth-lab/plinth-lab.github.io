<script setup lang="ts">
/**
 * DocCenterSandbox
 * Interactive Feishu-style embedded knowledge document center preview:
 * demonstrates directory tree switching, live editable document blocks,
 * interactive checklists, callouts, and permission-scoped governance.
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
    permission: 'node:analytics · 可编辑',
    callout: '重要口径：WebPay 订单按支付成功回调时间入账，退款单冲减当日净营收；AppStore 汇率按 UTC 00:00 牌价锁定。',
    body: '本规范直接绑定至「每日营收汇总」报表页与 BI 语义目录（dataset_key = sales_daily）。运营同学在报表侧边栏唤醒 Page Copilot 时，系统会结合本口径与统计信号自动输出异常归因。',
    todos: [
      { id: 't1', text: '核对 AppStore 12 月限时礼包渠道归属标签', done: true },
      { id: 't2', text: '在 BI 语义目录新增「净留存率」派生指标', done: false },
      { id: 't3', text: '开启高集中度（>50%）日报自动提醒', done: false },
    ],
  },
  {
    id: 'payment-sop',
    folder: '应急手册',
    title: '支付通道失败率突增应急处置 SOP',
    owner: 'ops-oncall',
    updatedAt: '昨天 21:05',
    permission: 'node:ops · 仅运维可写',
    callout: '触发条件：任一支付通道 5 分钟失败率 >= 8% 或 Page Copilot 离群信号 z-score >= 3.0。',
    body: '1. 在支付通道监控页查看失败错误码分布；2. 确认上游网关超时后立即降低异常通道权重至 0%；3. 导出最近 15 分钟 NDJSON 审计日志归档备查。',
    todos: [
      { id: 'p1', text: '核查备用通道 GW-EU-01 余额与风控白名单', done: true },
      { id: 'p2', text: '复盘完成后补充故障根因并关联复盘单号', done: false },
    ],
  },
  {
    id: 'rbac-policy',
    folder: '安全合规',
    title: '拒绝优先 RBAC 与 30 天审计留存基线',
    owner: 'sec-admin',
    updatedAt: '2026-12-03',
    permission: 'node:platform · 只读归档',
    callout: '安全红线：权限写库与 AuditLogger 必须在同一事务提交；存在 Legal Hold 法律保全的审计记录严禁清理。',
    body: '所有外部合作方账号必须绑定独立租户 ID（t:<tenant_id>:<node>）与显式数据范围（DataScope），禁止授予跨节点通配符写权限。',
    todos: [
      { id: 'r1', text: '每月导出 SIEM NDJSON 审计包归档至冷存储', done: true },
      { id: 'r2', text: '复查临时提权账号到期回收状态', done: true },
    ],
  },
])

const activeDocId = ref<string>('revenue-metric')
const saveStatus = ref<string>('')
let saveTimer: ReturnType<typeof setTimeout> | null = null

const activeDoc = computed(() => {
  return docs.value.find((item) => item.id === activeDocId.value) || docs.value[0]
})

function triggerSave() {
  saveStatus.value = '已保存修订版本（已写入审计记录）'
  if (saveTimer) {
    clearTimeout(saveTimer)
  }
  saveTimer = setTimeout(() => {
    saveStatus.value = ''
  }, 2000)
}
</script>

<template>
  <div class="vp-raw dc-doc-shell">
    <aside class="dc-doc-sidebar">
      <div class="dc-doc-side-head">
        <strong>知识库目录</strong>
        <span class="dc-badge">3 篇</span>
      </div>
      <button
        v-for="item in docs"
        :key="item.id"
        type="button"
        class="dc-doc-nav-item"
        :class="{ 'dc-doc-nav-item--active': activeDocId === item.id }"
        @click="activeDocId = item.id"
      >
        <span class="dc-doc-folder">{{ item.folder }}</span>
        <span class="dc-doc-nav-title">{{ item.title }}</span>
      </button>
    </aside>

    <section class="dc-doc-editor">
      <div class="dc-doc-topbar">
        <div class="dc-doc-meta">
          <span class="dc-badge dc-badge--accent">{{ activeDoc.permission }}</span>
          <span class="dc-doc-owner">维护人：{{ activeDoc.owner }} · 更新于 {{ activeDoc.updatedAt }}</span>
        </div>
        <div class="dc-doc-actions">
          <span v-if="saveStatus" class="dc-badge dc-badge--ok">{{ saveStatus }}</span>
          <button type="button" class="dc-btn dc-btn--primary" @click="triggerSave">
            保存文档
          </button>
        </div>
      </div>

      <input
        v-model="activeDoc.title"
        type="text"
        class="dc-doc-title-input"
        aria-label="文档标题"
      >

      <div class="dc-doc-callout">
        <strong>📌 关键提示块（Callout）</strong>
        <p>{{ activeDoc.callout }}</p>
      </div>

      <textarea
        v-model="activeDoc.body"
        rows="4"
        class="dc-doc-textarea"
        aria-label="文档正文"
      />

      <div class="dc-doc-checklist">
        <div class="dc-doc-check-title">协同待办清单（可实时勾选）</div>
        <label
          v-for="todo in activeDoc.todos"
          :key="todo.id"
          class="dc-doc-todo"
          :class="{ 'dc-doc-todo--done': todo.done }"
        >
          <input v-model="todo.done" type="checkbox">
          <span>{{ todo.text }}</span>
        </label>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dc-doc-shell {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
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
  padding-bottom: 8px;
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
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.dc-doc-nav-item:hover {
  background: var(--dc-surface-elevated);
}

.dc-doc-nav-item--active {
  background: var(--dc-surface);
  border-color: var(--dc-accent);
}

.dc-doc-folder {
  font-size: 11px;
  font-weight: 700;
  color: var(--dc-accent);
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
  gap: 14px;
}

.dc-doc-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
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
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--dc-accent-soft);
  border-left: 3px solid var(--dc-accent);
  font-size: 13px;
  line-height: 1.6;
  color: var(--dc-text);
}

.dc-doc-callout p {
  margin: 4px 0 0;
  color: var(--dc-text-muted);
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

.dc-doc-todo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--dc-text);
  cursor: pointer;
}

.dc-doc-todo--done span {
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

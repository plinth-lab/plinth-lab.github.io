<script setup lang="ts">
/**
 * 磐台 DeckCore 真实在线全栈后台直嵌容器（RealDeckCoreGridDemo）
 *
 * 默认采用零开销启动台（0 iframe 请求、0 后台轮询），点击「立即启动」或任意入口标签后
 * 再按需挂载运行于东京节点的真实 PHP 8.3 + Vue 3 全栈演示实例（https://demo.plinth-lab.com/）。
 */
import { computed, ref } from 'vue'

type DemoEntry = 'workbench' | 'login' | 'portal'

const props = withDefaults(defineProps<{
  autoLoad?: boolean
}>(), {
  autoLoad: false
})

const launched = ref(Boolean(props.autoLoad))
const activeEntry = ref<DemoEntry>('workbench')
const iframeLoaded = ref(false)
const reloadNonce = ref(0)

const iframeSrc = computed(() => {
  const base = activeEntry.value === 'portal'
    ? 'https://demo.plinth-lab.com/portal'
    : activeEntry.value === 'login'
      ? 'https://demo.plinth-lab.com/flowdesk/auth/login'
      : 'https://demo.plinth-lab.com/'
  return reloadNonce.value > 0 ? `${base}?_r=${reloadNonce.value}` : base
})

function launchEntry(entry: DemoEntry): void {
  if (!launched.value) {
    launched.value = true
    activeEntry.value = entry
    iframeLoaded.value = false
    return
  }
  if (activeEntry.value === entry) return
  iframeLoaded.value = false
  activeEntry.value = entry
}

function reloadFrame(): void {
  if (!launched.value) {
    launched.value = true
  }
  iframeLoaded.value = false
  reloadNonce.value += 1
}
</script>

<template>
  <div class="dc-embed-shell">
    <div class="dc-embed-bar">
      <div class="dc-embed-dots" aria-hidden="true">
        <span class="dc-dot dc-dot--red" />
        <span class="dc-dot dc-dot--amber" />
        <span class="dc-dot dc-dot--green" />
      </div>

      <div class="dc-embed-tabs" role="tablist" aria-label="真实在线后台视图切换">
        <button
          type="button"
          class="dc-embed-tab"
          :class="{ 'dc-embed-tab--active': activeEntry === 'workbench' }"
          @click="launchEntry('workbench')"
        >
          真实全栈后台
        </button>
        <button
          type="button"
          class="dc-embed-tab"
          :class="{ 'dc-embed-tab--active': activeEntry === 'login' }"
          @click="launchEntry('login')"
        >
          统一登录与 SSO
        </button>
        <button
          type="button"
          class="dc-embed-tab"
          :class="{ 'dc-embed-tab--active': activeEntry === 'portal' }"
          @click="launchEntry('portal')"
        >
          多后台联邦门户
        </button>
      </div>

      <div class="dc-embed-url">
        <code>{{ iframeSrc }}</code>
      </div>

      <div class="dc-embed-actions">
        <button v-if="launched" type="button" class="dc-embed-action-btn" @click="reloadFrame">
          刷新
        </button>
        <a
          class="dc-embed-open-btn"
          :href="iframeSrc"
          target="_blank"
          rel="noopener noreferrer"
        >
          新窗口全屏打开 ↗
        </a>
      </div>
    </div>

    <div class="dc-embed-stage" :class="{ 'dc-embed-stage--idle': !launched }">
      <div v-if="!launched" class="dc-launch-cover">
        <div class="dc-launch-badge">真实运行于东京节点 · PHP 8.3 + Vue 3 + SQLite · 每日凌晨自动重置</div>
        <h3 class="dc-launch-title">点击立即在页内加载完整实机后台</h3>
        <p class="dc-launch-desc">
          包含配置功能表（CRUD + 扩展表单配置 + 结构化子表 + CSV 导出）、10 万行数据报表（10 万项虚拟下拉 + 框选制图 + AI 诊断）、游戏研发后台、类飞书文档中心与 14 套实时主题。
        </p>
        <div class="dc-launch-actions">
          <button type="button" class="dc-launch-primary" @click="launchEntry('workbench')">
            ▶ 在页内加载真实后台
          </button>
          <button type="button" class="dc-launch-secondary" @click="launchEntry('login')">
            体验统一登录与 SSO
          </button>
          <a
            class="dc-launch-secondary"
            href="https://demo.plinth-lab.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            直接新窗口全屏打开 ↗
          </a>
        </div>

        <div class="dc-suite-strip" aria-label="开箱即用行业后台套件在线体验">
          <div class="dc-suite-strip__head">
            开箱即用行业后台套件实机沙盒（账号 <code>admin</code> / <code>deckcore123</code> · 每 4 小时自动重置）
          </div>
          <div class="dc-suite-strip__grid">
            <a
              class="dc-suite-card"
              href="https://hub.plinth-lab.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="dc-suite-card__title">多后台统一权限总控台 (Hub) ↗</span>
              <span class="dc-suite-card__desc">多后台 SSO、双向 RBAC 权限同步与全链路审计</span>
            </a>
            <a
              class="dc-suite-card"
              href="https://ua.plinth-lab.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="dc-suite-card__title">套件 A：海外买量发行运营后台 ↗</span>
              <span class="dc-suite-card__desc">多渠道 ROI/素材报表、商品 SKU、VIP 留存与工单</span>
            </a>
            <a
              class="dc-suite-card"
              href="https://game.plinth-lab.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="dc-suite-card__title">套件 B：游戏 GM 与研发运营后台 ↗</span>
              <span class="dc-suite-card__desc">多服维护编排、邮件/CDK、热更配置与活动排期</span>
            </a>
          </div>
        </div>
      </div>

      <template v-else>
        <div v-if="!iframeLoaded" class="dc-embed-loading">
          正在连接真实在线后台（demo.plinth-lab.com）…
        </div>
        <iframe
          :key="`${activeEntry}-${reloadNonce}`"
          :src="iframeSrc"
          class="dc-embed-iframe"
          title="磐台 DeckCore 真实在线全栈演示后台"
          allow="clipboard-write"
          @load="iframeLoaded = true"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.dc-embed-shell {
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}

.dc-embed-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.dc-embed-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dc-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.dc-dot--red {
  background: #f87171;
}

.dc-dot--amber {
  background: #fbbf24;
}

.dc-dot--green {
  background: #34d399;
}

.dc-embed-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dc-embed-tab {
  padding: 5px 11px;
  border-radius: 7px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.dc-embed-tab--active {
  border-color: #0f766e;
  background: #0f766e;
  color: #ffffff;
}

.dc-embed-url {
  flex: 1 1 200px;
  min-width: 0;
  text-align: center;
}

.dc-embed-url code {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 3px 10px;
  border-radius: 6px;
  background: #eef2f6;
  color: #475569;
  font-size: 12px;
}

.dc-embed-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dc-embed-action-btn {
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 12.5px;
  cursor: pointer;
}

.dc-embed-open-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 7px;
  background: #0f766e;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
}

.dc-embed-open-btn:hover {
  background: #0d6962;
}

.dc-embed-stage {
  position: relative;
  width: 100%;
  height: 760px;
  background: #f2f5f5;
}

.dc-embed-stage--idle {
  height: auto;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 44px 24px;
  background: linear-gradient(145deg, #f8fafc 0%, #eef6f5 55%, #f5f3ff 100%);
}

.dc-launch-cover {
  max-width: 680px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.dc-launch-badge {
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(15, 118, 110, 0.1);
  color: #0f766e;
  font-size: 12px;
  font-weight: 600;
}

.dc-launch-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
}

.dc-launch-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: #475569;
}

.dc-launch-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 6px;
}

.dc-launch-primary {
  padding: 10px 20px;
  border: 0;
  border-radius: 9px;
  background: #0f766e;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.24);
}

.dc-launch-primary:hover {
  background: #0d6962;
}

.dc-launch-secondary {
  display: inline-flex;
  align-items: center;
  padding: 9px 16px;
  border-radius: 9px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.dc-launch-secondary:hover {
  border-color: #0f766e;
  color: #0f766e;
}

.dc-suite-strip {
  width: 100%;
  max-width: 820px;
  margin-top: 14px;
  padding-top: 16px;
  border-top: 1px dashed #cbd5e1;
}

.dc-suite-strip__head {
  font-size: 12.5px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 10px;
}

.dc-suite-strip__head code {
  padding: 1px 5px;
  border-radius: 4px;
  background: #e2e8f0;
  color: #0f172a;
  font-size: 12px;
}

.dc-suite-strip__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  text-align: left;
}

.dc-suite-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.dc-suite-card:hover {
  border-color: #0f766e;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.12);
  transform: translateY(-1px);
}

.dc-suite-card__title {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}

.dc-suite-card:hover .dc-suite-card__title {
  color: #0f766e;
}

.dc-suite-card__desc {
  font-size: 12px;
  line-height: 1.45;
  color: #64748b;
}

@media (max-width: 768px) {
  .dc-suite-strip__grid {
    grid-template-columns: 1fr;
  }
}

.dc-embed-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #475569;
  background: #f8fafc;
  z-index: 1;
}

.dc-embed-iframe {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: #ffffff;
}

@media (max-width: 768px) {
  .dc-embed-stage {
    height: 600px;
  }

  .dc-embed-url {
    display: none;
  }
}
</style>

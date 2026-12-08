<script setup lang="ts">
/**
 * DemoWorkbench
 * Full-width interactive console shell showcasing all 5 flagship DeckCore modules:
 * 1. 100k-row Excel Grid + 10k virtual selector + cascade + real range-chart modal
 * 2. Schema CRUD + Dynamic Extension Form (0-code JSON fields) + Structured Row sub-table
 * 3. AI Self-Service Data Export (knowledge hit -> read-only SQL -> taskd async export)
 * 4. Page Copilot Desktop Sidebar (Antigravity / Codex docked layout)
 * 5. Editable Feishu-style Knowledge Doc Center
 */
import { computed, onMounted, ref } from 'vue'
import '../../../../vendor/deckcore-ui/flowdesk-ui.css'
import { FdButton } from '../../../../vendor/deckcore-ui/flowdesk-ui.es.js'
import RealDeckCoreGridDemo from './RealDeckCoreGridDemo.vue'
import CrudExtensionSandbox from './CrudExtensionSandbox.vue'
import AiDataExportSandbox from './AiDataExportSandbox.vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import DocCenterSandbox from './DocCenterSandbox.vue'

type TabId = 'excel' | 'crud' | 'export' | 'copilot' | 'docs'
type WorkbenchSkin = 'light' | 'warm-ivory' | 'robin-feather' | 'robin-night' | 'obsidian-gold'

const activeTab = ref<TabId>('excel')
const activeSkin = ref<WorkbenchSkin>('light')

const skins: Array<{ id: WorkbenchSkin; label: string; dark?: boolean }> = [
  { id: 'light', label: '🌿 清雅青瓷' },
  { id: 'warm-ivory', label: '🪨 暖纸雅韵' },
  { id: 'robin-feather', label: '🕊️ 知更鸟 · 羽白星紫' },
  { id: 'robin-night', label: '🌌 知更鸟 · 夜幕星穹', dark: true },
  { id: 'obsidian-gold', label: '🖤 黑曜琥珀', dark: true },
]

const isDarkSkin = computed(() => Boolean(skins.find((s) => s.id === activeSkin.value)?.dark))

onMounted(() => {
  if (typeof window === 'undefined') {
    return
  }
  const params = new URLSearchParams(window.location.search)
  const skinParam = params.get('skin')
  if (skinParam === 'robin-light' || skinParam === 'robin-feather') {
    activeSkin.value = 'robin-feather'
  } else if (skinParam === 'robin-night' || skinParam === 'light' || skinParam === 'warm-ivory' || skinParam === 'obsidian-gold') {
    activeSkin.value = skinParam
  } else if (skinParam === 'celadon') {
    activeSkin.value = 'light'
  }
  const tabParam = params.get('tab')
  if (tabParam === 'excel' || tabParam === 'crud' || tabParam === 'export' || tabParam === 'copilot' || tabParam === 'docs') {
    activeTab.value = tabParam
  }
})

const tabs: Array<{ id: TabId; title: string; subtitle: string; badge: string }> = [
  {
    id: 'excel',
    title: '10 万行大表与 10 万项联动',
    subtitle: '10 万项真实 FdVirtualSelect · FdVirtualTreeSelect · 多列排序 · 灯箱预览 · 复制直贴 Excel',
    badge: '100K 行',
  },
  {
    id: 'crud',
    title: 'CRUD 与动态扩展表单',
    subtitle: '在线 0 代码加扩展字段 · 结构化明细子表 · 行内开关与批量操作',
    badge: '扩展表单',
  },
  {
    id: 'export',
    title: 'AI 自助数据导出',
    subtitle: '自然语言提需求 · 知识库口径命中 · 只读 SQL 预览 · taskd 异步流式导出',
    badge: 'AI 导数',
  },
  {
    id: 'copilot',
    title: 'AI 副驾驶侧边栏',
    subtitle: '桌面侧边栏多轮对话 · 敏感字段自动脱敏 · 支持大模型与自定义本地规则',
    badge: 'Copilot',
  },
  {
    id: 'docs',
    title: '类飞书知识文档中心',
    subtitle: '支持新建、实时编辑标题/提示块/正文/待办 · 版本留痕与权限打通',
    badge: '可编辑',
  },
]
</script>

<template>
  <div
    class="vp-raw dc-workbench-page"
    :data-fd-theme="activeSkin"
    :data-fd-theme-mode="isDarkSkin ? 'dark' : 'light'"
    data-fd-density="default"
    data-fd-radius="rounded"
  >
    <div class="dc-wb-notice" role="note">
      <span>
        以下组件与主题直接加载真实 <code>@plinth-lab/deckcore-ui</code> 运行时组件库与 <code>tokens.css</code>（14 套内置主题）；数据为前端静态沙盒。
      </span>
      <div class="dc-skin-switcher" role="group" aria-label="真实框架主题切换">
        <FdButton
          v-for="skin in skins"
          :key="skin.id"
          size="xs"
          :variant="activeSkin === skin.id ? 'primary' : 'default'"
          @click="activeSkin = skin.id"
        >
          {{ skin.label }}
        </FdButton>
      </div>
      <a href="https://demo.plinth-lab.com/" target="_blank" rel="noopener noreferrer">进入 100% 真实 PHP + Vue 3 全栈在线后台 (demo.plinth-lab.com) ↗</a>
    </div>
    <header class="dc-wb-hero">
      <div class="dc-wb-hero-copy">
        <span class="dc-eyebrow">Interactive Product Tour · 5 大旗舰模块真交互</span>
        <h1>磐台 DeckCore 全功能互动演示台</h1>
        <p>
          无需安装数据库，直接在浏览器内上手体验：10 万行大表与真实框选制图、0 代码动态扩展表单、AI 自助导数 + taskd 异步流式下载、桌面级 AI 副驾驶侧边栏，以及实时可编辑的类飞书知识库。
        </p>
      </div>
      <div class="dc-wb-hero-actions">
        <a class="dc-btn dc-btn--primary" href="https://demo.plinth-lab.com/" target="_blank" rel="noopener noreferrer">进入真实在线后台 (Demo) ↗</a>
        <a class="dc-btn" href="https://demo.plinth-lab.com/portal" target="_blank" rel="noopener noreferrer">多后台联邦 SSO 门户 ↗</a>
        <a class="dc-btn" href="/guide/quick-start">3 分钟本地部署</a>
      </div>
    </header>

    <nav class="dc-wb-tabs" aria-label="演示模块切换">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="dc-wb-tab"
        :class="{ 'dc-wb-tab--active': activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <div class="dc-wb-tab-head">
          <strong>{{ tab.title }}</strong>
          <span class="dc-badge dc-badge--accent">{{ tab.badge }}</span>
        </div>
        <span>{{ tab.subtitle }}</span>
      </button>
    </nav>

    <main class="dc-wb-stage">
      <ClientOnly v-if="activeTab === 'excel'">
        <RealDeckCoreGridDemo />
      </ClientOnly>
      <CrudExtensionSandbox v-else-if="activeTab === 'crud'" />
      <AiDataExportSandbox v-else-if="activeTab === 'export'" />
      <PageCopilotSandbox v-else-if="activeTab === 'copilot'" />
      <DocCenterSandbox v-else />
    </main>
  </div>
</template>

<style scoped>
/* 直接桥接真实框架 tokens.css (--fd-*)，零重复手写主题色 */
.dc-workbench-page {
  --dc-surface: var(--fd-bg-surface);
  --dc-surface-muted: var(--fd-bg-subtle);
  --dc-border: var(--fd-border-subtle);
  --dc-border-strong: var(--fd-border-default);
  --dc-text: var(--fd-text-primary);
  --dc-text-muted: var(--fd-text-muted);
  --dc-accent: var(--fd-primary);
  --dc-accent-soft: var(--fd-primary-soft);
  --dc-shadow-md: var(--fd-shadow-md);
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 24px 64px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border-radius: 16px;
  background: var(--fd-bg-canvas);
  color: var(--fd-text-primary);
  border: 1px solid var(--fd-border-subtle);
  transition: background 0.2s ease, color 0.2s ease;
}

.dc-skin-switcher {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.dc-wb-notice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 14px;
  padding: 0 4px 12px;
  border-bottom: 1px solid var(--dc-border);
  color: var(--dc-text-muted);
  font-size: 12px;
  line-height: 1.7;
}

.dc-wb-notice a {
  color: var(--dc-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.dc-wb-hero {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  padding: 22px 24px;
  border-radius: 16px;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
}

.dc-wb-hero-copy {
  max-width: 780px;
}

.dc-wb-hero-copy h1 {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 800;
  line-height: 1.25;
  color: var(--dc-text);
}

.dc-wb-hero-copy p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-wb-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dc-wb-tabs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}

.dc-wb-tab {
  text-align: left;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.15s ease;
}

.dc-wb-tab:hover {
  border-color: var(--dc-border-strong);
  transform: translateY(-1px);
}

.dc-wb-tab--active {
  border-color: var(--dc-accent);
  background: var(--dc-accent-soft);
}

.dc-wb-tab-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

.dc-wb-tab strong {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-wb-tab > span {
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--dc-text-muted);
}

.dc-wb-stage {
  min-height: 480px;
}

@media (max-width: 1120px) {
  .dc-wb-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .dc-wb-tabs {
    grid-template-columns: 1fr;
  }
}
</style>

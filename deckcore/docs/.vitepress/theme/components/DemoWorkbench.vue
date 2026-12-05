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
import { onMounted, ref } from 'vue'
import ExcelGridSandbox from './ExcelGridSandbox.vue'
import CrudExtensionSandbox from './CrudExtensionSandbox.vue'
import AiDataExportSandbox from './AiDataExportSandbox.vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import DocCenterSandbox from './DocCenterSandbox.vue'

type TabId = 'excel' | 'crud' | 'export' | 'copilot' | 'docs'
type WorkbenchSkin = 'default' | 'celadon' | 'robin-light' | 'robin-night'

const activeTab = ref<TabId>('excel')
const activeSkin = ref<WorkbenchSkin>('default')

const skins: Array<{ id: WorkbenchSkin; label: string }> = [
  { id: 'default', label: '🪨 磐石琥珀' },
  { id: 'celadon', label: '🌿 清雅青瓷（框架默认）' },
  { id: 'robin-light', label: '🕊️ 知更鸟 · 羽白星紫' },
  { id: 'robin-night', label: '🌌 知更鸟 · 夜幕星穹' },
]

onMounted(() => {
  if (typeof window === 'undefined') {
    return
  }
  const params = new URLSearchParams(window.location.search)
  const skinParam = params.get('skin')
  if (skinParam === 'robin-light' || skinParam === 'robin-night' || skinParam === 'celadon' || skinParam === 'default') {
    activeSkin.value = skinParam
  }
  const tabParam = params.get('tab')
  if (tabParam === 'excel' || tabParam === 'crud' || tabParam === 'export' || tabParam === 'copilot' || tabParam === 'docs') {
    activeTab.value = tabParam
  }
})

const tabs: Array<{ id: TabId; title: string; subtitle: string; badge: string }> = [
  {
    id: 'excel',
    title: '10 万行大表与万级联动',
    subtitle: '10k 虚拟搜索 · 大区→渠道联动 · 多列排序 · 真框选图表弹窗 · 图片/视频列',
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
  <div class="vp-raw dc-workbench-page" :class="`dc-skin--${activeSkin}`">
    <div class="dc-wb-notice" role="note">
      <span>
        纯静态浏览器交互沙盒：10 万行表格、框选、排序、表单与文档均在前端真实运行；AI 与导数进度为流程模拟。
      </span>
      <div class="dc-skin-switcher" role="group" aria-label="演示台主题配色">
        <button
          v-for="skin in skins"
          :key="skin.id"
          type="button"
          class="dc-skin-pill"
          :class="{ 'dc-skin-pill--on': activeSkin === skin.id }"
          @click="activeSkin = skin.id"
        >
          {{ skin.label }}
        </button>
      </div>
      <a href="/guide/quick-start">体验真数据库与登录，请前往快速开始 →</a>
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
        <a class="dc-btn dc-btn--primary" href="/guide/quick-start">3 分钟部署完整真后端</a>
        <a class="dc-btn" href="/guide/frameworks">查看多框架接入指南</a>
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
      <ExcelGridSandbox v-if="activeTab === 'excel'" />
      <CrudExtensionSandbox v-else-if="activeTab === 'crud'" />
      <AiDataExportSandbox v-else-if="activeTab === 'export'" />
      <PageCopilotSandbox v-else-if="activeTab === 'copilot'" />
      <DocCenterSandbox v-else />
    </main>
  </div>
</template>

<style scoped>
.dc-workbench-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 24px 64px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border-radius: 20px;
  transition: background 0.25s ease, color 0.25s ease;
}

/* 框架内置默认主题：清雅青瓷（同步 packages/vue-runtime/src/theme/themePresets.ts light） */
.dc-skin--celadon {
  --dc-surface: #ffffff;
  --dc-surface-muted: #f2f5f5;
  --dc-border: #dce4e4;
  --dc-border-strong: #c2d0d0;
  --dc-text: #1f2937;
  --dc-text-muted: #52606d;
  --dc-accent: #0f766e;
  --dc-accent-soft: rgba(15, 118, 110, 0.12);
  --dc-shadow-md: 0 8px 24px rgba(15, 23, 42, 0.1);
  background: #f2f5f5;
  color: var(--dc-text);
  border: 1px solid #dce4e4;
}

/* 知更鸟 · 羽白星紫金（灵感：羽白珍珠 + 柔雾丁香紫 + 星穹天蓝 + 香槟鎏金） */
.dc-skin--robin-light {
  --dc-surface: #ffffff;
  --dc-surface-muted: #f5f2ff;
  --dc-border: #e5defa;
  --dc-border-strong: #c8b8f5;
  --dc-text: #1e1b4b;
  --dc-text-muted: #5b5478;
  --dc-accent: #7c3aed;
  --dc-accent-soft: rgba(124, 58, 237, 0.13);
  --dc-shadow-md: 0 12px 32px rgba(76, 29, 149, 0.12);
  background:
    radial-gradient(circle at 8% 0%, rgba(167, 139, 250, 0.18), transparent 42%),
    radial-gradient(circle at 92% 6%, rgba(234, 179, 8, 0.16), transparent 38%),
    linear-gradient(180deg, #faf8ff 0%, #f4f1ff 100%);
  color: var(--dc-text);
  border: 1px solid #e5defa;
}

/* 知更鸟 · 夜幕星穹（深靛夜空 + 柔紫星光 + 香槟金点缀） */
.dc-skin--robin-night {
  --dc-surface: #161433;
  --dc-surface-muted: #1f1c47;
  --dc-border: #2e2963;
  --dc-border-strong: #463f8c;
  --dc-text: #f5f3ff;
  --dc-text-muted: #b8b2d8;
  --dc-accent: #c084fc;
  --dc-accent-soft: rgba(192, 132, 252, 0.2);
  --dc-shadow-md: 0 16px 36px rgba(9, 7, 26, 0.45);
  background:
    radial-gradient(circle at 12% 0%, rgba(168, 85, 247, 0.24), transparent 44%),
    radial-gradient(circle at 90% 8%, rgba(250, 204, 21, 0.14), transparent 36%),
    linear-gradient(180deg, #0f0d24 0%, #151230 100%);
  color: var(--dc-text);
  border: 1px solid #2e2963;
}

.dc-skin-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.dc-skin-pill {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--dc-border-strong);
  background: var(--dc-surface);
  color: var(--dc-text);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dc-skin-pill:hover {
  border-color: var(--dc-accent);
  color: var(--dc-accent);
}

.dc-skin-pill--on {
  border-color: var(--dc-accent);
  background: var(--dc-accent);
  color: #ffffff;
}

.dc-skin-pill--on:hover {
  border-color: var(--dc-accent);
  background: var(--dc-accent);
  color: #ffffff;
  opacity: 0.9;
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

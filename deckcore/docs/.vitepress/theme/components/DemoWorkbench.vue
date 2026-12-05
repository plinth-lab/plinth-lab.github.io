<script setup lang="ts">
/**
 * DemoWorkbench
 * Full-width interactive console shell for the /demo page, allowing visitors to
 * test all four flagship DeckCore capabilities in one cohesive enterprise workspace.
 */
import { ref } from 'vue'
import ExcelGridSandbox from './ExcelGridSandbox.vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import DocCenterSandbox from './DocCenterSandbox.vue'
import ThemePreviewSandbox from './ThemePreviewSandbox.vue'

type TabId = 'excel' | 'copilot' | 'docs' | 'theme'

const activeTab = ref<TabId>('excel')

const tabs: Array<{ id: TabId; title: string; subtitle: string; badge: string }> = [
  { id: 'excel', title: '类 Excel 30,000 行虚拟网格', subtitle: 'TypedArray 毫秒多列排序 · 表头首列冻结 · 一键复制与 CSV 导出', badge: '30K 行' },
  { id: 'copilot', title: 'AI 辅助分析（Page Copilot）', subtitle: '入模前自动脱敏 · z-score 统计信号 · LLM / 零 LLM 双模式', badge: 'AI 归因' },
  { id: 'docs', title: '类飞书内嵌知识文档中心', subtitle: '与报表指标同壳协作 · 实时编辑 · 权限隔离与审计留痕', badge: '知识库' },
  { id: 'theme', title: '商业主题工坊与 WeakMap 隔离', subtitle: '同屏双容器独立主题与密度对比 · 亮暗高对比度', badge: '双容器' },
]
</script>

<template>
  <div class="vp-raw dc-workbench-page">
    <header class="dc-wb-hero">
      <div class="dc-wb-hero-copy">
        <span class="dc-eyebrow">Interactive Product Tour · 零后端真交互</span>
        <h1>磐台 DeckCore 全功能互动演示工作台</h1>
        <p>
          无需注册或配置数据库，直接在浏览器内体验 30,000 行高密度虚拟网格、带隐私脱敏的 Page Copilot AI 辅助分析、类飞书内嵌文档中心，以及多容器主题隔离。
        </p>
      </div>
      <div class="dc-wb-hero-actions">
        <a class="dc-btn dc-btn--primary" href="/guide/quick-start">3 分钟部署完整真后端</a>
        <a class="dc-btn" href="/guide/architecture">阅读架构与安全文档</a>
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
      <PageCopilotSandbox v-else-if="activeTab === 'copilot'" />
      <DocCenterSandbox v-else-if="activeTab === 'docs'" />
      <ThemePreviewSandbox v-else />
    </main>
  </div>
</template>

<style scoped>
.dc-workbench-page {
  max-width: 1240px;
  margin: 0 auto;
  padding: 28px 24px 64px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dc-wb-hero {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  padding: 24px;
  border-radius: 16px;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
}

.dc-wb-hero-copy {
  max-width: 760px;
}

.dc-wb-hero-copy h1 {
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 800;
  line-height: 1.25;
  color: var(--dc-text);
}

.dc-wb-hero-copy p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-wb-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dc-wb-hero-actions a {
  text-decoration: none;
}

.dc-wb-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.dc-wb-tab {
  text-align: left;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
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
  gap: 8px;
}

.dc-wb-tab strong {
  font-size: 14px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-wb-tab > span {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dc-text-muted);
}

.dc-wb-stage {
  min-height: 460px;
}

@media (max-width: 1024px) {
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

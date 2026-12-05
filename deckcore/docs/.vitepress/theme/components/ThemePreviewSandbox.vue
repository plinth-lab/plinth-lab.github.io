<script setup lang="ts">
/**
 * ThemePreviewSandbox
 * Interactive zero-backend demonstration of DeckCore's semantic design tokens,
 * multi-container theme isolation, and three-level information density presets.
 */
import { computed, ref } from 'vue'

interface ThemePreset {
  id: string
  name: string
  tag: string
  bg: string
  panel: string
  border: string
  text: string
  muted: string
  accent: string
  accentSoft: string
}

const presets: ThemePreset[] = [
  {
    id: 'plinth-amber',
    name: '磐石琥珀',
    tag: '品牌默认',
    bg: '#f8fafc',
    panel: '#ffffff',
    border: '#e2e8f0',
    text: '#0f172a',
    muted: '#475569',
    accent: '#b45309',
    accentSoft: 'rgba(217, 119, 6, 0.12)',
  },
  {
    id: 'slate-precision',
    name: '精密岩灰',
    tag: '金融运维',
    bg: '#f1f5f9',
    panel: '#ffffff',
    border: '#cbd5e1',
    text: '#0f172a',
    muted: '#475569',
    accent: '#0369a1',
    accentSoft: 'rgba(3, 105, 161, 0.12)',
  },
  {
    id: 'obsidian-pro',
    name: '极夜黑曜',
    tag: '暗色高密',
    bg: '#0b1120',
    panel: '#111827',
    border: '#1f2937',
    text: '#f8fafc',
    muted: '#94a3b8',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
  },
  {
    id: 'emerald-ops',
    name: '森翠监控',
    tag: '大屏值守',
    bg: '#061311',
    panel: '#0c1f1c',
    border: '#193832',
    text: '#ecfdf5',
    muted: '#86b5aa',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
  },
]

type DensityMode = 'compact' | 'comfortable' | 'spacious'

const activePresetId = ref<string>('plinth-amber')
const density = ref<DensityMode>('compact')

const activePreset = computed(() => {
  return presets.find((item) => item.id === activePresetId.value) || presets[0]
})

const containerStyle = computed(() => {
  const p = activePreset.value
  const pad = density.value === 'compact' ? '8px 12px' : density.value === 'comfortable' ? '12px 16px' : '16px 20px'
  const rowPad = density.value === 'compact' ? '6px 10px' : density.value === 'comfortable' ? '10px 12px' : '14px 14px'

  return {
    '--pv-bg': p.bg,
    '--pv-panel': p.panel,
    '--pv-border': p.border,
    '--pv-text': p.text,
    '--pv-muted': p.muted,
    '--pv-accent': p.accent,
    '--pv-accent-soft': p.accentSoft,
    '--pv-pad': pad,
    '--pv-row-pad': rowPad,
  }
})

const sampleNodes = [
  { node: 'hub-prod-cn', auth: 'OIDC + 飞书', latency: '18 ms', status: '健康' },
  { node: 'spoke-billing', auth: '联邦换票', latency: '24 ms', status: '健康' },
  { node: 'spoke-analytics', auth: '内置 RBAC', latency: '31 ms', status: '只读护栏' },
]
</script>

<template>
  <div class="dc-card dc-theme-sandbox">
    <div class="dc-sandbox-toolbar">
      <div class="dc-toolbar-group">
        <span class="dc-toolbar-label">商业主题预设</span>
        <button
          v-for="item in presets"
          :key="item.id"
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': activePresetId === item.id }"
          @click="activePresetId = item.id"
        >
          <span class="dc-swatch" :style="{ background: item.accent }" />
          {{ item.name }}
        </button>
      </div>

      <div class="dc-toolbar-group">
        <span class="dc-toolbar-label">信息密度</span>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': density === 'compact' }"
          @click="density = 'compact'"
        >
          高密紧凑
        </button>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': density === 'comfortable' }"
          @click="density = 'comfortable'"
        >
          标准舒适
        </button>
        <button
          type="button"
          class="dc-btn"
          :class="{ 'dc-btn--active': density === 'spacious' }"
          @click="density = 'spacious'"
        >
          舒展大屏
        </button>
      </div>
    </div>

    <div class="dc-preview-stage" :style="containerStyle">
      <div class="dc-preview-header">
        <div>
          <div class="dc-preview-title">磐台 DeckCore · 联邦节点监控台</div>
          <div class="dc-preview-sub">
            WeakMap 容器隔离演示 · 当前预设：{{ activePreset.name }}（{{ activePreset.tag }}）
          </div>
        </div>
        <span class="dc-preview-pill">License: Enterprise</span>
      </div>

      <div class="dc-preview-kpis">
        <div class="dc-preview-kpi">
          <span>在线租户</span>
          <strong>128</strong>
        </div>
        <div class="dc-preview-kpi">
          <span>今日审计事件</span>
          <strong>48,920</strong>
        </div>
        <div class="dc-preview-kpi">
          <span>Copilot 分析耗时</span>
          <strong>1.14 s</strong>
        </div>
      </div>

      <table class="dc-preview-table">
        <thead>
          <tr>
            <th>联邦节点</th>
            <th>身份模式</th>
            <th>P95 延迟</th>
            <th>运行状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in sampleNodes" :key="row.node">
            <td><code>{{ row.node }}</code></td>
            <td>{{ row.auth }}</td>
            <td>{{ row.latency }}</td>
            <td><span class="dc-preview-pill">{{ row.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.dc-theme-sandbox {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dc-sandbox-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}

.dc-toolbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dc-toolbar-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--dc-text-muted);
  margin-right: 4px;
}

.dc-swatch {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  display: inline-block;
}

.dc-preview-stage {
  background: var(--pv-bg);
  color: var(--pv-text);
  border: 1px solid var(--pv-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.dc-preview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}

.dc-preview-title {
  font-size: 15px;
  font-weight: 700;
}

.dc-preview-sub {
  font-size: 12px;
  color: var(--pv-muted);
  margin-top: 2px;
}

.dc-preview-pill {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--pv-accent-soft);
  color: var(--pv-accent);
}

.dc-preview-kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.dc-preview-kpi {
  background: var(--pv-panel);
  border: 1px solid var(--pv-border);
  border-radius: 10px;
  padding: var(--pv-pad);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dc-preview-kpi span {
  font-size: 12px;
  color: var(--pv-muted);
}

.dc-preview-kpi strong {
  font-size: 18px;
  color: var(--pv-text);
}

.dc-preview-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--pv-panel);
  border: 1px solid var(--pv-border);
  border-radius: 10px;
  overflow: hidden;
  font-size: 13px;
  margin: 0;
}

.dc-preview-table th,
.dc-preview-table td {
  padding: var(--pv-row-pad);
  text-align: left;
  border-bottom: 1px solid var(--pv-border);
  color: var(--pv-text);
}

.dc-preview-table th {
  font-size: 12px;
  color: var(--pv-muted);
}

.dc-preview-table tbody tr:last-child td {
  border-bottom: none;
}

@media (max-width: 640px) {
  .dc-preview-kpis {
    grid-template-columns: 1fr;
  }
}
</style>

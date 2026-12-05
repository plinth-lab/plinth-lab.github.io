<script setup lang="ts">
/**
 * ThemePreviewSandbox
 * Side-by-side dual-container demonstration of DeckCore's WeakMap multi-container
 * theme isolation and three-level information density presets, wrapped in vp-raw
 * so VitePress markdown table styles never leak into dark/light previews.
 */
import { computed, ref } from 'vue'

interface ThemePreset {
  id: string
  name: string
  tag: string
  bg: string
  panel: string
  panelAlt: string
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
    tag: '亮色品牌',
    bg: '#f8fafc',
    panel: '#ffffff',
    panelAlt: '#f1f5f9',
    border: '#e2e8f0',
    text: '#0f172a',
    muted: '#475569',
    accent: '#b45309',
    accentSoft: 'rgba(217, 119, 6, 0.14)',
  },
  {
    id: 'slate-precision',
    name: '精密岩灰',
    tag: '金融亮色',
    bg: '#f1f5f9',
    panel: '#ffffff',
    panelAlt: '#e2e8f0',
    border: '#cbd5e1',
    text: '#0f172a',
    muted: '#475569',
    accent: '#0369a1',
    accentSoft: 'rgba(3, 105, 161, 0.14)',
  },
  {
    id: 'obsidian-pro',
    name: '极夜黑曜',
    tag: '暗色高密',
    bg: '#0b1120',
    panel: '#111827',
    panelAlt: '#1e293b',
    border: '#243045',
    text: '#f8fafc',
    muted: '#94a3b8',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.18)',
  },
  {
    id: 'emerald-ops',
    name: '森翠监控',
    tag: '暗色大屏',
    bg: '#061311',
    panel: '#0d221f',
    panelAlt: '#14332e',
    border: '#1d443e',
    text: '#ecfdf5',
    muted: '#86b5aa',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.18)',
  },
  {
    id: 'robin-feather',
    name: '🕊️ 知更鸟·羽白星紫',
    tag: '星穹特调',
    bg: '#faf8ff',
    panel: '#ffffff',
    panelAlt: '#f3efff',
    border: '#dfd5fb',
    text: '#1e1b4b',
    muted: '#5b5478',
    accent: '#7c3aed',
    accentSoft: 'rgba(124, 58, 237, 0.14)',
  },
]

type DensityMode = 'compact' | 'comfortable' | 'spacious'

const leftTheme = ref<string>('plinth-amber')
const leftDensity = ref<DensityMode>('compact')
const rightTheme = ref<string>('obsidian-pro')
const rightDensity = ref<DensityMode>('comfortable')

function styleFor(presetId: string, density: DensityMode) {
  const p = presets.find((item) => item.id === presetId) || presets[0]
  const pad = density === 'compact' ? '8px 10px' : density === 'comfortable' ? '12px 14px' : '15px 16px'
  const rowPad = density === 'compact' ? '7px 10px' : density === 'comfortable' ? '10px 12px' : '13px 14px'
  return {
    '--pv-bg': p.bg,
    '--pv-panel': p.panel,
    '--pv-panel-alt': p.panelAlt,
    '--pv-border': p.border,
    '--pv-text': p.text,
    '--pv-muted': p.muted,
    '--pv-accent': p.accent,
    '--pv-accent-soft': p.accentSoft,
    '--pv-pad': pad,
    '--pv-row-pad': rowPad,
  }
}

const leftStyle = computed(() => styleFor(leftTheme.value, leftDensity.value))
const rightStyle = computed(() => styleFor(rightTheme.value, rightDensity.value))

const sampleNodes = [
  { node: 'hub-prod-cn', auth: 'OIDC + 飞书', latency: '18 ms', status: '健康' },
  { node: 'spoke-billing', auth: '联邦换票', latency: '24 ms', status: '健康' },
  { node: 'spoke-analytics', auth: '只读护栏', latency: '31 ms', status: '受控' },
]
</script>

<template>
  <div class="vp-raw dc-dual-theme">
    <div class="dc-dual-stage">
      <div class="dc-container-col">
        <div class="dc-mini-controls">
          <span class="dc-ctl-title">容器 A（主业务后台）</span>
          <div class="dc-btn-row">
            <button
              v-for="item in presets"
              :key="'L-' + item.id"
              type="button"
              class="dc-btn"
              :class="{ 'dc-btn--active': leftTheme === item.id }"
              @click="leftTheme = item.id"
            >
              <span class="dc-swatch" :style="{ background: item.accent }" />
              {{ item.name }}
            </button>
          </div>
          <div class="dc-btn-row">
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': leftDensity === 'compact' }" @click="leftDensity = 'compact'">紧凑</button>
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': leftDensity === 'comfortable' }" @click="leftDensity = 'comfortable'">标准</button>
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': leftDensity === 'spacious' }" @click="leftDensity = 'spacious'">舒展</button>
          </div>
        </div>

        <div class="dc-stage-card" :style="leftStyle">
          <div class="dc-stage-head">
            <div>
              <div class="dc-stage-title">磐台 · 主运营台</div>
              <div class="dc-stage-sub">WeakMap 独立作用域 #A</div>
            </div>
            <span class="dc-stage-pill">Pro License</span>
          </div>

          <div class="dc-stage-kpis">
            <div class="dc-stage-kpi"><span>在线租户</span><strong>128</strong></div>
            <div class="dc-stage-kpi"><span>审计事件</span><strong>48,920</strong></div>
          </div>

          <div class="dc-stage-grid">
            <div class="dc-stage-row dc-stage-row--head">
              <div>联邦节点</div>
              <div>身份模式</div>
              <div>P95</div>
              <div>状态</div>
            </div>
            <div v-for="row in sampleNodes" :key="'LA-' + row.node" class="dc-stage-row">
              <div class="dc-stage-code">{{ row.node }}</div>
              <div>{{ row.auth }}</div>
              <div>{{ row.latency }}</div>
              <div><span class="dc-stage-pill">{{ row.status }}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="dc-container-col">
        <div class="dc-mini-controls">
          <span class="dc-ctl-title">容器 B（同页嵌入监控子台）</span>
          <div class="dc-btn-row">
            <button
              v-for="item in presets"
              :key="'R-' + item.id"
              type="button"
              class="dc-btn"
              :class="{ 'dc-btn--active': rightTheme === item.id }"
              @click="rightTheme = item.id"
            >
              <span class="dc-swatch" :style="{ background: item.accent }" />
              {{ item.name }}
            </button>
          </div>
          <div class="dc-btn-row">
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': rightDensity === 'compact' }" @click="rightDensity = 'compact'">紧凑</button>
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': rightDensity === 'comfortable' }" @click="rightDensity = 'comfortable'">标准</button>
            <button type="button" class="dc-btn" :class="{ 'dc-btn--active': rightDensity === 'spacious' }" @click="rightDensity = 'spacious'">舒展</button>
          </div>
        </div>

        <div class="dc-stage-card" :style="rightStyle">
          <div class="dc-stage-head">
            <div>
              <div class="dc-stage-title">磐台 · 值守监控大屏</div>
              <div class="dc-stage-sub">WeakMap 独立作用域 #B（互不串扰）</div>
            </div>
            <span class="dc-stage-pill">Enterprise</span>
          </div>

          <div class="dc-stage-kpis">
            <div class="dc-stage-kpi"><span>Copilot 耗时</span><strong>1.14 s</strong></div>
            <div class="dc-stage-kpi"><span>拦截跨站写</span><strong>0 漏放</strong></div>
          </div>

          <div class="dc-stage-grid">
            <div class="dc-stage-row dc-stage-row--head">
              <div>联邦节点</div>
              <div>身份模式</div>
              <div>P95</div>
              <div>状态</div>
            </div>
            <div v-for="row in sampleNodes" :key="'RB-' + row.node" class="dc-stage-row">
              <div class="dc-stage-code">{{ row.node }}</div>
              <div>{{ row.auth }}</div>
              <div>{{ row.latency }}</div>
              <div><span class="dc-stage-pill">{{ row.status }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dc-dual-stage {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.dc-container-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-mini-controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dc-ctl-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dc-swatch {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  display: inline-block;
}

.dc-stage-card {
  background: var(--pv-bg);
  color: var(--pv-text);
  border: 1px solid var(--pv-border);
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.dc-stage-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.dc-stage-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--pv-text);
}

.dc-stage-sub {
  font-size: 12px;
  color: var(--pv-muted);
  margin-top: 2px;
}

.dc-stage-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--pv-accent-soft);
  color: var(--pv-accent);
}

.dc-stage-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dc-stage-kpi {
  background: var(--pv-panel);
  border: 1px solid var(--pv-border);
  border-radius: 10px;
  padding: var(--pv-pad);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dc-stage-kpi span {
  font-size: 12px;
  color: var(--pv-muted);
}

.dc-stage-kpi strong {
  font-size: 19px;
  font-weight: 800;
  color: var(--pv-text);
}

.dc-stage-grid {
  background: var(--pv-panel);
  border: 1px solid var(--pv-border);
  border-radius: 10px;
  overflow: hidden;
}

.dc-stage-row {
  display: grid;
  grid-template-columns: 1.4fr 1.1fr 0.7fr 0.8fr;
  align-items: center;
  padding: var(--pv-row-pad);
  border-bottom: 1px solid var(--pv-border);
  font-size: 12.5px;
  color: var(--pv-text);
}

.dc-stage-row:last-child {
  border-bottom: none;
}

.dc-stage-row--head {
  background: var(--pv-panel-alt);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--pv-muted);
}

.dc-stage-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--pv-accent);
  font-weight: 600;
}

@media (max-width: 900px) {
  .dc-dual-stage {
    grid-template-columns: 1fr;
  }
}
</style>

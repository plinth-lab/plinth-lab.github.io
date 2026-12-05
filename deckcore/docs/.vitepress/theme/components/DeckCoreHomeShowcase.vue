<script setup lang="ts">
/**
 * DeckCoreHomeShowcase
 * High-impact commercial landing sections wrapped in vp-raw:
 * - Engineering metrics strip
 * - Interactive live highlight preview right on the homepage
 * - Competitive comparison vs Filament / Retool / Amis / custom admin
 * - Dual delivery editions & 6 production pillars & edition matrix
 */
import { ref } from 'vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import ExcelGridSandbox from './ExcelGridSandbox.vue'

const previewTab = ref<'excel' | 'copilot'>('excel')

const metrics = [
  { value: 'PHP 7.2 – 8.5', label: '零框架内核跨代兼容', detail: 'Laravel 10–12 · ThinkPHP 5/8 · PSR-7 · 原生 SAPI' },
  { value: '30,000 行 ~20ms', label: '类 Excel 高密度虚拟网格', detail: 'TypedArray 多列排序 · 表头图钉冻结 · 一键复制导出' },
  { value: '356+ 行为断言', label: '金融级安全与授权门禁', detail: '289 条写安全断言 + 67 条 Ed25519/Copilot 商业断言' },
  { value: '3 库 + 协程隔离', label: 'MySQL 5.6 / PG / SQLite', detail: 'PHP 8.1+ Fiber WeakMap & Swoole 协程防串租户' },
]

const comparisons = [
  {
    dim: '定位与适用边界',
    deckcore: '生产级多框架中后台统一底座 + 高密数据台 + 内嵌文档 + 受控 AI',
    filament: '绑定 Laravel + Livewire 单框架后台',
    lowcode: '拖拽低代码 / BI 独立工具，难融入自有代码与权限',
  },
  {
    dim: '老项目渐进迁移',
    deckcore: '零框架 Core 内核 + Hub-Spoke 多后台联邦换票，老项目零重写接入',
    filament: '仅支持新版 Laravel，存量 ThinkPHP / 多后台难统一',
    lowcode: '需要双套账号与权限同步，维护割裂',
  },
  {
    dim: '大数据高密度网格',
    deckcore: '3 万行毫秒级多列排序 + 首列冻结 + 无 COUNT(*) 分页 + 流式取消',
    filament: '传统服务端分页表格，大表交互偏重',
    lowcode: '前端万行渲染易卡顿，定制交互受限',
  },
  {
    dim: 'AI 辅助分析与安全',
    deckcore: 'Page Copilot 入模前自动脱敏 + 确定性统计信号 + 零 LLM 降级 + 审计留痕',
    filament: '无原生页面级 AI 归因与脱敏护栏',
    lowcode: '多为开放式 SQL/聊天，缺少行级 DataScope 强制约束',
  },
  {
    dim: '私有化与商业授权',
    deckcore: 'Ed25519 离线 License（零外网），支持 Docker 直用与 SDK 二开双形态',
    filament: '开源插件生态，无内置离线商业授权与加密交付底座',
    lowcode: 'SaaS 订阅或重型私有化集群，二次开发受黑盒限制',
  },
]

const pillars = [
  {
    tag: 'Identity & Federation',
    title: '四模式统一登录 + Hub-Spoke 联邦',
    summary: '一套内核承接外接身份、内置+飞书 OIDC、纯密码与飞书内嵌登录，跨业务后台单点换票。',
    bullets: ['拒绝优先（Deny-First）节点级 RBAC 与行级 DataScope', 'WriteOriginGuard 统一拦截跨站 CSRF 写请求', '老业务零重写渐进式纳入统一治理'],
  },
  {
    tag: 'Compliance & Audit',
    title: 'Append-Only 审计与 SIEM 导出',
    summary: '权限变更与审计记录同事务提交，内置 30 天最小留存与动态 Legal Hold 法律保全。',
    bullets: ['敏感字段自动脱敏与前后 Diff 自动追踪', '/audit/export NDJSON 流式导出对接 SIEM', '统一 Trace ID 与 no-store 安全响应头'],
  },
  {
    tag: 'Data Grid & Docs',
    title: '类 Excel 网格 + 类飞书知识文档',
    summary: '把高频数据核对、指标口径规范与故障 SOP 融在同一套界面内，告别多系统来回切。',
    bullets: ['30,000 行虚拟滚动、表头冻结与一键 CSV/Excel 导出', 'TipTap 富文档编辑器 + 权限隔离知识库目录', 'src/ui 与 src/theme 零反向依赖业务'],
  },
  {
    tag: 'AI Copilot & BI 2.5',
    title: 'Page Copilot + 受控语义 BI 2.5',
    summary: '基于当前页上下文自动剥离 PII/Token，先算统计信号再交由模型归因，无 LLM 自动降级。',
    bullets: ['z-score 离群点、头部集中度与环比变化率预计算', 'ReadOnlySqlGuard 硬禁写语句并强加行数上限', '14 个 BI 端点 + 带不可变数据范围的只读分享'],
  },
  {
    tag: 'Multi-Tenant',
    title: '协程级多租户强隔离',
    summary: 'TenantScopedResourceFactory 默认封闭，查询与写入强制 tenant_id，跨租户直接 403。',
    bullets: ['PHP 8.1+ Fiber WeakMap 与 Swoole 协程上下文隔离', '租户配额校验与域名防抢占保护', 'CI 矩阵覆盖并发 Fiber 交错压力验证'],
  },
  {
    tag: 'Commercial Ready',
    title: 'Ed25519 离线商业授权',
    summary: '零外网依赖的 DC1 非对称离线 License Key，自动兼容 ext-sodium 与 OpenSSL Ed25519。',
    bullets: ['按档位、泛域名、实例 ID、席位与模块开关精细授权', 'iat/nbf 时钟校验、宽限期与 fail-closed 降级', '直接用版 Docker 与完全壳 SDK 双轨交付'],
  },
]
</script>

<template>
  <div class="vp-raw dc-home">
    <section class="dc-section dc-metrics-wrap">
      <div class="dc-metrics-grid">
        <div v-for="item in metrics" :key="item.label" class="dc-card dc-metric-card">
          <div class="dc-metric-value">{{ item.value }}</div>
          <div class="dc-metric-label">{{ item.label }}</div>
          <div class="dc-metric-detail">{{ item.detail }}</div>
        </div>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head dc-live-head">
        <div>
          <span class="dc-eyebrow">Live Preview · 直接动手试</span>
          <h2 class="dc-section-title">先看真家伙：30,000 行秒排网格 &amp; AI 辅助分析</h2>
          <p class="dc-section-desc">
            下方为真实可交互组件（非静态图片），点击排序、筛选、切换 AI 分析模式立即体验。
          </p>
        </div>
        <div class="dc-live-switch">
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'excel' }"
            @click="previewTab = 'excel'"
          >
            📊 30,000 行虚拟网格
          </button>
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'copilot' }"
            @click="previewTab = 'copilot'"
          >
            ✨ Page Copilot AI 分析
          </button>
          <a class="dc-btn dc-btn--primary" href="/demo">打开完整 4 模块演示台 →</a>
        </div>
      </div>

      <ExcelGridSandbox v-if="previewTab === 'excel'" />
      <PageCopilotSandbox v-else />
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Why DeckCore</span>
        <h2 class="dc-section-title">为什么选择磐台，而不是拼装多个开源框架？</h2>
        <p class="dc-section-desc">
          聚焦真实生产级高并发数据运营台，解决多框架存量治理、大表性能瓶颈与受控 AI 落地三大痛点。
        </p>
      </div>

      <div class="dc-table-wrap">
        <div class="dc-cmp-grid">
          <div class="dc-cmp-row dc-cmp-row--head">
            <div>对比维度</div>
            <div class="dc-cmp-hl">磐台 Plinth DeckCore</div>
            <div>传统单框架后台（如 Filament）</div>
            <div>低代码 / 独立 BI（如 Retool / Amis）</div>
          </div>
          <div v-for="row in comparisons" :key="row.dim" class="dc-cmp-row">
            <div class="dc-cmp-dim">{{ row.dim }}</div>
            <div class="dc-cmp-hl">{{ row.deckcore }}</div>
            <div>{{ row.filament }}</div>
            <div>{{ row.lowcode }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Core Capabilities</span>
        <h2 class="dc-section-title">六大生产级工程底座</h2>
        <p class="dc-section-desc">
          每个模块均提供完整接入文档与 PHP 7.2 / 8.5 双版本自动化验证脚本。
        </p>
      </div>

      <div class="dc-pillars-grid">
        <article v-for="pillar in pillars" :key="pillar.title" class="dc-card dc-pillar-card">
          <span class="dc-badge">{{ pillar.tag }}</span>
          <h3>{{ pillar.title }}</h3>
          <p>{{ pillar.summary }}</p>
          <ul>
            <li v-for="point in pillar.bullets" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Dual Delivery &amp; Editions</span>
        <h2 class="dc-section-title">双产品形态与商业版本矩阵</h2>
        <p class="dc-section-desc">
          支持 **直接用版（Turnkey Docker 私有部署）** 与 **完全壳二开版（Composer + npm SDK）** 双轨交付。
        </p>
      </div>

      <div class="dc-table-wrap">
        <div class="dc-cmp-grid dc-cmp-grid--ed">
          <div class="dc-cmp-row dc-cmp-row--head">
            <div>能力模块</div>
            <div>Community（评估/开源）</div>
            <div class="dc-cmp-hl">Pro（专业商业版）</div>
            <div>Enterprise（企业全源码版）</div>
          </div>
          <div class="dc-cmp-row">
            <div class="dc-cmp-dim">零框架 PHP 内核 + Schema 引擎 + 4 模式登录</div>
            <div>包含</div>
            <div class="dc-cmp-hl">包含</div>
            <div>包含（完整源码授权）</div>
          </div>
          <div class="dc-cmp-row">
            <div class="dc-cmp-dim">类 Excel 3 万行网格 + 主题工坊</div>
            <div>基础网格与内置预设</div>
            <div class="dc-cmp-hl">完整网格 + 自定义商业主题扩展</div>
            <div>完整版 + 独立子包商业授权</div>
          </div>
          <div class="dc-cmp-row">
            <div class="dc-cmp-dim">类飞书内嵌知识文档中心</div>
            <div>基础文档</div>
            <div class="dc-cmp-hl">完整协作、目录权限与版本审计</div>
            <div>完整版 + 私有对象存储适配</div>
          </div>
          <div class="dc-cmp-row">
            <div class="dc-cmp-dim">AI 辅助分析（Page Copilot）&amp; 受控 BI 2.5</div>
            <div>零 LLM 启发式规则分析</div>
            <div class="dc-cmp-hl">LLM 深度归因 + 嵌入式 BI 看板</div>
            <div>LLM + Agent 自动查数 + 私有模型</div>
          </div>
          <div class="dc-cmp-row">
            <div class="dc-cmp-dim">Hub-Spoke 多后台联邦 + SIEM + 协程多租户</div>
            <div>—</div>
            <div class="dc-cmp-hl">单节点审计与多租户隔离</div>
            <div>全量能力 + 专属架构护航</div>
          </div>
        </div>
      </div>

      <div class="dc-cta-bar">
        <div>
          <h3>准备好在 15 分钟内接入你的 Laravel / ThinkPHP / 原生 PHP 项目？</h3>
          <p>查看完整工程手册：包含 CLI 四步闭环、框架接入代码、14 个 BI 接口、多租户防漏接与 Ed25519 离线授权。</p>
        </div>
        <div class="dc-cta-actions">
          <a class="dc-btn dc-btn--primary" href="/guide/quick-start">阅读 15 分钟上手手册</a>
          <a class="dc-btn" href="/demo">进入 4 模块互动工作台</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dc-home {
  padding-bottom: 48px;
}

.dc-metrics-wrap {
  padding-top: 12px;
}

.dc-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.dc-metric-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dc-metric-value {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--dc-accent);
}

.dc-metric-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-metric-detail {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dc-text-muted);
}

.dc-live-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
}

.dc-live-switch {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dc-live-switch a,
.dc-cta-actions a {
  text-decoration: none;
}

.dc-pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.dc-pillar-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dc-pillar-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-pillar-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--dc-text-muted);
}

.dc-pillar-card ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dc-text);
}

.dc-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--dc-border);
  border-radius: 14px;
  background: var(--dc-surface);
}

.dc-cmp-grid {
  min-width: 760px;
}

.dc-cmp-row {
  display: grid;
  grid-template-columns: 1.1fr 1.6fr 1.1fr 1.2fr;
  border-bottom: 1px solid var(--dc-border);
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--dc-text);
}

.dc-cmp-row:last-child {
  border-bottom: none;
}

.dc-cmp-row > div {
  padding: 13px 16px;
}

.dc-cmp-row--head {
  background: var(--dc-surface-muted);
  font-weight: 700;
  font-size: 13px;
}

.dc-cmp-dim {
  font-weight: 700;
}

.dc-cmp-hl {
  background: var(--dc-accent-soft);
  font-weight: 600;
}

.dc-cta-bar {
  margin-top: 24px;
  padding: 24px;
  border-radius: 16px;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border-strong);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.dc-cta-bar h3 {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-cta-bar p {
  margin: 0;
  font-size: 13.5px;
  color: var(--dc-text-muted);
}

.dc-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 960px) {
  .dc-metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dc-pillars-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .dc-metrics-grid {
    grid-template-columns: 1fr;
  }
}
</style>

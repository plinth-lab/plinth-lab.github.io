<script setup lang="ts">
/**
 * DeckCoreHomeShowcase
 * Commercial landing page sections for Plinth DeckCore (磐石工坊 · 磐台):
 * engineering metrics strip, dual-edition comparison, core capability pillars,
 * and Community / Pro / Enterprise edition matrix.
 */

interface MetricItem {
  value: string
  label: string
  detail: string
}

interface PillarItem {
  tag: string
  title: string
  summary: string
  bullets: string[]
}

const metrics: MetricItem[] = [
  {
    value: 'PHP 7.2 – 8.5',
    label: '零框架内核跨代兼容',
    detail: '支持 Laravel 11 / ThinkPHP 8 / PSR-7 / 原生 SAPI',
  },
  {
    value: '30,000 行 / 23ms',
    label: '类 Excel 高密度虚拟网格',
    detail: '双列排序、表头图钉冻结、零卡顿虚拟滚动',
  },
  {
    value: '356+ 断言',
    label: '安全与商业模块双门禁',
    detail: 'WriteOriginGuard CSRF、拒绝优先 RBAC、Ed25519 验签',
  },
  {
    value: 'MySQL 5.6 / PG / SQLite',
    label: '三库原生迁移与隔离',
    detail: 'PHP 8.1+ Fiber WeakMap 与 Swoole 协程多租户隔离',
  },
]

const pillars: PillarItem[] = [
  {
    tag: 'Identity & Federation',
    title: '四模式统一登录 + Hub-Spoke 多后台联邦',
    summary: '一套内核同时承接外接身份、内置账号+飞书、纯密码与飞书内嵌登录，并支持跨业务后台单点换票。',
    bullets: [
      '拒绝优先（Deny-First）节点级 RBAC 与细粒度数据范围',
      '统一包级 CSRF / 同源写防线 WriteOriginGuard',
      '老项目零重写渐进式接入与多节点集中治理',
    ],
  },
  {
    tag: 'Compliance & Audit',
    title: 'Append-Only 审计与 SIEM 导出',
    summary: '权限变更与审计记录同事务落库，内置 30 天最小留存与动态法律保全（Legal Hold）保护。',
    bullets: [
      '敏感字段自动脱敏与前后 Diff 自动记录',
      '支持 /audit/export NDJSON 流式导出对接 SIEM',
      '所有管理写接口统一 Trace ID 与 no-store 响应头',
    ],
  },
  {
    tag: 'Data Grid & Docs',
    title: '类 Excel 虚拟网格 + 类飞书内嵌知识文档',
    summary: '打破传统后台“CRUD 表单 + 外部文档”的割裂，在同一套设计语言内完成高频数据分析与协作沉淀。',
    bullets: [
      'ExcelPreviewGrid 支持多列排序、表头冻结与一键导出',
      'DocCenterPage 内嵌富文档编辑器、目录树与协作批注',
      'src/ui 与 src/theme 零反向依赖业务，可独立输出组件库',
    ],
  },
  {
    tag: 'AI Copilot & BI 2.5',
    title: 'Page Copilot 辅助分析 + 受控 AI 取数',
    summary: '基于当前页 activePageContext 自动脱敏并计算统计信号，给出可验证的异常归因、环比解读与行动建议。',
    bullets: [
      '入模前自动剥离密码/手机号/Token/URL 参数等敏感信息',
      '先算确定性 z-score 离群与集中度信号，无 LLM 也能启发式降级',
      '只读 SQL/DSL 护栏 ReadOnlySqlGuard，拒绝任意写操作',
    ],
  },
  {
    tag: 'Multi-Tenant',
    title: '协程级多租户隔离',
    summary: '原生适配长驻内存与并发模型，通过 TenantScopedResourceFactory 防止跨租户数据串味。',
    bullets: [
      'PHP 8.1+ Fiber WeakMap 与 Swoole 协程上下文隔离',
      '租户成员与节点权限独立隔离，支持共享库或分库',
      'CI 矩阵覆盖交错并发 Fiber CRUD 压力验证',
    ],
  },
  {
    tag: 'Commercial Ready',
    title: 'Ed25519 离线授权底座',
    summary: '零外网依赖的非对称离线 License Key（DC1 格式），同时兼容 ext-sodium 与 OpenSSL Ed25519。',
    bullets: [
      '支持按产品档位、泛域名、实例 ID、席位上限与模块开关授权',
      '宽限期与时钟偏移保护，失效时 fail-closed 自动降级',
      '直接用版 Docker 交付与完全壳二开版 SDK 双轨变现',
    ],
  },
]
</script>

<template>
  <div class="dc-home">
    <section class="dc-section dc-metrics-wrap">
      <div class="dc-metrics-grid">
        <div
          v-for="item in metrics"
          :key="item.label"
          class="dc-card dc-metric-card"
        >
          <div class="dc-metric-value">{{ item.value }}</div>
          <div class="dc-metric-label">{{ item.label }}</div>
          <div class="dc-metric-detail">{{ item.detail }}</div>
        </div>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Dual Delivery</span>
        <h2 class="dc-section-title">双产品形态：既能 3 分钟开箱，也能全栈二开</h2>
        <p class="dc-section-desc">
          同一套零框架内核与 Vue 3 运行时，面向不同阶段团队提供两种交付形态，避免“低代码玩具做不深、重框架迁移成本高”的两难。
        </p>
      </div>

      <div class="dc-dual-grid">
        <article class="dc-card dc-dual-card">
          <div class="dc-dual-head">
            <span class="dc-badge dc-badge--accent">Turnkey · 直接用版</span>
            <span class="dc-badge">Docker / 私有部署</span>
          </div>
          <h3>开箱即用的企业运维与数据运营台</h3>
          <p>
            内置预编译前端运行时、零框架 PHP 内核与 CLI 安装向导，连接现有 MySQL / PostgreSQL / SQLite 业务库即可投入使用。
          </p>
          <ul>
            <li>3 分钟一键启动，内置账号、RBAC、审计、文档中心与 BI</li>
            <li>支持 Ed25519 离线 License Key，纯内网/政企环境零外网依赖</li>
            <li>适合中小企业运营团队、外包快速交付与私有化部署</li>
          </ul>
          <div class="dc-dual-actions">
            <a class="dc-btn dc-btn--primary" href="/guide/quick-start">查看 3 分钟启动指南</a>
            <a class="dc-btn" href="/demo">体验在线交互沙盒</a>
          </div>
        </article>

        <article class="dc-card dc-dual-card">
          <div class="dc-dual-head">
            <span class="dc-badge dc-badge--ok">Framework / SDK · 完全壳二开版</span>
            <span class="dc-badge">Composer + npm</span>
          </div>
          <h3>面向 Laravel / ThinkPHP / Vue 3 团队的可扩展底座</h3>
          <p>
            通过 <code>plinth-lab/deckcore</code> 与 <code>@plinth-lab/deckcore-ui</code> 接入自有工程，完整保留业务框架与代码控制权。
          </p>
          <ul>
            <li>零框架 <code>Core/</code> 内核，官方提供 Laravel 11 与 ThinkPHP 8 完整示例</li>
            <li>独立 UI 组件库含完整 TypeScript 类型声明与 WeakMap 多容器主题隔离</li>
            <li>适合中大型自研团队渐进迁移与多系统联邦治理</li>
          </ul>
          <div class="dc-dual-actions">
            <a class="dc-btn dc-btn--primary" href="/guide/architecture">阅读框架接入架构</a>
            <a class="dc-btn" href="/guide/frontend-sdk">查看前端 SDK</a>
          </div>
        </article>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Core Capabilities</span>
        <h2 class="dc-section-title">六大生产级工程能力，拒绝演示型拼装</h2>
        <p class="dc-section-desc">
          每个核心模块均配套真实行为与安全契约测试，在 PHP 7.2 与 PHP 8.5 双环境持续验证通过。
        </p>
      </div>

      <div class="dc-pillars-grid">
        <article
          v-for="pillar in pillars"
          :key="pillar.title"
          class="dc-card dc-pillar-card"
        >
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
        <span class="dc-eyebrow">Editions</span>
        <h2 class="dc-section-title">版本能力矩阵（Community / Pro / Enterprise）</h2>
        <p class="dc-section-desc">
          通过 <code>Core/License/</code> 离线 Ed25519 授权精确控制档位与模块开关，支持从开源/评估版平滑升级至商业版。
        </p>
      </div>

      <div class="dc-table-wrap">
        <table class="dc-edition-table">
          <thead>
            <tr>
              <th>能力模块</th>
              <th>Community</th>
              <th>Pro（专业版）</th>
              <th>Enterprise（企业版）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>零框架 PHP 内核 + Schema 页面引擎</td>
              <td>包含</td>
              <td>包含</td>
              <td>包含（全源码授权）</td>
            </tr>
            <tr>
              <td>四模式登录 + 拒绝优先 RBAC + 写安全防线</td>
              <td>包含</td>
              <td>包含</td>
              <td>包含</td>
            </tr>
            <tr>
              <td>类 Excel 3 万行虚拟网格 + 主题工坊</td>
              <td>基础网格与预设</td>
              <td>完整版 + 自定义主题扩展</td>
              <td>完整版 + 独立子包授权</td>
            </tr>
            <tr>
              <td>类飞书内嵌知识文档中心</td>
              <td>基础文档</td>
              <td>完整协作与权限隔离</td>
              <td>完整版 + 私有存储适配</td>
            </tr>
            <tr>
              <td>AI 辅助分析（Page Copilot）与受控 BI 2.5</td>
              <td>启发式规则分析</td>
              <td>LLM 深度归因 + BI 看板</td>
              <td>LLM + Agent 自动查数 + 自定义模型</td>
            </tr>
            <tr>
              <td>Hub-Spoke 多后台联邦 + SIEM 审计导出 + 协程多租户</td>
              <td>—</td>
              <td>单节点审计与租户</td>
              <td>全量包含 + 专属架构支持</td>
            </tr>
          </tbody>
        </table>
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

.dc-dual-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.dc-dual-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-dual-head {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dc-dual-card h3,
.dc-pillar-card h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--dc-text);
}

.dc-dual-card p,
.dc-pillar-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-dual-card ul,
.dc-pillar-card ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--dc-text);
}

.dc-dual-actions {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dc-dual-actions a {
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

.dc-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--dc-border);
  border-radius: 14px;
  background: var(--dc-surface);
}

.dc-edition-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
  font-size: 14px;
}

.dc-edition-table th,
.dc-edition-table td {
  text-align: left;
  padding: 13px 16px;
  border-bottom: 1px solid var(--dc-border);
  color: var(--dc-text);
}

.dc-edition-table thead th {
  background: var(--dc-surface-muted);
  font-weight: 700;
  font-size: 13px;
}

.dc-edition-table tbody tr:last-child td {
  border-bottom: none;
}

@media (max-width: 960px) {
  .dc-metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dc-dual-grid,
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

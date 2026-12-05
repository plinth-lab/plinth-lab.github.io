<script setup lang="ts">
/**
 * DeckCoreHomeShowcase
 * Pain-point and outcome-driven homepage for Plinth DeckCore:
 * 1. Value metrics strip
 * 2. Live interactive preview (100k-row Excel grid & Page Copilot sidebar)
 * 3. Team-size value section: Small teams / Growing multi-app teams / Enterprise & ISV
 * 4. Six concrete capabilities (what DeckCore actually achieves for your business)
 * 5. Full everyday admin foundation checklist (with themes mentioned concisely)
 * 6. Clear comparison & quick-start CTA
 */
import { ref } from 'vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import ExcelGridSandbox from './ExcelGridSandbox.vue'

const previewTab = ref<'excel' | 'copilot'>('excel')

const metrics = [
  {
    value: '运营后台开箱即用',
    label: '真实业务沉淀的海量运营组件',
    detail: '纯后端写接口就能交付：虚拟树选、图片/视频列、高级筛选、Cron、批量栏一应俱全',
  },
  {
    value: 'AI 导数 + AI 副驾驶',
    label: '解放研发临时拉数，一键看懂涨跌',
    detail: '运营说大白话自动生成受控只读 SQL 预览导出；报表自带脱敏 AI 归因与本地规则定制',
  },
  {
    value: '老项目直升新框架',
    label: '多框架多版本平滑升级',
    detail: 'PHP 7.2~8.5 · TP5/TP8 · Laravel 10–12 通用，AI 改完业务即可直升新版',
  },
  {
    value: '10 万行类 Excel 大表',
    label: '多列排序、框选合计与一键制图',
    detail: '几万至十万行秒开秒排、框选统计/制图、图片/视频列预览、复制直贴 Excel',
  },
]

const teamScenarios = [
  {
    badge: '小团队 / 初创业务（1–5 人）',
    title: '运营后台开箱即用，纯后端也能 3 天交付一线大厂级体验',
    pain: '痛点：业务急着上线，没时间从零打磨权限、表单、大表和导出，也没预算养专职前端天天修后台细节。',
    outcomes: [
      '凝聚多年高并发真实运营业务沉淀：开箱自带万级虚拟下拉/树选、快捷日期、图片/视频列、批量栏、异步导出与任务中心',
      '只需后端输出配置与接口，即可直接上线高完成度运营后台，不再从零造轮子',
      '支持自定义数据库表前缀（默认 deckcore_），安装绝不强占业务已有表名',
    ],
  },
  {
    badge: '中等团队 / 多业务线（10–50 人）',
    title: '多后台权限收口 + AI 自助导数解放研发 + 老项目直升新框架',
    pain: '痛点：多套新老后台权限散落；老 ThinkPHP 5 / 旧 Laravel 不敢升级；运营天天找研发临时写 SQL 拉数据导表。',
    outcomes: [
      'AI 数据导出提效：运营用大白话提需求，AI 结合知识库自动生成只读 SQL、先样本预览再流式导出 Excel，彻底解放研发',
      '一套账号（飞书/钉钉/企微/Google/Microsoft）管所有子后台；老项目接入解耦底座后，配合 AI 改业务即可直升最新框架',
      '10 万行大表直接框选合计与一键制图 + 内置类飞书知识库 + 右侧 AI 副驾驶排查波动，运营效率翻倍',
    ],
  },
  {
    badge: '大型企业 / 集团 / 软件外包与 ISV',
    title: '直接过安全审计，支持多租户隔离与纯内网商业化交付',
    pain: '痛点：政企/大客户要求操作全留痕防篡改、子公司/租户数据严禁串库、纯内网无法联网校验、外包交付难防盗版。',
    outcomes: [
      '权限变更与敏感导出全程不可篡改留痕，支持 30 天最小留存、法律保全与对接企业 SIEM 安全平台',
      'SaaS 多租户强隔离（含配额管理与高并发协程隔离），不同客户/子公司数据天然隔离',
      '内置纯离线 Ed25519 商业授权（按版本、域名、席位、模块控制），一套底座支撑内部治理与对外商业交付',
    ],
  },
]

const highlights = [
  {
    tag: '老项目升级',
    title: '多框架多版本通用，配合 AI 轻松直升最新框架',
    summary: '先原位接入把登录、权限、表格、审计、导出从旧框架里彻底剥离；之后只需把业务代码交给 AI 迁移，即可零推倒直升最新框架并跟随官方持续升级。',
  },
  {
    tag: '10 万行超级数据表',
    title: '多列排序、框选合计制图、图片视频列一次配齐',
    summary: '10 万行数据丝滑滚动与多列组合排序；鼠标拖选即可实时求和/均值、一键出图、复制直贴 Excel；原生支持图片灯箱与视频在线预览。',
  },
  {
    tag: 'AI 导数 + AI 副驾驶',
    title: 'AI 自助拉数导表解放研发 + 报表侧边栏一键归因',
    summary: '运营用自然语言提导数需求，AI 结合知识库自动生成只读 SQL、预览样本并流式导出 Excel（权限范围硬隔离）；任意报表页还可一键唤醒脱敏 AI 副驾驶排查涨跌，并支持按企业口径定制本地分析规则。',
  },
  {
    tag: '业务与知识合一',
    title: '后台内置类飞书知识库，口径手册不再失散',
    summary: '指标口径、操作指南、故障应急方案直接写在后台里，复用同一套角色权限，离职自动回收，新人看报表顺手就能查口径。',
  },
  {
    tag: '海内外统一身份',
    title: '一套账号打通飞书/钉钉/企微与海外办公体系',
    summary: '国内适配飞书、钉钉、企业微信及本地密码；海外通过标准 OIDC 无缝对接 Google Workspace、Microsoft Entra ID (Azure AD) 与 Okta。',
  },
  {
    tag: '安全合规与商业授权',
    title: '防篡改审计、多租户隔离与纯内网离线授权',
    summary: '跨站攻击防护、拒绝优先权限、全链路操作审计默认开启；内置零外网依赖的离线 License Key，方便政企交付与商业化变现。',
  },
]

const baselineGroups = [
  {
    title: '业务沉淀的海量运营组件',
    items: [
      '配置化 CRUD、高级条件组合器（FilterBuilder）与视图保存',
      '万级选项虚拟下拉 / 虚拟树形选择器（多渠道/多部门不卡顿）',
      '快捷日期与对比周期、Cron 定时配置、SQL 高亮编辑器',
      '弹窗 / 抽屉表单、行内编辑、悬浮批量操作栏与 KeepAlive 多标签',
      '亮暗多套主题预设，支持按品牌自定义扩展',
    ],
  },
  {
    title: '账号、组织与精细权限',
    items: [
      '飞书 / 钉钉 / 企微 / Google / Microsoft / Okta 统一登录',
      '多后台单点换票与统一菜单工作台',
      '菜单级、按钮级、字段级与行级数据范围权限',
      '拒绝优先策略与权限诊断（一眼查清权限来源）',
      '多租户独立空间、成员管理与资源配额',
    ],
  },
  {
    title: 'AI 导数、报表与日常运维',
    items: [
      'AI 对话式自助拉数（只读护栏 + 样本预览 + 流式导出 Excel）',
      '10 万行虚拟大表、框选合计、选区一键制图与图片/视频列预览',
      '大表流式导出 CSV/Excel 与慢查询随时一键取消',
      '异步任务中心（长耗时导出进度追踪与飞书/站内通知下载）',
      '全局报错一键复制与开发调试工具箱',
    ],
  },
  {
    title: '工程接入与灵活部署',
    items: [
      'PHP 7.2 ~ 8.5 · MySQL 5.6+ / PostgreSQL / SQLite 全兼容',
      'CLI 四步安装器（迁移 / 建超管 / 发资源 / 体检）',
      '自定义数据库表前缀（默认 deckcore_，不强占库名）',
      'Laravel 11 & ThinkPHP 8 官方完整可运行示例',
      '独立 Vue 3 组件库包，可单独引入任意项目',
    ],
  },
]

const comparisons = [
  {
    dim: '小团队纯后端搭建速度',
    deckcore: '纯后端写配置即可出完整后台，内置海量组件，无需专职前端',
    filament: '需深度绑定新版 Laravel + Livewire 生态',
    lowcode: '拖拽上手快，但一到复杂逻辑和权限就捉襟见肘',
  },
  {
    dim: '老项目升级与多后台治理',
    deckcore: '多后台统一权限；老项目原位接入后配合 AI 改业务即可直升新框架',
    filament: '老 ThinkPHP / 旧版本项目只能推倒重写',
    lowcode: '需维护双套账号权限，难以收敛存量后台',
  },
  {
    dim: '高频数据核对与媒体列',
    deckcore: '10 万行多列排序、框选合计与制图、图片/视频列、复制直贴 Excel',
    filament: '传统服务端分页表，大表分析仍依赖导 Excel',
    lowcode: '大表渲染易卡顿，缺乏类 Excel 框选与媒体交互',
  },
  {
    dim: 'AI 辅助分析与政企合规',
    deckcore: '敏感字段自动脱敏、支持大模型与本地规则定制、防篡改审计与离线授权',
    filament: '无内置页面级 AI 副驾驶与离线商业授权底座',
    lowcode: '缺少行级数据权限硬隔离与纯内网二开掌控力',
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
      <div class="dc-section-head">
        <span class="dc-eyebrow">Built For Every Stage · 不同规模团队怎么用</span>
        <h2 class="dc-section-title">从小团队极速建后台，到中大企业统一治理与商业交付</h2>
        <p class="dc-section-desc">
          不管你是 2 个后端急着搭运营台，还是管着 5 个老系统的技术负责人，磐台都有直接落地的解决路径。
        </p>
      </div>

      <div class="dc-team-grid">
        <article v-for="team in teamScenarios" :key="team.badge" class="dc-card dc-team-card">
          <span class="dc-badge dc-badge--accent">{{ team.badge }}</span>
          <h3>{{ team.title }}</h3>
          <p class="dc-team-pain">{{ team.pain }}</p>
          <ul>
            <li v-for="point in team.outcomes" :key="point">
              <span class="dc-check">✓</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head dc-live-head">
        <div>
          <span class="dc-eyebrow">Live Preview · 直接动手试</span>
          <h2 class="dc-section-title">先看实际体验：10 万行超级大表 &amp; AI 副驾驶侧边栏</h2>
          <p class="dc-section-desc">
            试试按住鼠标拖拽框选营收/订单列看实时合计与一键制图、点击图片/视频列预览、或向右侧 AI 副驾驶提问。
          </p>
        </div>
        <div class="dc-live-switch">
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'excel' }"
            @click="previewTab = 'excel'"
          >
            📊 100,000 行大表
          </button>
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'copilot' }"
            @click="previewTab = 'copilot'"
          >
            ✨ AI 副驾驶侧边栏
          </button>
          <a class="dc-btn dc-btn--primary" href="/demo">打开完整互动演示台 →</a>
        </div>
      </div>

      <ExcelGridSandbox v-if="previewTab === 'excel'" />
      <PageCopilotSandbox v-else />
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Six Highlights · 六大核心亮点</span>
        <h2 class="dc-section-title">直击真实痛点，一眼看清磐台能做到什么</h2>
      </div>

      <div class="dc-pillars-grid">
        <article v-for="item in highlights" :key="item.title" class="dc-card dc-pillar-card">
          <span class="dc-badge">{{ item.tag }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
        </article>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Full Admin Foundation · 常规底座标配</span>
        <h2 class="dc-section-title">亮点之外，日常中后台需要的基础能力全部开箱即用</h2>
        <p class="dc-section-desc">
          不是只有几个单点组件——磐台是一套完整、经过生产验证的企业级中后台底座，常见功能开箱配齐，直接写业务即可。
        </p>
      </div>

      <div class="dc-baseline-grid">
        <div v-for="group in baselineGroups" :key="group.title" class="dc-card dc-baseline-card">
          <h3>{{ group.title }}</h3>
          <ul>
            <li v-for="feat in group.items" :key="feat">
              <span class="dc-check">✓</span>
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Comparison · 方案对比</span>
        <h2 class="dc-section-title">对比常见开源后台与低代码平台，差异一目了然</h2>
      </div>

      <div class="dc-table-wrap">
        <div class="dc-cmp-grid">
          <div class="dc-cmp-row dc-cmp-row--head">
            <div>对比项</div>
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

      <div class="dc-cta-bar">
        <div>
          <h3>既可以 3 分钟部署直接用，也可以接入老项目全栈二开</h3>
          <p>查看 15 分钟上手手册，了解 CLI 一键安装、自定义表前缀、多框架接入与 AI 辅助分析配置。</p>
        </div>
        <div class="dc-cta-actions">
          <a class="dc-btn dc-btn--primary" href="/guide/quick-start">阅读 15 分钟上手手册</a>
          <a class="dc-btn" href="/demo">进入互动演示台</a>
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
  font-size: 19px;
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
  line-height: 1.55;
  color: var(--dc-text-muted);
}

.dc-team-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.dc-team-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-team-card h3 {
  margin: 0;
  font-size: 17.5px;
  font-weight: 800;
  line-height: 1.38;
  color: var(--dc-text);
}

.dc-team-pain {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--dc-surface-muted);
  border: 1px solid var(--dc-border);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dc-text-muted);
}

.dc-team-card ul,
.dc-baseline-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--dc-text);
}

.dc-team-card li,
.dc-baseline-card li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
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

.dc-pillar-card h3,
.dc-baseline-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.38;
  color: var(--dc-text);
}

.dc-pillar-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-baseline-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.dc-baseline-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dc-check {
  color: var(--dc-emerald);
  font-weight: 800;
  flex-shrink: 0;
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
  grid-template-columns: 1.05fr 1.65fr 1.1fr 1.2fr;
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

@media (max-width: 1080px) {
  .dc-baseline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .dc-metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dc-team-grid,
  .dc-pillars-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .dc-metrics-grid,
  .dc-baseline-grid {
    grid-template-columns: 1fr;
  }
}
</style>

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
import { defineAsyncComponent, ref } from 'vue'
import RealDeckCoreGridDemo from './RealDeckCoreGridDemo.vue'

const PageCopilotSandbox = defineAsyncComponent(() => import('./PageCopilotSandbox.vue'))

const previewTab = ref<'excel' | 'copilot'>('excel')

const metrics = [
  {
    value: '大幅减少重复前端模板代码',
    label: '告别手写 HTML/JS 模板',
    detail: '纯后端声明 Schema 即生成完整页面，动态扩展表单与选项联动在线配置免发版',
  },
  {
    value: '老项目渐进式升级',
    label: '多框架多版本平滑升级',
    detail: '仅需 ~20 行桥接配置即可支持所有 PHP 7.2~8.5 框架底座（内置 ThinkPHP 5/8、Laravel、Yii2、Symfony、Hyperf/Webman 适配）',
  },
  {
    value: '10 万行超级数据表',
    label: '多列排序、框选合计与制图',
    detail: '10 万项虚拟下拉/树选、图片/视频列预览、框选统计制图、复制直贴 Excel',
  },
  {
    value: 'AI 导数 + taskd 任务',
    label: '解放研发临时拉数与长任务',
    detail: 'AI 自助生成只读 SQL 预览导出，对接轻量 Go taskd 统一管控异步与定时任务',
  },
]

const teamScenarios = [
  {
    badge: '小团队 / 初创业务（1–5 人）',
    title: '运营后台开箱即用，帮助后端团队快速搭建运营界面',
    pain: '痛点：业务急着上线，没时间从零打磨权限、表单、大表和导出，也没预算养专职前端天天修后台细节。',
    outcomes: [
      '凝聚多年高并发真实运营业务沉淀：开箱自带 10 万项虚拟下拉/树选、快捷日期、图片/视频列、批量栏、异步导出与任务中心',
      '只需后端输出配置与接口，即可直接上线高完成度运营后台，不再从零造轮子',
      '支持自定义数据库表前缀（默认 deckcore_），安装时可配置前缀以避免业务表名冲突',
    ],
  },
  {
    badge: '中等团队 / 多业务线（10–50 人）',
    title: '多后台统一权限 + 老项目渐进式升级 + AI 自助导数解放研发',
    pain: '痛点：多套新老后台权限散落；老 ThinkPHP 5 / 旧 Laravel 不敢升级；运营天天找研发临时写 SQL 拉表；定时脚本散落各台服务器。',
    outcomes: [
      '内置飞书 + 标准 OIDC，支持对接钉钉/企微/Google/Microsoft/Okta，统一管理子后台账号，精细控制菜单、按钮、字段与行级数据',
      '老项目原位接入解耦底座后，只需配合 AI 改造纯业务代码，可逐步迁移框架版本，具体兼容范围见能力交付矩阵',
      'AI 自助导数（运营说大白话自动出只读 SQL 并流式导出）+ 轻量 Go taskd 替代散落 Crontab（只需 Crontab 配 1 条守护即常驻）',
    ],
  },
  {
    badge: '大型企业 / 集团 / 软件外包与 ISV',
    title: '内置政企安全审计核心基线，支持多租户隔离与纯内网商业化交付',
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
    tag: '轻量 Go taskd · 替代 Crontab',
    title: '异步任务统一管理 + 彻底替代散落各台服务器的 Crontab',
    summary: '运维只需在系统 Crontab 配 1 条守护命令即可保证轻量 Go taskd 常驻；所有定时调度、异步长任务、队列重试、日志追踪与一键取消全部在后台可视化统一管理，告别 PHP 超时与脚本黑盒。',
  },
  {
    tag: 'AI 自助数据导出',
    title: '运营用大白话提需求，AI 生成受控只读 SQL 预览并流式导出',
    summary: '结合业务知识库自动匹配指标口径，强制校验只读护栏与行级数据权限，先给样本预览与行数估算再交由异步队列流式导出 Excel 并通知下载，彻底把研发从临时拉数中解放出来。',
  },
  {
    tag: '多后台统一权限 · 海内外 SSO',
    title: '一套账号管所有子后台，打通国内与海外主流办公体系',
    summary: '内置飞书 + 标准 OIDC，支持对接钉钉/企微/Google/Microsoft/Okta；支持主控台单点换票、拒绝优先权限与防篡改审计。',
  },
  {
    tag: '老项目平滑升级',
    title: '多框架多版本原生兼容，辅助迁移纯业务代码',
    summary: '仅需 ~20 行桥接配置即可接入所有 PHP 7.2~8.5 框架或自研原生底座（内置 ThinkPHP 5/8、Laravel、Yii2、Symfony、Hyperf/Webman 适配）。老项目先原位接入把底层彻底解耦，后续只需把纯业务代码交给 AI 迁移，平滑升级框架版本。',
  },
  {
    tag: '动态扩展表单 & 选项联动',
    title: '0 代码在线加字段免发版 + 10 万项虚拟搜索与多级级联联动',
    summary: '业务表留一个 JSON 容器即可在后台在线增删扩展字段与分组；10 万项虚拟下拉/树选、常用项置顶、多级级联联动与结构化明细子表全配置化托管，大幅减少重复前端模板代码。',
  },
  {
    tag: '10 万行超级大表 & AI 副驾驶',
    title: '多列排序、真框选制图、图片视频列 + 脱敏 AI 侧边栏与飞书文档',
    summary: '10 万行数据多列排序，鼠标拖选实时求和/均值并弹窗出柱状/折线图，支持图片灯箱与视频在线预览；内置桌面级 AI 副驾驶（支持定制本地规则）与实时可编辑的类飞书知识库。',
  },
]

const baselineGroups = [
  {
    title: '核心业务表单与选择器沉淀',
    items: [
      '动态扩展表单（JSON 容器在线加字段、分组排序、导入导出）',
      '10 万项虚拟下拉 / 虚拟树选、常用项置顶与远程共享缓存',
      '多级选项联动配置化（声明依赖即可自动级联刷新）',
      '结构化明细行表单（阶梯配置/多行子表，支持粘贴与撤销）',
      '高级筛选器、弹窗/抽屉表单、行内编辑、多标签缓存与多主题扩展',
    ],
  },
  {
    title: 'taskd 异步任务与 AI 提效',
    items: [
      '轻量 Go taskd 异步任务中心（总览、队列、重试、取消、日志）',
      'AI 对话式自助导数（知识库 + 只读 SQL 护栏 + 样本预览 + 流式导出）',
      '报表页 AI 副驾驶侧边栏（自动脱敏 + 支持按企业口径定制本地规则）',
      '嵌入式 BI 看板（语义目录 + 不可变权限范围只读分享）',
      '站内消息通知中心与飞书告警联动',
    ],
  },
  {
    title: '10 万行超级表格与知识库',
    items: [
      '10 万行虚拟大表、多列组合排序与表头首列图钉冻结',
      '鼠标拖拽框选实时合计（求和/均值/最值）与选区一键制图',
      '图片列灯箱放大、视频列缩略图缓存与在线播放预览',
      '单元格一键复制、选区直贴 Excel 与大表慢查询随时取消',
      '类飞书内嵌知识文档中心（目录树、富文本、权限同步）',
    ],
  },
  {
    title: '权限、审计与跨框架工程底座',
    items: [
      '内置飞书 + 标准 OIDC，支持对接钉钉/企微/Google/Microsoft/Okta 与联邦换票',
      '拒绝优先 RBAC（菜单/按钮/字段/行级数据范围）与权限诊断',
      'Append-Only 防篡改审计（30 天留存、法律保全、SIEM 导出）',
      'SaaS 多租户协程隔离、自定义表前缀（默认 deckcore_）',
      'PHP 7.2~8.5 任意框架/原生底座 · MySQL 5.6+/PG/SQLite · CLI 四步安装与离线授权',
    ],
  },
]

const comparisons = [
  {
    dim: '新增一个业务模块的工作量',
    deckcore: '零前端模板：后端一份 Schema 即可跑通列表/筛选/联动/表单/导出，大幅减少重复前端模板代码',
    filament: '绑定新版 Laravel + Livewire，缺少配置化扩展表单与 10 万项树选沉淀',
    lowcode: '简单页面快，复杂联动、扩展字段和权限校验通常需要定制开发',
  },
  {
    dim: '加字段 / 改选项联动 / 跑长任务',
    deckcore: '动态扩展表单在线加字段免发版；选择器联动配置化；内置 taskd 异步任务中心',
    filament: '加字段需改迁移与代码重发版；异步任务与导出监控需自行拼装',
    lowcode: '脱离业务库表治理与统一任务调度，运维黑盒难以排查',
  },
  {
    dim: '老项目升级与多后台统一权限',
    deckcore: '多后台统一权限；老项目可先接入底座解耦，再分阶段迁移业务代码',
    filament: '框架深度绑定时，迁移通常需要额外适配工作',
    lowcode: '需维护双套账号权限，难以收敛存量历史后台',
  },
  {
    dim: '运营高频看数、导数与 AI 提效',
    deckcore: '10 万行多列排序/框选合计制图/图片视频列 + AI 自助导数 + 脱敏 AI 副驾驶',
    filament: '传统服务端分页表，临时导数仍需研发手写 SQL',
    lowcode: '大表性能、SQL 护栏与行级权限需按产品和部署方案评估',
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
          <span class="dc-eyebrow">Live Full-Stack Demo · 100% 真实运行中的后台</span>
          <h2 class="dc-section-title">所见即真实框架 UI：直接在线操作完整 PHP + Vue 3 后台</h2>
          <p class="dc-section-desc">
            下方直接嵌入运行中的真实全栈演示环境（<code>demo.plinth-lab.com</code>，每日凌晨自动重置），零模拟 UI——可直接体验真实侧边栏、主题工坊、10 万行大表、动态扩展表单、文档中心与权限审计。
          </p>
        </div>
        <div class="dc-live-switch">
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'excel' }"
            @click="previewTab = 'excel'"
          >
            📊 真实大表与 10 万项筛选
          </button>
          <button
            type="button"
            class="dc-btn"
            :class="{ 'dc-btn--active': previewTab === 'copilot' }"
            @click="previewTab = 'copilot'"
          >
            ✨ AI 副驾驶侧边栏
          </button>
          <a
            class="dc-btn dc-btn--primary"
            href="https://demo.plinth-lab.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            进入真实在线后台 ↗
          </a>
        </div>
      </div>

      <ClientOnly v-if="previewTab === 'excel'">
        <RealDeckCoreGridDemo />
      </ClientOnly>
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
          <p>
            查看 15 分钟上手手册，了解 CLI 一键安装、自定义表前缀、多框架接入与 AI 辅助分析配置；技术交流与试用授权可加 QQ 群
            <strong>1134554599</strong>，或发邮件至
            <a href="mailto:contact@plinth-lab.com?subject=DeckCore%20%E5%92%A8%E8%AF%A2">contact@plinth-lab.com</a>。
          </p>
        </div>
        <div class="dc-cta-actions">
          <a class="dc-btn dc-btn--primary" href="/guide/quick-start">阅读 15 分钟上手手册</a>
          <a class="dc-btn" href="/demo">进入互动演示台</a>
          <a class="dc-btn" href="/pricing">查看版本与定价</a>
          <a class="dc-btn" href="/guide/capabilities-matrix">查看能力交付矩阵</a>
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

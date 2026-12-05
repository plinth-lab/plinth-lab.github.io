<script setup lang="ts">
/**
 * DeckCoreHomeShowcase
 * Clear, outcome-first commercial landing showcase for Plinth DeckCore:
 * 1. Plain-language value strip
 * 2. Live interactive preview right on the homepage
 * 3. Six flagship differentiators (highlighting painless legacy upgrade + AI migration)
 * 4. Full baseline capabilities checklist (everyday admin essentials included out of the box)
 * 5. Clear comparison vs Filament / low-code / custom build & dual delivery editions
 */
import { ref } from 'vue'
import PageCopilotSandbox from './PageCopilotSandbox.vue'
import ExcelGridSandbox from './ExcelGridSandbox.vue'

const previewTab = ref<'excel' | 'copilot'>('excel')

const metrics = [
  {
    value: '平滑直升新框架',
    label: '多框架多版本原生兼容',
    detail: 'PHP 7.2 ~ 8.5 · ThinkPHP 5/8 · Laravel 10–12 · 原生 PHP 通用一套底座',
  },
  {
    value: '100,000 行秒开秒排',
    label: '像 Excel 一样用后台大表',
    detail: '多列排序、框选实时合计与一键制图、图片/视频列预览、单元格复制直贴 Excel',
  },
  {
    value: '自带 AI 副驾驶',
    label: '一键看懂数据涨跌原因',
    detail: '敏感字段自动脱敏；支持接大模型，也支持按公司业务定制本地分析规则',
  },
  {
    value: '直接用 / 全栈二开',
    label: '两种交付形态自由切换',
    detail: '3 分钟私有部署直接投入使用，也可作为完整开发底座深度二次开发',
  },
]

const highlights = [
  {
    tag: '核心亮点 01 · 老项目救星',
    title: '老项目零推倒渐进迁移，配合 AI 轻松直升最新框架',
    summary: '很多企业卡在 PHP 7.2 / ThinkPHP 5 或旧版 Laravel 上不敢升级。接入磐台后，登录、权限、菜单、表格、审计、导出全部由统一底座接管，彻底与旧框架解耦。',
    bullets: [
      '同一套底座同时支持 PHP 7.2 ~ 8.5 及 ThinkPHP 5/8、Laravel 10–12、PSR-7',
      '老项目先原位接入即可拥有现代化后台，无需停机重写',
      '后续只需改造纯业务代码（AI 编程助手完全可以胜任），即可直升最新框架与 PHP 版本，并持续跟随官方底座升级',
    ],
  },
  {
    tag: '核心亮点 02 · 运营效率翻倍',
    title: '10 万行类 Excel 超级数据表，框选合计、制图与素材预览一步到位',
    summary: '运营、投放和财务最痛恨“翻页找数据、每次都要导 Excel、图片视频还要单独打开”。磐台把全套高频数据操作直接做到网页表格里。',
    bullets: [
      '100,000 行丝滑虚拟滚动与多列组合排序（支持 1↓ / 2↑ 优先级叠加）',
      '鼠标拖拽框选数值区域，底部实时显示求和/均值/最值，并支持选区一键制图与复制直贴 Excel',
      '原生支持图片列（点击灯箱放大）、视频列（缩略图与在线播放）、首列图钉冻结与大表流式导出',
    ],
  },
  {
    tag: '核心亮点 03 · AI 真正能落地',
    title: '每个报表页自带 AI 副驾驶，脱敏安全且支持本地业务规则定制',
    summary: '告别把整个数据库裸奔给 AI 的风险。在任意表格右侧唤醒桌面级 Copilot 侧边栏，帮运营和老板直接读懂当前数据。',
    bullets: [
      '一键排查异常波动、拆解环比涨跌原因、给出优先级行动建议',
      '发送给 AI 前自动隐藏手机号、密码、密钥与 URL 参数，不泄密',
      '支持接任意 OpenAI 兼容大模型，同时支持按公司自身业务口径定制本地分析规则（断网/免模型也能跑）',
    ],
  },
  {
    tag: '核心亮点 04 · 业务与知识合一',
    title: '后台内置类飞书知识文档中心，口径手册不再到处找',
    summary: '数据口径、操作手册、故障应急 SOP 直接沉淀在后台内部，和业务菜单、人员权限天然打通。',
    bullets: [
      '熟悉顺手的类飞书富文档编辑体验，支持目录树、提示块与待办清单',
      '文档权限直接复用后台角色体系，离职自动回收权限',
      '报表旁边就能看口径说明，新人上手成本大幅降低',
    ],
  },
  {
    tag: '核心亮点 05 · 国内外办公生态通吃',
    title: '多个业务后台合为一个工作台，一套账号打通海内外办公体系',
    summary: '公司有多个历史后台、或者有出海/跨国团队？磐台通过标准 OIDC/OAuth2 与联邦换票，把多套系统和海内外企业身份统一起来。',
    bullets: [
      '国内原生适配飞书、钉钉、企业微信，以及本地密码与外接身份系统',
      '海外无缝对接 Google Workspace、Microsoft Entra ID (Azure AD)、Okta / Auth0',
      '支持 SaaS 多租户强隔离与自定义表前缀（默认 deckcore_），安装绝不强占客户库名',
    ],
  },
  {
    tag: '核心亮点 06 · 政企合规与商业交付',
    title: '开箱过安全验收，支持纯内网离线授权与私有化交付',
    summary: '所有安全与合规能力默认内置，不用项目交付前临时补洞；支持外包、ISV 与企业内部直接商业化交付。',
    bullets: [
      '谁改了权限、谁导出了数据全程防篡改留痕，支持 30 天留存与日志导出',
      '内置跨站攻击防护、拒绝优先精细权限与只读取数护栏',
      '内置纯离线商业授权（无需连外网），按版本档位、域名、席位灵活控制',
    ],
  },
]

const baselineGroups = [
  {
    title: '增删改查与高效页面',
    items: [
      '配置化列表页与多条件组合筛选',
      '弹窗 / 抽屉表单、行内快捷编辑与批量操作',
      '多标签页切换（KeepAlive 状态保持不丢失）',
      '常用筛选视图保存、列显示偏好记忆',
      '文件 / 图片上传与大图预览灯箱',
    ],
  },
  {
    title: '账号、组织与精细权限',
    items: [
      '飞书 / 钉钉 / 企业微信 / Google / Microsoft / Okta 统一登录',
      '角色管理与拒绝优先（显式禁用永不被覆盖）',
      '菜单级、按钮级、字段级与行级数据范围控制',
      '权限诊断工具（一眼查清某人为何有/无权限）',
      '多租户空间、成员管理与资源配额控制',
    ],
  },
  {
    title: '报表、导出与日常运维',
    items: [
      '内置 ECharts 图表联动与嵌入式 BI 看板',
      '大表流式导出 Excel / CSV 与查询一键取消',
      '异步任务中心（长耗时任务进度追踪与下载）',
      '站内消息通知中心与全局错误一键复制上报',
      '多套商业亮暗主题、三档信息密度与品牌定制',
    ],
  },
  {
    title: '工程接入与稳定部署',
    items: [
      'MySQL 5.6+ / PostgreSQL 11+ / SQLite 3 全兼容',
      'CLI 四步安装器（迁移 / 建超管 / 发资源 / 体检）',
      '官方提供 Laravel 11 & ThinkPHP 8 可运行示例',
      '前端独立 UI 组件库（可单独引入任意 Vue 3 项目）',
      '支持 Docker 一键私有部署与完整源码二次开发',
    ],
  },
]

const comparisons = [
  {
    dim: '能解决什么核心问题',
    deckcore: '一站式提供“常规后台全家桶 + 老项目升级 + 万行 Excel 表格 + 飞书文档 + 受控 AI 分析”',
    filament: '绑定单一新版 Laravel，仅覆盖常规 CRUD 后台',
    lowcode: '独立拖拽工具，难与自有代码、复杂权限深度融合',
  },
  {
    dim: '老项目升级与迁移成本',
    deckcore: '先原位接入解耦底座，再由 AI 辅助改造业务代码即可直升最新框架并持续升级',
    filament: '老 ThinkPHP / 旧版项目只能推倒重写',
    lowcode: '需额外维护双套账号、双套权限与接口同步',
  },
  {
    dim: '大数据表格与运营体验',
    deckcore: '3 万行毫秒排序、首列冻结、点击复制、导出与流式取消，运营不离后台',
    filament: '传统服务端分页，大表核对仍需频繁导 Excel',
    lowcode: '大数据集渲染易卡顿，深度交互定制困难',
  },
  {
    dim: 'AI 能力与数据安全',
    deckcore: '自动隐藏敏感字段，支持接大模型也支持免模型本地规则分析，全链路审计',
    filament: '无内置页面级 AI 辅助分析与脱敏护栏',
    lowcode: '多为开放式问答，缺少行级数据权限强制约束',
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
          <h2 class="dc-section-title">先看实际体验：10 万行超级大表 &amp; AI 副驾驶侧边栏</h2>
          <p class="dc-section-desc">
            下方均为真实可操作演示：试试拖拽框选营收/订单列看实时合计与一键制图、点击图片/视频列预览、或向右侧 AI 副驾驶提问。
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
          <a class="dc-btn dc-btn--primary" href="/demo">打开完整 4 模块演示台 →</a>
        </div>
      </div>

      <ExcelGridSandbox v-if="previewTab === 'excel'" />
      <PageCopilotSandbox v-else />
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Six Highlights · 六大核心亮点</span>
        <h2 class="dc-section-title">不止能做后台，更帮你解决老系统升级与运营提效难题</h2>
        <p class="dc-section-desc">
          用业务视角看磐台能为你带来什么：少走 1 年重复造轮子弯路，老项目也能低成本迈入现代化与 AI 时代。
        </p>
      </div>

      <div class="dc-pillars-grid">
        <article v-for="item in highlights" :key="item.title" class="dc-card dc-pillar-card">
          <span class="dc-badge dc-badge--accent">{{ item.tag }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
          <ul>
            <li v-for="point in item.bullets" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="dc-section">
      <div class="dc-section-head">
        <span class="dc-eyebrow">Full Admin Foundation · 常规底座标配</span>
        <h2 class="dc-section-title">亮点之外，日常中后台需要的基础能力全部开箱即用</h2>
        <p class="dc-section-desc">
          不是只有几个炫技组件——磐台是一套完整、经过生产验证的企业级中后台底座，常见功能开箱配齐，直接写业务即可。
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
          <a class="dc-btn" href="/demo">进入 4 模块互动演示台</a>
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

.dc-pillar-card ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--dc-text);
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

.dc-baseline-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dc-text);
}

.dc-baseline-card li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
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

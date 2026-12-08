<script setup lang="ts">
/**
 * 磐台 DeckCore 版本与定价页（DeckCorePricingPage）
 *
 * 采用全宽页面布局（max-width: 1200px），按「开源生态与商业二开底座」与
 * 「开箱即用行业后台套件」双区块清晰展示每个价位包含的 1、2、3... 交付清单、
 * 适用团队、实机在线体验入口与常见授权 FAQ。
 */

interface PricingTier {
  id: string
  badge: string
  name: string
  subtitle: string
  price: string
  priceNote: string
  originPrice?: string
  featured?: boolean
  audience: string
  items: string[]
  ctaText: string
  ctaHref: string
  ctaExternal?: boolean
  secondaryText?: string
  secondaryHref?: string
}

const baseTiers: PricingTier[] = [
  {
    id: 'oss',
    badge: 'MIT 开源 · 永久免费',
    name: '开源生态版',
    subtitle: '适合前端/全栈选型评估与独立组件复用',
    price: '¥0',
    priceNote: 'MIT 协议自由商用',
    audience: '个人开发者、前端团队、技术选型评估',
    items: [
      '独立 Vue 3 企业级 UI 组件库 @plinth-lab/deckcore-ui（112 导出 + WeakMap 多容器主题隔离引擎）',
      '基础版类 Excel 虚拟网格 @plinth-lab/deckcore-grid（3 万行排序与表头冻结，持续独立拆包）',
      '14 套开箱预设主题与多容器互不污染样式体系',
      '在线全栈实机演示与本地快速体验环境（不含商业全栈二开源码与行业后台套件源码）',
      '官方文档与技术交流 QQ 群（1134554599）社区支持',
    ],
    ctaText: '进入全栈功能演示 ↗',
    ctaHref: 'https://demo.plinth-lab.com/',
    ctaExternal: true,
    secondaryText: '组件库实时试玩',
    secondaryHref: '/demo',
  },
  {
    id: 'pro',
    badge: '推荐破冰 · 永久买断',
    name: 'Pro 专业二开底座',
    subtitle: '适合单后台自建业务、接单外包与中小团队',
    price: '¥699',
    originPrice: '日常 ¥999',
    priceNote: '一次性买断 · 含 1 年免费更新',
    featured: true,
    audience: '个人全栈、外包接单、中小研发团队单后台二开',
    items: [
      '包含开源生态全部能力，交付完整 PHP 7.2–8.5 + Vue 3 全栈二开源码',
      '多框架无缝接入：ThinkPHP 5/8、Laravel、Yii2、Symfony、Hyperf/Webman（MySQL/PG/SQLite）',
      '10 万行超级虚拟数据表：多列排序、10 万项虚拟下拉/树选、鼠标框选统计与内容区弹窗制图',
      '动态扩展表单引擎：业务表仅留 1 个 JSON 列，在线增删字段/分组/校验免发版',
      '内置类飞书文档中心、四模式统一登录、拒绝优先 RBAC、Append-Only 操作审计',
      '内置 AI 自助导数、Page Copilot 副驾驶与轻量 Go taskd 异步定时任务中心集成',
      '单主体/单团队内部项目永久可用，含专属购后技术群答疑（到期后源码永久可用不锁机）',
    ],
    ctaText: '加群咨询 / 申请 PoC',
    ctaHref: '#poc-contact',
    secondaryText: '查看完整开发手册',
    secondaryHref: '/guide/secondary-dev-backend',
  },
  {
    id: 'enterprise',
    badge: '集团治理 · 不限实例',
    name: 'Enterprise 统一权限联邦版',
    subtitle: '适合多业务线集团、政企合规与统一账号治理',
    price: '¥2,999',
    originPrice: '日常 ¥3,999',
    priceNote: '一次性买断 · 含 1 年免费更新',
    audience: '多后台中大型企业、集团研发中心、合规审计团队',
    items: [
      '包含 Pro 专业二开底座全部完整源码与能力',
      '统一总控与多后台联邦 SSO 中枢（Hub）：一套账号统一管控 N 个新老子后台与单点换票',
      '跨节点双向 RBAC 拒绝优先同步与统一身份目录治理',
      'SaaS 多租户强隔离：原生支持 PHP 8.1+ Fiber 与 Swoole 协程上下文隔离与配额管控',
      '政企级审计合规：权限与审计同事务、30 天最小留存、法律保全与 NDJSON SIEM 导出',
      '不限企业内部项目与部署实例数，支持纯断网离线 Ed25519 授权、正规合同发票与 1v1 接入指导',
    ],
    ctaText: '在线体验总控 Hub ↗',
    ctaHref: 'https://hub.plinth-lab.com/',
    ctaExternal: true,
    secondaryText: '联系商务 / 申请合同',
    secondaryHref: '#poc-contact',
  },
]

const suiteTiers: PricingTier[] = [
  {
    id: 'suite-ua',
    badge: '套件 A · 独立买断',
    name: '海外买量与发行运营后台',
    subtitle: 'deckcore-suite-ua-publishing · 彻底脱敏极简架构',
    price: '¥2,999',
    originPrice: '日常 ¥3,999',
    priceNote: '含 Pro 全栈底座 · 永久买断',
    audience: '纯发行商、买量投放团队、出海应用与游戏运营公司',
    items: [
      '完整包含 Pro 专业二开底座全部前后端源码与 1 年免费更新',
      '应用与产品极简主表（仅留名称/包名/系统/平台/状态）+ 全量动态扩展字段配置',
      '支付渠道、商品 SKU 批量导入导出、黑白名单与渠道归因配置中心',
      '标准脱敏买量报表体系：渠道日/时/周报、素材日报、产品营收，支持框选制图与汇总行排除',
      '通用买量成本录入、大表异步导出队列、VIP 大 R 留存跟进与客服工单体系',
    ],
    ctaText: '在线体验实机后台 ↗',
    ctaHref: 'https://ua.plinth-lab.com/',
    ctaExternal: true,
  },
  {
    id: 'suite-game',
    badge: '套件 B · 独立买断',
    name: '游戏 GM 与研发运营后台',
    subtitle: 'deckcore-suite-game-liveops · 标准 Go/PHP 游戏服适配器',
    price: '¥2,999',
    originPrice: '日常 ¥3,999',
    priceNote: '含 Pro 全栈底座 · 永久买断',
    audience: '自研游戏工作室、多服在线研发与 LiveOps 运维团队',
    items: [
      '完整包含 Pro 专业二开底座全部前后端源码与 1 年免费更新',
      '多游戏/多逻辑服注册表、自动滚服策略、停服维护权威编排与节点 Ack 状态回执',
      '全服/定向补偿邮件发放（多级审批 + 幂等防重发）、CDK 批次生成与核销追踪',
      '玩家角色检索、封禁/禁言管控与强审计代登（完整操作留痕）',
      '运行时热更配置（JSON 校验与一键回滚）、活动排期、SKU 覆写、AB 实验、触发规则与风控告警',
    ],
    ctaText: '在线体验实机后台 ↗',
    ctaHref: 'https://game.plinth-lab.com/',
    ctaExternal: true,
  },
  {
    id: 'suite-bundle',
    badge: '旗舰三合一 · 立省 ¥3,000',
    name: '研运一体旗舰全家桶',
    subtitle: '总控 Hub + 买量发行 + 游戏 LiveOps 三套齐发',
    price: '¥5,999',
    originPrice: '原价 ¥8,997（约 6.7 折）',
    priceNote: '一次性买断 · 不限内部实例',
    featured: true,
    audience: '研运一体游戏公司、多产品线发行研发集团',
    items: [
      '一站式配齐 Enterprise 统一权限联邦总控中枢（Hub）完整源码',
      '完整交付「套件 A：海外买量与发行运营后台」全部源码',
      '完整交付「套件 B：游戏 GM 与研发运营后台」全部源码',
      '三大后台天然打通单点登录（SSO）、跨节点 RBAC 拒绝优先隔离与全链路防篡改审计',
      '支持正规商业合同、含税发票与 1v1 架构部署指导，买断即永久可用',
    ],
    ctaText: '在线体验总控 Hub ↗',
    ctaHref: 'https://hub.plinth-lab.com/',
    ctaExternal: true,
    secondaryText: '联系商务打包采购',
    secondaryHref: '#poc-contact',
  },
]

const faqs = [
  {
    q: '1. 买断满 1 年免费更新期后，系统会停摆或被锁功能吗？',
    a: '绝不会。Pro、Enterprise 与行业后台套件均采用永久买断授权，部署在你自己的服务器上，零强制联网校验。1 年后已获得的源码永久可用，仅新版本升级按需自愿续订。',
  },
  {
    q: '2. 可以纯内网、彻底断网运行吗？',
    a: '完全支持。核心运行零外部遥测，不依赖任何云端授权服务器；AI 能力可接入内网 Ollama / vLLM，登录可使用本地账号或内网 OIDC，断网环境直接稳定运行。',
  },
  {
    q: '3. 演示沙盒账号是什么？可以直接体验完整操作吗？',
    a: '三套开箱商业后台（hub / ua / game.plinth-lab.com）均使用统一沙盒账号 admin / deckcore123，支持真实增删改查与配置操作，服务端每 4 小时自动重置数据。',
  },
  {
    q: '4. 外包公司或 ISV 可以拿来给多个客户做商业交付吗？',
    a: 'Pro 面向单主体内部使用；Enterprise 不限企业内部项目数；若需作为标准 SaaS/产品向大量外部下游客户转售再分发，请在签约合同中单独约定 ISV 再许可范围。',
  },
]
</script>

<template>
  <div class="vp-raw dc-pricing-page">
    <section class="dc-pricing-hero">
      <span class="dc-eyebrow">Transparent Licensing · 透明定价 · 一次买断永久可用</span>
      <h1 class="dc-pricing-title">开源积木免费用，商业底座与行业后台一次买断</h1>
      <p class="dc-pricing-lead">
        所有商业版本均交付自有服务器可部署源码，无按年强制订阅、无联网锁机。先在线实机体验，满意再采购。
      </p>
      <div class="dc-pricing-pills">
        <span class="dc-pill">✓ 永久买断不锁机</span>
        <span class="dc-pill">✓ 含 1 年免费更新</span>
        <span class="dc-pill">✓ 纯内网断网可部署</span>
        <span class="dc-pill">✓ 支持正规合同与发票</span>
      </div>
    </section>

    <section class="dc-pricing-block">
      <div class="dc-block-head">
        <span class="dc-block-index">PART 01</span>
        <h2>开源生态与商业二开底座（适合自建业务后台）</h2>
        <p>如果你要基于磐台快速开发自有业务中后台，按团队规模从以下三个版本直接选择：</p>
      </div>

      <div class="dc-tier-grid">
        <article
          v-for="tier in baseTiers"
          :key="tier.id"
          class="dc-tier-card"
          :class="{ 'dc-tier-card--featured': tier.featured }"
        >
          <div class="dc-tier-top">
            <span class="dc-tier-badge" :class="{ 'dc-tier-badge--featured': tier.featured }">
              {{ tier.badge }}
            </span>
            <h3 class="dc-tier-name">{{ tier.name }}</h3>
            <p class="dc-tier-sub">{{ tier.subtitle }}</p>
            <div class="dc-tier-price-row">
              <span class="dc-tier-price">{{ tier.price }}</span>
              <span v-if="tier.originPrice" class="dc-tier-origin">{{ tier.originPrice }}</span>
            </div>
            <div class="dc-tier-note">{{ tier.priceNote }}</div>
            <div class="dc-tier-audience">适用：{{ tier.audience }}</div>
          </div>

          <div class="dc-tier-body">
            <div class="dc-tier-list-title">包含内容清单</div>
            <ol class="dc-tier-list">
              <li v-for="(item, idx) in tier.items" :key="idx">
                <span class="dc-tier-num">{{ idx + 1 }}</span>
                <span>{{ item }}</span>
              </li>
            </ol>
          </div>

          <div class="dc-tier-actions">
            <a
              :href="tier.ctaHref"
              :target="tier.ctaExternal ? '_blank' : undefined"
              :rel="tier.ctaExternal ? 'noopener noreferrer' : undefined"
              class="dc-btn"
              :class="tier.featured ? 'dc-btn--primary' : ''"
            >
              {{ tier.ctaText }}
            </a>
            <a v-if="tier.secondaryText && tier.secondaryHref" :href="tier.secondaryHref" class="dc-btn">
              {{ tier.secondaryText }}
            </a>
          </div>
        </article>
      </div>
    </section>

    <section class="dc-pricing-block">
      <div class="dc-block-head">
        <span class="dc-block-index">PART 02</span>
        <h2>开箱即用行业后台套件（独立按需购买 · 三合一立省 ¥3,000）</h2>
        <p>
          均已彻底脱敏重构、零旧框架耦合，支持先点开实机沙盒体验（账号 <code>admin</code> / <code>deckcore123</code>，每 4 小时自动重置）：
        </p>
      </div>

      <div class="dc-tier-grid">
        <article
          v-for="tier in suiteTiers"
          :key="tier.id"
          class="dc-tier-card"
          :class="{ 'dc-tier-card--featured': tier.featured }"
        >
          <div class="dc-tier-top">
            <span class="dc-tier-badge" :class="{ 'dc-tier-badge--featured': tier.featured }">
              {{ tier.badge }}
            </span>
            <h3 class="dc-tier-name">{{ tier.name }}</h3>
            <p class="dc-tier-sub">{{ tier.subtitle }}</p>
            <div class="dc-tier-price-row">
              <span class="dc-tier-price">{{ tier.price }}</span>
              <span v-if="tier.originPrice" class="dc-tier-origin">{{ tier.originPrice }}</span>
            </div>
            <div class="dc-tier-note">{{ tier.priceNote }}</div>
            <div class="dc-tier-audience">适用：{{ tier.audience }}</div>
          </div>

          <div class="dc-tier-body">
            <div class="dc-tier-list-title">开箱即得能力清单</div>
            <ol class="dc-tier-list">
              <li v-for="(item, idx) in tier.items" :key="idx">
                <span class="dc-tier-num">{{ idx + 1 }}</span>
                <span>{{ item }}</span>
              </li>
            </ol>
          </div>

          <div class="dc-tier-actions">
            <a
              :href="tier.ctaHref"
              :target="tier.ctaExternal ? '_blank' : undefined"
              :rel="tier.ctaExternal ? 'noopener noreferrer' : undefined"
              class="dc-btn"
              :class="tier.featured ? 'dc-btn--primary' : ''"
            >
              {{ tier.ctaText }}
            </a>
            <a v-if="tier.secondaryText && tier.secondaryHref" :href="tier.secondaryHref" class="dc-btn">
              {{ tier.secondaryText }}
            </a>
          </div>
        </article>
      </div>
    </section>

    <section id="poc-contact" class="dc-pricing-block">
      <div class="dc-contact-grid">
        <div class="dc-info-card">
          <h3>获取方式与 PoC 验收流程</h3>
          <ol class="dc-step-list">
            <li>
              <strong>在线实机体验：</strong>先直接访问 Demo 与三套行业后台沙盒，验证交互、大表性能与扩展配置能力。
            </li>
            <li>
              <strong>沟通选型与申请 PoC：</strong>加入技术交流 QQ 群 <code>1134554599</code>，或发送邮件至
              <a href="mailto:contact@plinth-lab.com?subject=DeckCore%20PoC%20%E7%94%B3%E8%AF%B7">contact@plinth-lab.com</a>
              说明框架、数据库与目标模块。
            </li>
            <li>
              <strong>验收后永久买断：</strong>确认部署环境与交付清单后签署授权/合同，交付源码包与 1 年免费更新支持。
            </li>
          </ol>
        </div>

        <div class="dc-info-card">
          <h3>商业授权常见问题</h3>
          <div class="dc-faq-list">
            <div v-for="item in faqs" :key="item.q" class="dc-faq-item">
              <div class="dc-faq-q">{{ item.q }}</div>
              <p class="dc-faq-a">{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dc-pricing-page {
  max-width: 1220px;
  margin: 0 auto;
  padding: 36px 24px 72px;
}

.dc-pricing-hero {
  text-align: center;
  max-width: 820px;
  margin: 0 auto 44px;
}

.dc-pricing-title {
  margin: 8px 0 12px;
  font-size: clamp(28px, 3.6vw, 40px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: var(--dc-text);
}

.dc-pricing-lead {
  margin: 0 auto 18px;
  font-size: 16px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-pricing-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.dc-pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--dc-border);
  background: var(--dc-surface-muted);
  color: var(--dc-text);
  font-size: 13px;
  font-weight: 600;
}

.dc-pricing-block {
  margin-bottom: 52px;
}

.dc-block-head {
  margin-bottom: 22px;
}

.dc-block-index {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--dc-accent);
  margin-bottom: 6px;
}

.dc-block-head h2 {
  margin: 0 0 6px;
  font-size: 24px;
  font-weight: 700;
  color: var(--dc-text);
  border-top: none;
  padding-top: 0;
}

.dc-block-head p {
  margin: 0;
  font-size: 14.5px;
  color: var(--dc-text-muted);
  line-height: 1.6;
}

.dc-block-head code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--dc-surface-elevated);
  color: var(--dc-text);
  font-size: 13px;
}

.dc-tier-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

.dc-tier-card {
  display: flex;
  flex-direction: column;
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.dc-tier-card:hover {
  border-color: var(--dc-border-strong);
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
}

.dc-tier-card--featured {
  border-color: var(--dc-accent);
  box-shadow: 0 10px 30px rgba(180, 83, 9, 0.12);
}

.dc-tier-top {
  padding-bottom: 18px;
  border-bottom: 1px solid var(--dc-border);
}

.dc-tier-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: var(--dc-surface-elevated);
  color: var(--dc-text-muted);
  margin-bottom: 10px;
}

.dc-tier-badge--featured {
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
}

.dc-tier-name {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-tier-sub {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dc-text-muted);
}

.dc-tier-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 4px;
}

.dc-tier-price {
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--dc-text);
}

.dc-tier-origin {
  font-size: 13px;
  color: var(--dc-text-muted);
  text-decoration: line-through;
}

.dc-tier-note {
  font-size: 13px;
  font-weight: 600;
  color: var(--dc-accent);
  margin-bottom: 8px;
}

.dc-tier-audience {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dc-text-muted);
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--dc-surface-muted);
}

.dc-tier-body {
  flex: 1 1 auto;
  padding: 18px 0;
}

.dc-tier-list-title {
  font-size: 12.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--dc-text-muted);
  margin-bottom: 12px;
}

.dc-tier-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dc-tier-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--dc-text);
}

.dc-tier-num {
  flex: 0 0 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--dc-accent-soft);
  color: var(--dc-accent);
  font-size: 11.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.dc-tier-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--dc-border);
}

.dc-tier-actions .dc-btn {
  width: 100%;
  padding: 10px 14px;
  font-size: 13.5px;
}

.dc-contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
  gap: 20px;
}

.dc-info-card {
  background: var(--dc-surface);
  border: 1px solid var(--dc-border);
  border-radius: 16px;
  padding: 24px;
}

.dc-info-card h3 {
  margin: 0 0 16px;
  font-size: 18px;
  font-weight: 700;
  color: var(--dc-text);
}

.dc-step-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--dc-text-muted);
}

.dc-step-list strong {
  color: var(--dc-text);
}

.dc-step-list code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--dc-surface-elevated);
  color: var(--dc-text);
}

.dc-step-list a {
  color: var(--dc-accent);
  font-weight: 600;
  text-decoration: underline;
}

.dc-faq-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dc-faq-q {
  font-size: 14px;
  font-weight: 700;
  color: var(--dc-text);
  margin-bottom: 4px;
}

.dc-faq-a {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--dc-text-muted);
}

@media (max-width: 1024px) {
  .dc-tier-grid {
    grid-template-columns: 1fr;
  }

  .dc-contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>

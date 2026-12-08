import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitepress'

const siteBase = process.env.DOCS_BASE || '/'
let cachedSearchPrefetchLinks: Array<['link', Record<string, string>]> | null = null

export default defineConfig({
  base: siteBase,
  lang: 'zh-CN',
  title: '磐台 DeckCore',
  titleTemplate: ':title · 磐石工坊 Plinth Lab',
  description: '企业级多框架中后台统一底座：零框架 PHP 内核 + Vue 3 运行时 + 类 Excel 万行网格 + 类飞书文档 + 受控 AI 辅助分析',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo.png' }],
    ['meta', { name: 'theme-color', content: '#d97706' }],
    ['meta', { property: 'og:site_name', content: '磐石工坊 · 磐台 Plinth DeckCore' }],
    ['meta', { property: 'og:type', content: 'website' }],
  ],
  transformHead({ siteConfig }) {
    if (cachedSearchPrefetchLinks === null) {
      const chunksDir = path.join(siteConfig.outDir, 'assets', 'chunks')
      if (fs.existsSync(chunksDir)) {
        const prefix = siteBase.endsWith('/') ? siteBase : `${siteBase}/`
        cachedSearchPrefetchLinks = fs
          .readdirSync(chunksDir)
          .filter((name) => /^(VPLocalSearchBox|@localSearchIndex).*\.js$/.test(name))
          .map((name) => [
            'link',
            { rel: 'prefetch', as: 'script', href: `${prefix}assets/chunks/${name}` },
          ])
      } else {
        cachedSearchPrefetchLinks = []
      }
    }
    return cachedSearchPrefetchLinks
  },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: '磐台 DeckCore',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '在线体验',
        items: [
          { text: '框架全栈演示 (Demo)', link: 'https://demo.plinth-lab.com/' },
          { text: '多后台统一权限总控台 (Hub)', link: 'https://hub.plinth-lab.com/' },
          { text: '套件 A：海外买量发行运营后台', link: 'https://ua.plinth-lab.com/' },
          { text: '套件 B：游戏 GM 与研发运营后台', link: 'https://game.plinth-lab.com/' },
        ],
      },
      { text: '快速开始', link: '/guide/quick-start' },
      { text: '开发手册', link: '/guide/secondary-dev-backend' },
      { text: '版本与定价', link: '/pricing' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '起步',
          collapsed: false,
          items: [
            { text: '快速开始', link: '/guide/quick-start' },
            { text: '能力交付矩阵', link: '/guide/capabilities-matrix' },
            { text: '框架接入指南', link: '/guide/frameworks' },
            { text: '架构与数据库迁移', link: '/guide/architecture' },
          ],
        },
        {
          text: '后端开发',
          collapsed: false,
          items: [
            { text: '后端总览与能力开启', link: '/guide/secondary-dev-backend' },
            { text: '端到端 CRUD 实战', link: '/guide/crud-e2e-tutorial' },
            { text: 'Schema 属性字典', link: '/guide/schema-reference' },
            { text: '页面与表格表单详解', link: '/guide/page-schema-crud' },
            { text: '动态扩展与多级联动', link: '/guide/extension-and-selectors' },
          ],
        },
        {
          text: '前端与组件',
          collapsed: false,
          items: [
            { text: '前端 SDK 与自定义页', link: '/guide/secondary-dev-frontend' },
            { text: 'Excel 网格与组件库', link: '/guide/frontend-sdk' },
          ],
        },
        {
          text: '认证与安全',
          collapsed: false,
          items: [
            { text: '登录、RBAC 与审计', link: '/guide/auth-rbac-audit' },
            { text: 'SSO 与多租户开发', link: '/guide/secondary-dev-auth-sso' },
            { text: '多租户协程隔离', link: '/guide/multi-tenant' },
          ],
        },
        {
          text: '进阶与运维',
          collapsed: false,
          items: [
            { text: 'taskd 异步任务中心', link: '/guide/taskd-async' },
            { text: 'AI 副驾驶与受控 BI', link: '/guide/ai-copilot-bi' },
            { text: '离线商业授权', link: '/guide/license-commercial' },
            { text: '生产部署与排障 FAQ', link: '/guide/faq-troubleshooting' },
          ],
        },
      ],
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换到亮色模式',
    darkModeSwitchTitle: '切换到暗色模式',
    sidebarMenuLabel: '文档导航',
    returnToTopLabel: '返回顶部',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    footer: {
      message: '磐石工坊（Plinth Lab）· QQ 交流群：1134554599 · 商务与 PoC 邮箱：<a href="mailto:contact@plinth-lab.com">contact@plinth-lab.com</a>',
      copyright: 'Copyright © 2026 Plinth Lab. All rights reserved.',
    },
  },
})

import { defineConfig } from 'vitepress'

const siteBase = process.env.DOCS_BASE || '/'

export default defineConfig({
  base: siteBase,
  lang: 'zh-CN',
  title: '磐台 DeckCore',
  titleTemplate: ':title · 磐石工坊 Plinth Lab',
  description: '企业级多框架中后台统一底座：零框架 PHP 内核 + Vue 3 运行时 + 类 Excel 万行网格 + 类飞书文档 + 受控 AI 辅助分析',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0f172a"/><path d="M8 10h16v4H8zm0 6h12v4H8zm0 6h8v4H8z" fill="#f59e0b"/></svg>') }],
    ['meta', { name: 'theme-color', content: '#d97706' }],
    ['meta', { property: 'og:site_name', content: '磐石工坊 · 磐台 Plinth DeckCore' }],
    ['meta', { property: 'og:type', content: 'website' }],
  ],
  themeConfig: {
    siteTitle: '磐台 DeckCore',
    nav: [
      { text: '首页', link: '/' },
      { text: '互动演示台', link: '/demo' },
      { text: '上手文档', link: '/guide/quick-start' },
      { text: 'AI 辅助分析', link: '/guide/ai-copilot-bi' },
      { text: '版本与定价', link: '/pricing' },
      { text: '商业授权', link: '/guide/license-commercial' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '一、入门与多框架接入',
          items: [
            { text: '3 分钟演示 / 15 分钟正式接入', link: '/guide/quick-start' },
            { text: '能力交付矩阵（已内置 / 接入 / 规划）', link: '/guide/capabilities-matrix' },
            { text: 'Laravel / ThinkPHP / PSR-7 接入', link: '/guide/frameworks' },
            { text: '架构全景与多库迁移（001~008）', link: '/guide/architecture' },
          ],
        },
        {
          text: '二、核心开发手册（TP5/Layui 速查）',
          items: [
            { text: '页面 Schema、表格与表单全量参考', link: '/guide/page-schema-crud' },
            { text: '动态扩展表单、选项联动与明细子表', link: '/guide/extension-and-selectors' },
            { text: 'taskd 异步任务中心与 Crontab 替代', link: '/guide/taskd-async' },
            { text: '前端 SDK、Excel 网格与组件库', link: '/guide/frontend-sdk' },
          ],
        },
        {
          text: '三、AI 能力、安全治理与商业化',
          items: [
            { text: 'Page Copilot、AI 导数与受控 BI', link: '/guide/ai-copilot-bi' },
            { text: '四模式登录、RBAC 与 SIEM 审计', link: '/guide/auth-rbac-audit' },
            { text: '多租户协程隔离（Fiber / Swoole）', link: '/guide/multi-tenant' },
            { text: 'Ed25519 离线商业授权', link: '/guide/license-commercial' },
            { text: '常见报错、排障清单与升级 FAQ', link: '/guide/faq-troubleshooting' },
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
      message: '磐石工坊（Plinth Lab）· 企业级多框架中后台统一底座',
      copyright: 'Copyright © 2026 Plinth Lab. All rights reserved.',
    },
  },
})

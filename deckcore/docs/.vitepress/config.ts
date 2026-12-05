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
      { text: '在线演示', link: '/demo' },
      { text: '快速开始', link: '/guide/quick-start' },
      { text: 'AI 辅助分析', link: '/guide/ai-copilot-bi' },
      { text: '商业授权', link: '/guide/license-commercial' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '入门与交付',
          items: [
            { text: '快速开始（直接用版 / 二开版）', link: '/guide/quick-start' },
            { text: '架构全景与多库兼容', link: '/guide/architecture' },
          ],
        },
        {
          text: '企业级治理底座',
          items: [
            { text: '统一登录、RBAC 与审计防线', link: '/guide/auth-rbac-audit' },
            { text: 'AI 辅助分析（Copilot）与 BI 2.5', link: '/guide/ai-copilot-bi' },
            { text: 'Ed25519 离线商业授权', link: '/guide/license-commercial' },
          ],
        },
        {
          text: '前端运行时与组件生态',
          items: [
            { text: '前端 SDK、Excel 网格与主题工坊', link: '/guide/frontend-sdk' },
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

import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DeckCoreHomeShowcase from './components/DeckCoreHomeShowcase.vue'
import ExcelGridSandbox from './components/ExcelGridSandbox.vue'
import ThemePreviewSandbox from './components/ThemePreviewSandbox.vue'
import PageCopilotSandbox from './components/PageCopilotSandbox.vue'
import './style.css'

/**
 * Plinth DeckCore VitePress theme extension.
 * Registers custom landing showcase and interactive zero-backend demo sandboxes.
 */
const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DeckCoreHomeShowcase', DeckCoreHomeShowcase)
    app.component('ExcelGridSandbox', ExcelGridSandbox)
    app.component('ThemePreviewSandbox', ThemePreviewSandbox)
    app.component('PageCopilotSandbox', PageCopilotSandbox)
  },
}

export default theme

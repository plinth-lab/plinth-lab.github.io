import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DeckCoreHomeShowcase from './components/DeckCoreHomeShowcase.vue'
import DemoWorkbench from './components/DemoWorkbench.vue'
import ExcelGridSandbox from './components/ExcelGridSandbox.vue'
import CrudExtensionSandbox from './components/CrudExtensionSandbox.vue'
import AiDataExportSandbox from './components/AiDataExportSandbox.vue'
import ThemePreviewSandbox from './components/ThemePreviewSandbox.vue'
import PageCopilotSandbox from './components/PageCopilotSandbox.vue'
import DocCenterSandbox from './components/DocCenterSandbox.vue'
import '../../../vendor/deckcore-ui/flowdesk-ui.css'
import './style.css'

/**
 * Plinth DeckCore VitePress theme extension.
 * Registers landing showcase and full-width interactive demo workbench components.
 */
const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DeckCoreHomeShowcase', DeckCoreHomeShowcase)
    app.component('DemoWorkbench', DemoWorkbench)
    app.component('ExcelGridSandbox', ExcelGridSandbox)
    app.component('CrudExtensionSandbox', CrudExtensionSandbox)
    app.component('AiDataExportSandbox', AiDataExportSandbox)
    app.component('ThemePreviewSandbox', ThemePreviewSandbox)
    app.component('PageCopilotSandbox', PageCopilotSandbox)
    app.component('DocCenterSandbox', DocCenterSandbox)
  },
}

export default theme

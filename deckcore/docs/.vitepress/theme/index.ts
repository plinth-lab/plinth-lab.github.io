import { defineAsyncComponent } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DeckCoreHomeShowcase from './components/DeckCoreHomeShowcase.vue'
import RealDeckCoreGridDemo from './components/RealDeckCoreGridDemo.vue'
import './style.css'

/**
 * Plinth DeckCore VitePress theme extension.
 * Keeps homepage bundle lean by lazy-loading secondary workbench & sandbox components on demand.
 */
const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DeckCoreHomeShowcase', DeckCoreHomeShowcase)
    app.component('RealDeckCoreGridDemo', RealDeckCoreGridDemo)
    app.component('DeckCorePricingPage', defineAsyncComponent(() => import('./components/DeckCorePricingPage.vue')))
    app.component('DemoWorkbench', defineAsyncComponent(() => import('./components/DemoWorkbench.vue')))
    app.component('ExcelGridSandbox', defineAsyncComponent(() => import('./components/ExcelGridSandbox.vue')))
    app.component('CrudExtensionSandbox', defineAsyncComponent(() => import('./components/CrudExtensionSandbox.vue')))
    app.component('AiDataExportSandbox', defineAsyncComponent(() => import('./components/AiDataExportSandbox.vue')))
    app.component('ThemePreviewSandbox', defineAsyncComponent(() => import('./components/ThemePreviewSandbox.vue')))
    app.component('PageCopilotSandbox', defineAsyncComponent(() => import('./components/PageCopilotSandbox.vue')))
    app.component('DocCenterSandbox', defineAsyncComponent(() => import('./components/DocCenterSandbox.vue')))
  },
}

export default theme

import { type ComputedRef, type InjectionKey, type Ref } from 'vue';
import { type FlowDeskLocaleMessages } from './zhCN';
export type FlowDeskLocaleCode = 'zh-CN' | 'en-US';
export type FlowDeskLocaleParams = Record<string, string | number | boolean | null | undefined>;
export type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K];
};
export type FlowDeskLocaleOverrides = Partial<Record<FlowDeskLocaleCode, DeepPartial<FlowDeskLocaleMessages>>>;
export interface FlowDeskLocaleContext {
    locale: Readonly<Ref<FlowDeskLocaleCode>>;
    messages: ComputedRef<FlowDeskLocaleMessages>;
    setLocale: (next: FlowDeskLocaleCode | string) => void;
    t: (key: string, params?: FlowDeskLocaleParams) => string;
}
export interface CreateFlowDeskLocaleOptions {
    locale?: FlowDeskLocaleCode | string;
    overrides?: FlowDeskLocaleOverrides;
}
export declare const FLOWDESK_LOCALE_BUNDLES: Record<FlowDeskLocaleCode, FlowDeskLocaleMessages>;
export declare const FLOWDESK_LOCALE_KEY: InjectionKey<FlowDeskLocaleContext>;
/** Normalize arbitrary locale tags (e.g. "en", "en_US", "zh-Hans") into supported FlowDesk locale codes. */
export declare function normalizeFlowDeskLocale(input?: string | null): FlowDeskLocaleCode;
/** Replace `{placeholder}` tokens using own properties from `params`, leaving missing tokens intact. */
export declare function interpolateLocaleMessage(template: string, params?: FlowDeskLocaleParams): string;
/** Resolve a dot-path message key with active -> default ('zh-CN') -> key fallback and placeholder interpolation. */
export declare function resolveLocaleMessage(locale: FlowDeskLocaleCode, key: string, params?: FlowDeskLocaleParams, overrides?: FlowDeskLocaleOverrides): string;
/** Create an isolated reactive locale context with readonly locale ref and explicit mutator. */
export declare function createFlowDeskLocaleContext(options?: CreateFlowDeskLocaleOptions): FlowDeskLocaleContext;
/** Provide a scoped FlowDesk locale context to descendant components during setup. */
export declare function provideFlowDeskLocale(initialLocale?: FlowDeskLocaleCode | string, overrides?: FlowDeskLocaleOverrides): FlowDeskLocaleContext;
/** Inject the nearest provided FlowDesk locale context, falling back to an isolated zh-CN context when absent. */
export declare function useFlowDeskLocale(fallbackLocale?: FlowDeskLocaleCode | string): FlowDeskLocaleContext;

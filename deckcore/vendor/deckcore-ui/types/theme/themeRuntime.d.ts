/** DeckCore theme application, user preferences and isolated container state. */
import { type Ref } from 'vue';
import { type FlowDeskBackgroundFx, type FlowDeskClickFx, type FlowDeskThemeDensity, type FlowDeskThemePreset, type FlowDeskThemeRadiusScale, type FlowDeskThemeShellStyle } from './themePresets';
export * from './themePresets';
export interface FlowDeskThemeConfig {
    preset?: FlowDeskThemePreset;
    backgroundFx?: FlowDeskBackgroundFx;
    clickFx?: FlowDeskClickFx;
    borderBeam?: boolean;
    density?: FlowDeskThemeDensity;
    brandPrimary?: string | null;
    radiusScale?: FlowDeskThemeRadiusScale;
    shellStyle?: FlowDeskThemeShellStyle;
    darkTextBrightness?: number;
    customTokens?: Record<string, string>;
}
export interface ResolvedFlowDeskThemeConfig {
    preset: FlowDeskThemePreset;
    backgroundFx: FlowDeskBackgroundFx;
    clickFx: FlowDeskClickFx;
    borderBeam: boolean;
    density: FlowDeskThemeDensity;
    radiusScale: FlowDeskThemeRadiusScale;
    shellStyle: FlowDeskThemeShellStyle;
    darkTextBrightness: number;
    brandPrimary?: string;
    customTokens?: Record<string, string>;
}
export declare const DARK_TEXT_BRIGHTNESS_MIN = 70;
export declare const DARK_TEXT_BRIGHTNESS_MAX = 100;
export declare const DEFAULT_DARK_TEXT_BRIGHTNESS = 90;
export declare const DEFAULT_FLOWDESK_THEME: ResolvedFlowDeskThemeConfig;
export declare const THEME_BACKGROUND_FX_OPTIONS: ReadonlyArray<{
    value: FlowDeskBackgroundFx;
    label: string;
    hint: string;
}>;
export declare const THEME_CLICK_FX_OPTIONS: ReadonlyArray<{
    value: FlowDeskClickFx;
    label: string;
    hint: string;
}>;
export interface FlowDeskVibePreset {
    key: string;
    label: string;
    description: string;
    patch: Partial<FlowDeskThemeConfig>;
}
export declare const THEME_VIBE_PRESETS: ReadonlyArray<FlowDeskVibePreset>;
export declare const THEME_DENSITY_OPTIONS: ReadonlyArray<{
    value: FlowDeskThemeDensity;
    label: string;
    hint: string;
}>;
export declare const THEME_RADIUS_OPTIONS: ReadonlyArray<{
    value: FlowDeskThemeRadiusScale;
    label: string;
}>;
export declare const BRAND_COLOR_PRESETS: ReadonlyArray<{
    label: string;
    value: string;
}>;
/** Returns the isolated theme state previously applied to a non-root container, if any. */
export declare function getFlowDeskContainerThemeState(target: HTMLElement): ResolvedFlowDeskThemeConfig | null;
export interface RgbColor {
    r: number;
    g: number;
    b: number;
}
export declare function normalizeHexColor(input: string | null | undefined): string | undefined;
export declare function hexToRgb(hex: string): RgbColor | null;
/** Calculate WCAG contrast ratio between two hex colors. */
export declare function getHexContrastRatio(hexA: string, hexB: string): number;
/** Blend a foreground hex over an opaque background hex using [0..1] alpha. */
export declare function blendHexOver(fgHex: string, bgHex: string, alpha: number): string;
/** Derive an AA-compliant brand palette across primary, hover, active, soft, and tag foreground tokens. */
export declare function deriveBrandPalette(hex: string, darkMode?: boolean): Record<string, string> | null;
export declare function sanitizeDarkTextBrightness(value: unknown): number;
/** Derive dark-mode typography colors from a brightness percentage in [70..100]. */
export declare function deriveDarkTextPalette(brightness: number): Record<string, string>;
export declare function sanitizeThemeConfig(config?: FlowDeskThemeConfig): ResolvedFlowDeskThemeConfig;
/** Apply theme preset, surface material, density, radius scale, brand color and custom CSS tokens to the root element. */
export declare function applyFlowDeskTheme(config?: FlowDeskThemeConfig, target?: HTMLElement | null): ResolvedFlowDeskThemeConfig;
export declare function getFlowDeskThemeState(): Readonly<Ref<ResolvedFlowDeskThemeConfig>>;
export declare function loadStoredFlowDeskTheme(): FlowDeskThemeConfig | null;
export declare function saveStoredFlowDeskTheme(config: FlowDeskThemeConfig): void;
export declare function clearStoredFlowDeskTheme(): void;
/** Patch active theme preferences while preserving an explicitly cleared brandPrimary across unrelated edits. */
export declare function patchFlowDeskTheme(patch: Partial<FlowDeskThemeConfig>, persist?: boolean, target?: HTMLElement | null): ResolvedFlowDeskThemeConfig;
/** Select a theme preset without altering the user's chosen surface material or FX settings. */
export declare function selectFlowDeskPreset(preset: FlowDeskThemePreset, persist?: boolean): ResolvedFlowDeskThemeConfig;
/** Clear user overrides and re-apply tenant bootstrap / default theme. */
export declare function resetFlowDeskTheme(bootstrapTheme?: FlowDeskThemeConfig): ResolvedFlowDeskThemeConfig;
/** Resolve startup theme by merging default mid-office settings, optional tenant bootstrap theme, and user preference. */
export declare function resolveInitialFlowDeskTheme(bootstrapTheme?: FlowDeskThemeConfig): ResolvedFlowDeskThemeConfig;

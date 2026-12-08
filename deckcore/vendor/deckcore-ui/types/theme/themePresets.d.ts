export type DeckCoreBuiltinThemePreset = 'light' | 'slate-pro' | 'warm-ivory' | 'mint-breeze' | 'aurora-glass' | 'crystal-mist' | 'robin-feather' | 'dark' | 'midnight-indigo' | 'obsidian-gold' | 'nord-frost' | 'neon-glass' | 'velvet-aurora' | 'robin-night';
export type FlowDeskThemePreset = DeckCoreBuiltinThemePreset | (string & {});
export type FlowDeskThemeMode = 'light' | 'dark';
export type FlowDeskBackgroundFx = 'none' | 'aurora' | 'mesh-grid' | 'starfield';
export type FlowDeskClickFx = 'none' | 'ripple' | 'spark';
export type FlowDeskThemeDensity = 'compact' | 'default' | 'comfortable';
export type FlowDeskThemeRadiusScale = 'rounded' | 'sharp';
export type FlowDeskThemeShellStyle = 'classic' | 'deckcore';
export interface FlowDeskThemePresetOption {
    value: FlowDeskThemePreset;
    label: string;
    description: string;
    mode: FlowDeskThemeMode;
    /** Solid button fill; distinct from decorative preview colors. */
    actionPrimary?: string;
    /** Brand highlight used for decorative previews. */
    accentPrimary?: string;
    defaultPrimary: string;
    /** Mini-card preview swatches: [canvas, surface, sidebar, primary] */
    swatches: readonly [string, string, string, string];
    /** Optional ambient aura colors for dynamic background FX */
    auraSwatches?: readonly [string, string];
}
/** Public extension protocol; legacy preset options remain accepted by the registry. */
export interface DeckCoreThemePresetDefinition extends Omit<FlowDeskThemePresetOption, 'defaultPrimary'> {
    defaultPrimary?: string;
    extends?: DeckCoreBuiltinThemePreset;
    tokens?: Record<string, string>;
    source?: string;
    schemaVersion?: number;
}
/** Normalized registry definition; registered extensions are immutable. */
export interface DeckCoreResolvedThemePreset extends FlowDeskThemePresetOption {
    actionPrimary: string;
    accentPrimary: string;
    extends?: DeckCoreBuiltinThemePreset;
    tokens?: Readonly<Record<string, string>>;
    source?: string;
    schemaVersion?: number;
}
/** Permanent built-in presets; IDs remain stable; preview swatches track the applied surface palette. */
export declare const THEME_PRESET_OPTIONS: ReadonlyArray<DeckCoreResolvedThemePreset>;
/** Monotonic reactive version for integrations that cache preset metadata. */
export declare const themePresetVersion: Readonly<import("vue").Ref<number, number>>;
/** Reactive snapshot consumed by theme pickers and the workshop. */
export declare const themePresets: import("vue").ComputedRef<readonly DeckCoreResolvedThemePreset[]>;
/** List built-in and registered presets in display order. */
export declare function listThemePresets(): readonly DeckCoreResolvedThemePreset[];
/** Resolve unknown or uninstalled IDs to the built-in light preset. */
export declare function getThemePresetOption(preset: string | null | undefined): DeckCoreResolvedThemePreset;
/** Determine mode using the current registry, including external presets. */
export declare function isDarkThemePreset(preset: string | null | undefined): boolean;
/** Register an immutable theme; duplicate and built-in IDs are rejected to preserve host contracts. */
export declare function registerThemePreset(definition: DeckCoreThemePresetDefinition): () => void;
/** Remove an external preset. Built-in IDs are permanent; missing IDs are harmless. */
export declare function unregisterThemePreset(id: string): boolean;

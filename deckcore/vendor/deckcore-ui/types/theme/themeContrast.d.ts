export interface DeckCoreThemeContrast {
    primaryHex: string | null;
    buttonRatio: string;
    textRatio: string;
    aaCompliant: boolean;
    measurable: boolean;
}
/** Inspect actual button foreground/fill and brand text/surface colors in a rendered theme scope. */
export declare function inspectThemeContrast(target: HTMLElement): DeckCoreThemeContrast;
/** Refresh after theme DOM writes and external style changes; dispose observers with the workshop. */
export declare function useThemeContrast(target?: () => HTMLElement | null): Readonly<import("vue").Ref<{
    readonly primaryHex: string | null;
    readonly buttonRatio: string;
    readonly textRatio: string;
    readonly aaCompliant: boolean;
    readonly measurable: boolean;
}, {
    readonly primaryHex: string | null;
    readonly buttonRatio: string;
    readonly textRatio: string;
    readonly aaCompliant: boolean;
    readonly measurable: boolean;
}>>;

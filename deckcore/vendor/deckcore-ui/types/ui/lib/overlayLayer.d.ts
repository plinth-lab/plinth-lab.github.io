/** DeckCore overlay stacking and optional container-aware portal resolution. */
import { type Ref } from 'vue';
export type FdOverlayKind = 'dropdown' | 'contextMenu' | 'popover' | 'tooltip';
export interface FdModalOverlayLayer {
    modalZIndex: Ref<number>;
    portalTarget: Ref<HTMLElement | undefined>;
}
export declare function getTopModalZIndex(): number;
/** Allocate and provide a stacked z-index + portal host for overlays rendered inside a modal/drawer. */
export declare function useProvideFdModalLayer(isOpen: () => boolean, portalTarget: Ref<HTMLElement | undefined>): {
    modalZIndex: import("vue").ComputedRef<number>;
};
/** Resolve the nearest local theme boundary, preserving body portals for root-only hosts. */
export declare function resolveOverlayPortalTarget(anchor?: Element | null): HTMLElement | 'body';
/** Resolve portal target and z-index so popovers/menus inside dialogs sit above the modal & stay inside its focus scope. */
export declare function useFdOverlayLayer(kind: FdOverlayKind, explicitTo?: () => string | HTMLElement | undefined, themeAnchor?: () => Element | null | undefined): {
    portalTarget: import("vue").ComputedRef<string | HTMLElement>;
    zIndex: import("vue").ComputedRef<number>;
};

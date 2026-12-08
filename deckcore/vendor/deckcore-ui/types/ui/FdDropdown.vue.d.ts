/** Accessible dropdown action menu built on Reka DropdownMenu primitives and semantic overlay z-index stacking. */
import type { Component } from 'vue';
/** Menu entry metadata shared across `FdDropdown` and `FdContextMenu`. */
export interface FdMenuOption {
    key: string;
    label?: string;
    icon?: Component;
    disabled?: boolean;
    danger?: boolean;
    divided?: boolean;
    type?: 'item' | 'separator' | 'label';
}
type __VLS_Props = {
    items?: FdMenuOption[];
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    to?: string | HTMLElement;
    contentClass?: string;
};
type __VLS_ModelProps = {
    'open'?: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_14: {}, __VLS_16: {}, __VLS_30: {};
type __VLS_Slots = {} & {
    trigger?: (props: typeof __VLS_14) => any;
} & {
    default?: (props: typeof __VLS_16) => any;
} & {
    content?: (props: typeof __VLS_30) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (key: string, item: FdMenuOption) => any;
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onSelect?: ((key: string, item: FdMenuOption) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

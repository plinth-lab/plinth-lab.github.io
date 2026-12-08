/** Accessible tabbed navigation with line, pill, and card visual styles powered by Reka Tabs. */
import type { Component } from 'vue';
/** Tab item descriptor for `FdTabs`. */
export interface FdTabItem {
    value: string | number;
    label: string;
    disabled?: boolean;
    icon?: Component;
    badge?: string | number;
}
type __VLS_Props = {
    items?: FdTabItem[];
    variant?: 'line' | 'pill' | 'card';
    size?: 'sm' | 'md';
    listClass?: string;
};
type __VLS_ModelProps = {
    modelValue?: string | number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_27: {}, __VLS_36: `tab-${string}`, __VLS_37: {
    tab: FdTabItem;
};
type __VLS_Slots = {} & {
    [K in NonNullable<typeof __VLS_36>]?: (props: typeof __VLS_37) => any;
} & {
    default?: (props: typeof __VLS_27) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (value: string | number) => any;
    "update:modelValue": (value: string | number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onChange?: ((value: string | number) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

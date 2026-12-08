/** Contextual selection actions with a sticky, keyboard-accessible surface. */
import type { Component } from 'vue';
/** An action available for the current selection. */
export interface FdBulkActionItem {
    key: string;
    label: string;
    variant?: 'default' | 'primary' | 'danger' | 'secondary' | 'ghost';
    icon?: Component;
    disabled?: boolean;
    loading?: boolean;
}
type __VLS_Props = {
    selectedCount: number;
    actions?: readonly FdBulkActionItem[];
    unitLabel?: string;
    sticky?: boolean;
    clearText?: string;
    showWhenEmpty?: boolean;
};
declare var __VLS_31: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_31) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    clear: () => any;
    action: (key: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClear?: (() => any) | undefined;
    onAction?: ((key: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

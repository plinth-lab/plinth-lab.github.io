/** Accessible step navigation with optional per-step content and explicit numeric values. */
import type { Component } from 'vue';
/** A navigable step; omitted values use a one-based position. */
export interface FdStepItem {
    value?: number;
    title: string;
    description?: string;
    icon?: Component;
    disabled?: boolean;
    completed?: boolean;
}
type __VLS_Props = {
    steps: readonly FdStepItem[];
    orientation?: 'horizontal' | 'vertical';
    linear?: boolean;
    compact?: boolean;
};
type __VLS_ModelProps = {
    modelValue?: number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_57: `step-${number}`, __VLS_58: {
    step: number;
}, __VLS_60: {
    step: number;
};
type __VLS_Slots = {} & {
    [K in NonNullable<typeof __VLS_57>]?: (props: typeof __VLS_58) => any;
} & {
    content?: (props: typeof __VLS_60) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (step: number) => any;
    "update:modelValue": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onChange?: ((step: number) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

import { type FdFilterFieldDef, type FdFilterGroup } from './lib/filterBuilder';
type __VLS_Props = {
    fields: readonly FdFilterFieldDef[];
    maxDepth?: number;
    disabled?: boolean;
    compact?: boolean;
    depth?: number;
};
type __VLS_ModelProps = {
    modelValue?: FdFilterGroup;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_14: {};
type __VLS_Slots = {} & {
    'group-actions'?: (props: typeof __VLS_14) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (group: FdFilterGroup) => any;
    "update:modelValue": (value: FdFilterGroup) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onChange?: ((group: FdFilterGroup) => any) | undefined;
    "onUpdate:modelValue"?: ((value: FdFilterGroup) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

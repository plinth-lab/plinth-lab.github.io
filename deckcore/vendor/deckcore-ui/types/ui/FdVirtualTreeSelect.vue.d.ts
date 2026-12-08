import { type CSSProperties } from 'vue';
export interface FdTreePropsMap {
    value?: string;
    label?: string;
    children?: string;
    disabled?: string;
}
type __VLS_Props = {
    modelValue?: unknown;
    data?: ReadonlyArray<any>;
    props?: FdTreePropsMap | Record<string, unknown> | any;
    nodeKey?: string;
    multiple?: boolean;
    showCheckbox?: boolean;
    checkStrictly?: boolean;
    clearable?: boolean;
    filterable?: boolean;
    collapseTags?: boolean;
    maxCollapseTags?: number;
    defaultExpandAll?: boolean;
    defaultExpandedKeys?: ReadonlyArray<string | number>;
    disabled?: boolean;
    placeholder?: string;
    emptyText?: string;
    itemHeight?: number;
    size?: 'sm' | 'md';
    popperClass?: string;
    popperStyle?: string | CSSProperties;
    id?: string;
    name?: string;
    to?: string | HTMLElement;
};
declare var __VLS_16: {}, __VLS_45: {}, __VLS_77: {
    node: {
        level: number;
        isLeaf: boolean;
        label: string;
        data: any;
    };
    data: any;
};
type __VLS_Slots = {} & {
    tag?: (props: typeof __VLS_16) => any;
} & {
    header?: (props: typeof __VLS_45) => any;
} & {
    default?: (props: typeof __VLS_77) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    clear: () => any;
    change: (value: unknown) => any;
    "update:modelValue": (value: unknown) => any;
    "visible-change": (visible: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClear?: (() => any) | undefined;
    onChange?: ((value: unknown) => any) | undefined;
    "onUpdate:modelValue"?: ((value: unknown) => any) | undefined;
    "onVisible-change"?: ((visible: boolean) => any) | undefined;
}>, {
    size: "sm" | "md";
    data: ReadonlyArray<any>;
    disabled: boolean;
    placeholder: string;
    clearable: boolean;
    multiple: boolean;
    filterable: boolean;
    collapseTags: boolean;
    maxCollapseTags: number;
    itemHeight: number;
    emptyText: string;
    nodeKey: string;
    showCheckbox: boolean;
    checkStrictly: boolean;
    defaultExpandAll: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

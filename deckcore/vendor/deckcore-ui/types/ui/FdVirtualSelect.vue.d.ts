import { type CSSProperties } from 'vue';
export interface FdVirtualSelectOption {
    label?: string;
    value?: string | number;
    disabled?: boolean;
    options?: FdVirtualSelectOption[];
    children?: FdVirtualSelectOption[];
}
type __VLS_Props = {
    modelValue?: unknown;
    options?: FdVirtualSelectOption[];
    multiple?: boolean;
    clearable?: boolean;
    filterable?: boolean;
    filterMethod?: (query: string) => void;
    remote?: boolean;
    remoteMethod?: (query: string) => void;
    loading?: boolean;
    collapseTags?: boolean;
    maxCollapseTags?: number;
    allowCreate?: boolean;
    itemHeight?: number;
    disabled?: boolean;
    placeholder?: string;
    emptyText?: string;
    size?: 'sm' | 'md';
    popperClass?: string;
    popperStyle?: string | CSSProperties;
    id?: string;
    name?: string;
    to?: string | HTMLElement;
};
declare var __VLS_16: {}, __VLS_52: {}, __VLS_69: {
    item: FdVirtualSelectOption;
};
type __VLS_Slots = {} & {
    tag?: (props: typeof __VLS_16) => any;
} & {
    header?: (props: typeof __VLS_52) => any;
} & {
    default?: (props: typeof __VLS_69) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    open: () => void;
    close: () => void;
    focus: () => void | undefined;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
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
    loading: boolean;
    disabled: boolean;
    placeholder: string;
    clearable: boolean;
    options: FdVirtualSelectOption[];
    multiple: boolean;
    filterable: boolean;
    remote: boolean;
    collapseTags: boolean;
    maxCollapseTags: number;
    itemHeight: number;
    emptyText: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

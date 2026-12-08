export interface FdSelectOption {
    label: string;
    value: string | number;
    disabled?: boolean;
    badge?: string;
}
export interface FdSelectGroup {
    label: string;
    options: readonly FdSelectOption[];
}
type __VLS_Props = {
    options?: readonly FdSelectOption[];
    groups?: readonly FdSelectGroup[];
    placeholder?: string;
    disabled?: boolean;
    clearable?: boolean;
    size?: 'sm' | 'md' | 'lg';
    to?: string | HTMLElement;
    contentClass?: string;
};
type __VLS_ModelProps = {
    modelValue?: string | number | null | undefined;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    clear: () => any;
    change: (value: string | number) => any;
    "update:modelValue": (value: string | number | null | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onChange?: ((value: string | number) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number | null | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

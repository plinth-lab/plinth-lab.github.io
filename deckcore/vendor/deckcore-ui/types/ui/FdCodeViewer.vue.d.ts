/** 查看器支持的语法模式。 */
export type FdCodeLanguage = 'json' | 'sql' | 'text';
type __VLS_Props = {
    modelValue?: string;
    code?: string;
    language?: FdCodeLanguage;
    editable?: boolean;
    height?: string;
    maxHeight?: string;
    lineNumbers?: boolean;
    foldable?: boolean;
    title?: string;
    showToolbar?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    copy: (text: string) => any;
    "update:modelValue": (value: string) => any;
    format: (formatted: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onCopy?: ((text: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    onFormat?: ((formatted: string) => any) | undefined;
}>, {
    height: string;
    editable: boolean;
    language: FdCodeLanguage;
    lineNumbers: boolean;
    foldable: boolean;
    showToolbar: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

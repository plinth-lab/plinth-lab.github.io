/** 一次批量输入中成功、重复与超限的标签数量。 */
export interface FdTagInputStats {
    added: number;
    duplicatesSkipped: number;
    rejected: number;
}
type __VLS_Props = {
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    dedupe?: boolean;
    maxTags?: number;
    splitRegex?: RegExp;
    showCount?: boolean;
    copyable?: boolean;
    clearable?: boolean;
    size?: 'sm' | 'md';
};
type __VLS_ModelProps = {
    modelValue?: string[];
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (tags: string[]) => any;
    "update:modelValue": (value: string[]) => any;
    batchPaste: (stats: FdTagInputStats) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onChange?: ((tags: string[]) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string[]) => any) | undefined;
    onBatchPaste?: ((stats: FdTagInputStats) => any) | undefined;
}>, {
    size: "sm" | "md";
    placeholder: string;
    clearable: boolean;
    showCount: boolean;
    dedupe: boolean;
    splitRegex: RegExp;
    copyable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

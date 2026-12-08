type __VLS_Props = {
    currentPage?: number;
    pageSize?: number;
    total?: number;
    totalLabel?: string;
    pageSizes?: number[];
    disabled?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "current-change": (page: number) => any;
    "size-change": (size: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onCurrent-change"?: ((page: number) => any) | undefined;
    "onSize-change"?: ((size: number) => any) | undefined;
}>, {
    disabled: boolean;
    currentPage: number;
    pageSize: number;
    total: number;
    totalLabel: string;
    pageSizes: number[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

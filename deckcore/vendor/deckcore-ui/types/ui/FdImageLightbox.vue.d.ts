/** 一张预览图片的地址、可访问文本和可选元信息。 */
export interface FdLightboxImage {
    src: string;
    alt?: string;
    title?: string;
    width?: number;
    height?: number;
    sizeText?: string;
}
type __VLS_Props = {
    images?: readonly FdLightboxImage[];
    src?: string;
    minScale?: number;
    maxScale?: number;
    loop?: boolean;
};
type __VLS_ModelProps = {
    'open'?: boolean;
    'index'?: number;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    "update:index": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    "onUpdate:index"?: ((value: number) => any) | undefined;
}>, {
    loop: boolean;
    images: readonly FdLightboxImage[];
    minScale: number;
    maxScale: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

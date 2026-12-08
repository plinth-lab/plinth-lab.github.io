export type FdConfirmTone = 'question' | 'info' | 'success' | 'warning' | 'error';
export type FdConfirmMode = 'confirm' | 'alert';
type __VLS_Props = {
    mode?: FdConfirmMode;
    tone?: FdConfirmTone;
    title?: string;
    message?: string;
    confirmText?: string;
    cancelText?: string;
    danger?: boolean;
    closeOnEscape?: boolean;
    zIndex?: number;
    to?: string | HTMLElement;
    containerClass?: string;
    contentClass?: string;
};
type __VLS_ModelProps = {
    'open'?: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    cancel: () => any;
    "update:open": (value: boolean) => any;
    confirm: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onCancel?: (() => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onConfirm?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

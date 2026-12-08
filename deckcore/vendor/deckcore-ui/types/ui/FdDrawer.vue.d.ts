type __VLS_Props = {
    title?: string;
    description?: string;
    side?: 'right' | 'left' | 'top' | 'bottom';
    size?: string | number;
    closeOnClickOutside?: boolean;
    closeOnEscape?: boolean;
    showClose?: boolean;
    to?: string | HTMLElement;
    overlayClass?: string;
    contentClass?: string;
};
type __VLS_ModelProps = {
    'open'?: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare var __VLS_16: {}, __VLS_57: {
    title: string;
    description: string;
}, __VLS_124: {}, __VLS_126: {};
type __VLS_Slots = {} & {
    trigger?: (props: typeof __VLS_16) => any;
} & {
    header?: (props: typeof __VLS_57) => any;
} & {
    default?: (props: typeof __VLS_124) => any;
} & {
    footer?: (props: typeof __VLS_126) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    close: () => any;
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

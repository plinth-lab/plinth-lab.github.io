type __VLS_Props = {
    direction?: 'horizontal' | 'vertical';
    defaultSizes?: [number, number];
    minSizes?: [number, number];
    maxSizes?: [number, number];
    collapsible?: boolean;
    autoSaveId?: string;
    disabled?: boolean;
    class?: string;
};
declare var __VLS_16: {}, __VLS_18: {}, __VLS_37: {}, __VLS_39: {};
type __VLS_Slots = {} & {
    first?: (props: typeof __VLS_16) => any;
} & {
    left?: (props: typeof __VLS_18) => any;
} & {
    second?: (props: typeof __VLS_37) => any;
} & {
    right?: (props: typeof __VLS_39) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    layout: (sizes: number[]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onLayout?: ((sizes: number[]) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

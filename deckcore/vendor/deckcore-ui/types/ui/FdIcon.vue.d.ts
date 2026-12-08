import { type Component } from 'vue';
declare const SIZE_MAP: {
    readonly xs: 12;
    readonly sm: 14;
    readonly md: 16;
    readonly lg: 20;
};
type __VLS_Props = {
    icon: Component;
    size?: keyof typeof SIZE_MAP | number;
    spin?: boolean;
    class?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

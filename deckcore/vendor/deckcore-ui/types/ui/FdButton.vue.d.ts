import { type VariantProps } from 'class-variance-authority';
declare const buttonVariants: (props?: ({
    variant?: "default" | "link" | "primary" | "secondary" | "ghost" | "danger" | null | undefined;
    size?: "xs" | "sm" | "md" | "lg" | "icon" | null | undefined;
    block?: boolean | null | undefined;
} & import("class-variance-authority/dist/types.js").ClassProp) | undefined) => string;
type ButtonVariants = VariantProps<typeof buttonVariants>;
type __VLS_Props = {
    variant?: ButtonVariants['variant'];
    size?: ButtonVariants['size'];
    block?: boolean;
    loading?: boolean;
    disabled?: boolean;
    nativeType?: 'button' | 'submit' | 'reset';
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

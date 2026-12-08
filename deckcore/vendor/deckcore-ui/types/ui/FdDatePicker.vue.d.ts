import { type FdDatePresetKey } from './lib/datePresets';
type __VLS_Props = {
    modelValue?: string | number | Date | [string, string] | null;
    type?: 'date' | 'datetime' | 'week' | 'month' | 'year' | 'daterange' | 'datetimerange';
    range?: boolean;
    /** Displays range quick shortcuts even on paired single-date pickers and emits `select-range`. */
    rangeShortcuts?: boolean;
    showShortcuts?: boolean;
    shortcuts?: readonly FdDatePresetKey[];
    format?: string;
    valueFormat?: string;
    placeholder?: string;
    clearable?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    editable?: boolean;
    showWeekNumber?: boolean;
    hideIcon?: boolean;
    defaultValue?: Date;
    size?: 'sm' | 'md';
    id?: string;
    name?: string;
    to?: string | HTMLElement;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    blur: (event: FocusEvent) => any;
    change: (value: string | [string, string]) => any;
    "update:modelValue": (value: string | [string, string]) => any;
    "visible-change": (visible: boolean) => any;
    "select-range": (range: [string, string]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onChange?: ((value: string | [string, string]) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | [string, string]) => any) | undefined;
    "onVisible-change"?: ((visible: boolean) => any) | undefined;
    "onSelect-range"?: ((range: [string, string]) => any) | undefined;
}>, {
    size: "sm" | "md";
    disabled: boolean;
    type: "date" | "datetime" | "week" | "month" | "year" | "daterange" | "datetimerange";
    placeholder: string;
    readonly: boolean;
    clearable: boolean;
    showShortcuts: boolean;
    shortcuts: readonly FdDatePresetKey[];
    editable: boolean;
    showWeekNumber: boolean;
    hideIcon: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

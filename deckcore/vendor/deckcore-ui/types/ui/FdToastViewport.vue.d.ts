/** Notification tone, including persistent asynchronous progress. */
export type FdToastType = 'success' | 'warning' | 'info' | 'error' | 'loading';
/** Public notification content shared with the overlay host. */
export interface FdToastEntry {
    id: string;
    type: FdToastType;
    message: string;
    customClass?: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void | Promise<void>;
    };
    undo?: {
        label?: string;
        onUndo: () => void | Promise<void>;
    };
    loading?: boolean;
}
type __VLS_Props = {
    toasts?: readonly FdToastEntry[];
    zIndex?: number;
    maxVisible?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    pause: (id: string) => any;
    clickToast: (entry: FdToastEntry) => any;
    dismiss: (id: string) => any;
    resume: (id: string) => any;
    undo: (entry: FdToastEntry) => any;
    action: (entry: FdToastEntry) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onPause?: ((id: string) => any) | undefined;
    onClickToast?: ((entry: FdToastEntry) => any) | undefined;
    onDismiss?: ((id: string) => any) | undefined;
    onResume?: ((id: string) => any) | undefined;
    onUndo?: ((entry: FdToastEntry) => any) | undefined;
    onAction?: ((entry: FdToastEntry) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

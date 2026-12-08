/** High-density virtualized data grid with sticky pinned left/right columns and custom cell renderers. */
import { type VNodeChild } from 'vue';
/** Public column contract accepted by `FdDataGrid` and exposed from `@flowdesk/ui`. */
export interface FdDataGridColumn {
    key: string;
    dataKey?: string;
    title?: string;
    width: number;
    fixed?: 'left' | 'right' | boolean;
    align?: 'left' | 'center' | 'right';
    headerClass?: string;
    class?: string;
    headerCellRenderer?: (params: {
        column: FdDataGridColumn;
        columnIndex: number;
    }) => VNodeChild;
    cellRenderer?: (params: {
        rowData: Record<string, unknown>;
        rowIndex: number;
        column: FdDataGridColumn;
        columnIndex: number;
        cellData: unknown;
    }) => VNodeChild;
    [key: string]: unknown;
}
type __VLS_Props = {
    columns: FdDataGridColumn[];
    data: Array<Record<string, unknown>>;
    fixedData?: Array<Record<string, unknown>>;
    rowKey?: string | ((row: Record<string, unknown>, index: number) => string | number);
    rowHeight?: number;
    headerHeight?: number;
    estimatedRowHeight?: number;
    loading?: boolean;
    rowClass?: (params: {
        rowData: Record<string, unknown>;
        rowIndex: number;
    }) => string;
    rowEventHandlers?: Record<string, (params: {
        rowData: Record<string, unknown>;
        rowIndex: number;
        event: Event;
    }) => void>;
    emptyText?: string;
};
declare var __VLS_16: {};
type __VLS_Slots = {} & {
    empty?: (props: typeof __VLS_16) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {
    scrollTo: (opts: {
        scrollTop?: number;
        scrollLeft?: number;
    }) => void;
    scrollToTop: (top: number) => void;
    scrollToRow: (index: number) => void;
    getScrollElement: () => HTMLElement | null;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    scroll: (payload: {
        scrollLeft: number;
        scrollTop: number;
        target: HTMLElement;
    }) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onScroll?: ((payload: {
        scrollLeft: number;
        scrollTop: number;
        target: HTMLElement;
    }) => any) | undefined;
}>, {
    loading: boolean;
    emptyText: string;
    rowKey: string | ((row: Record<string, unknown>, index: number) => string | number);
    rowHeight: number;
    headerHeight: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

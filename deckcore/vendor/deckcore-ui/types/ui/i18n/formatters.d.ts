import type { FlowDeskLocaleCode } from './locale';
export interface FlowDeskTimezoneOption {
    value: string;
    label: string;
    offsetHint: string;
}
export declare const FLOWDESK_TIMEZONE_OPTIONS: ReadonlyArray<FlowDeskTimezoneOption>;
/** Reactive read-only ref for the user's currently selected display timezone. */
export declare function useFlowDeskTimeZone(): {
    timeZone: Readonly<import("vue").Ref<string, string>>;
    options: readonly FlowDeskTimezoneOption[];
    setTimeZone: typeof setFlowDeskTimeZone;
};
/** Update and persist the display timezone; invalid IANA names are rejected safely. */
export declare function setFlowDeskTimeZone(nextTimeZone: string): boolean;
/**
 * Format a Date, Unix timestamp (seconds or ms), or ISO string in the target IANA timezone.
 */
export declare function formatDateTimeInZone(input: Date | number | string | null | undefined, options?: {
    timeZone?: string;
    locale?: FlowDeskLocaleCode;
    includeSeconds?: boolean;
}): string;
/** Format a numeric value with locale grouping and fixed/bounded fraction digits. */
export declare function formatNumberLocale(value: number | string | null | undefined, options?: {
    locale?: FlowDeskLocaleCode;
    maximumFractionDigits?: number;
    minimumFractionDigits?: number;
}): string;
/** Format a monetary amount using ISO-4217 currency code (e.g. USD, CNY, JPY, EUR). */
export declare function formatCurrencyLocale(amount: number | string | null | undefined, currency?: string, options?: {
    locale?: FlowDeskLocaleCode;
    maximumFractionDigits?: number;
}): string;

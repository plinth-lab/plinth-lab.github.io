/** 本地日历日期快捷范围；按日历日运算以跨越夏令时与月末。 */
/** 日期范围快捷项的稳定标识。 */
export type FdDatePresetKey = 'today' | 'yesterday' | 'last7d' | 'last30d' | 'thisMonth' | 'lastMonth';
/** 可直接用于界面渲染的日期范围快捷项。 */
export interface FdDateRangePreset {
    key: FdDatePresetKey;
    label: string;
    range: [string, string];
}
/** 近 N 天含今天，本月截至今天；datetime 包含起止日的完整时间。 */
export declare function resolveDateRangePreset(key: FdDatePresetKey, now?: Date, format?: 'date' | 'datetime'): [string, string];
/** 按产品约定顺序构建六个默认快捷范围。 */
export declare function buildDefaultDateRangePresets(now?: Date, format?: 'date' | 'datetime'): FdDateRangePreset[];

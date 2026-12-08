/** UI 层独立的 POSIX Cron 解析器，与 devToolbox 的既有行为保持一致。 */
/** 单个字段的取值范围、中文解释与校验结果。 */
export interface CrontabFieldInfo {
    key: 'minute' | 'hour' | 'dayOfMonth' | 'month' | 'dayOfWeek';
    label: string;
    raw: string;
    range: string;
    description: string;
    valid: boolean;
    error?: string;
}
/** 固定时区下的一次触发时间及相对时间说明。 */
export interface CrontabNextRun {
    timestampMs: number;
    formatted: string;
    weekday: string;
    relative: string;
}
/** 纯解析结果；校验失败时不生成触发时间。 */
export interface CrontabParseResult {
    valid: boolean;
    error?: string;
    expression: string;
    normalized: string;
    summary: string;
    fields: CrontabFieldInfo[];
    nextRuns: CrontabNextRun[];
}
/** 常用 POSIX 五字段表达式，供可视化编辑器直接选择。 */
export declare const CRON_QUICK_PRESETS: readonly [{
    readonly label: "每分钟";
    readonly expression: "* * * * *";
}, {
    readonly label: "每5分钟";
    readonly expression: "*/5 * * * *";
}, {
    readonly label: "每小时整点";
    readonly expression: "0 * * * *";
}, {
    readonly label: "每天 00:00";
    readonly expression: "0 0 * * *";
}, {
    readonly label: "工作日 09:30";
    readonly expression: "30 9 * * 1-5";
}, {
    readonly label: "每周一 08:00";
    readonly expression: "0 8 * * 1";
}, {
    readonly label: "每月1日 00:00";
    readonly expression: "0 0 1 * *";
}];
/** Linux cron 支持的周期宏；@reboot 在解析器中单独处理。 */
export declare const CRON_NICKNAMES: Record<string, string>;
/**
 * 纯本地解析标准 5 段 Crontab（及 @daily/@hourly 等宏），生成中文语义与未来 N 次触发时间。
 * 遵循 POSIX/Linux cron 规则：当日与星期均非 `*` 时为“或”关系，任一满足即触发。
 */
export declare function parseCrontab(expression: string, options?: {
    nowMs?: number;
    count?: number;
    offsetMinutes?: number;
}): CrontabParseResult;

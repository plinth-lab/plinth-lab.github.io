/** DeckCore clipboard support for secure contexts and legacy modal focus scopes. */
/**
 * 兼容 HTTP 非安全上下文（如本地自定义域名）的剪贴板写入。
 * 优先使用 navigator.clipboard.writeText，不可用时自动回退到 execCommand('copy')。
 */
export declare function copyTextOffline(text: string): Promise<boolean>;

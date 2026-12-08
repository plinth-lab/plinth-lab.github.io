import { type FdConfirmMode, type FdConfirmTone } from './FdConfirm.vue';
import { type FdToastEntry, type FdToastType } from './FdToastViewport.vue';
/** Notification content, actions and timer/callback policy. */
export interface FdToastOptions {
    type?: FdToastType;
    message: string;
    description?: string;
    action?: FdToastEntry['action'];
    undo?: FdToastEntry['undo'];
    loading?: boolean;
    duration?: number;
    customClass?: string;
    onClick?: (entry: FdToastEntry) => void;
    onClose?: () => void;
}
/** Stable identity and explicit dismissal for one notification. */
export interface FdToastHandle {
    id: string;
    close: () => void;
}
/** Presentation and dismissal policy for the active confirmation dialog. */
export interface FdConfirmOptions {
    mode?: FdConfirmMode;
    tone?: FdConfirmTone;
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    danger?: boolean;
    closeOnEscape?: boolean;
    containerClass?: string;
    contentClass?: string;
}
/** Show a toast; progress waits indefinitely and undo defaults to a five-second window. */
export declare function showFdToast(options: FdToastOptions): FdToastHandle;
/** Update a visible toast in place and restart its timer when its lifecycle changes. */
export declare function updateFdToast(id: string, patch: Partial<FdToastOptions>): boolean;
/** Messages may derive settled copy from the task result or rejection. */
export interface FdToastPromiseMessages<T> {
    loading: string;
    success: string | ((value: T) => string);
    error: string | ((error: unknown) => string);
}
/** Track a promise with one stable toast, preserving its result or original rejection. */
export declare function showFdToastPromise<T>(task: Promise<T> | (() => Promise<T>), messages: FdToastPromiseMessages<T>, options?: Partial<Omit<FdToastOptions, 'message' | 'type' | 'loading'>>): Promise<T>;
/** Dismiss one notification and release its timer. */
export declare function dismissFdToast(id: string): boolean;
/** Dismiss all notifications, tolerating consumer cleanup failures. */
export declare function dismissAllFdToasts(): boolean;
/** Report whether any notification remains in the host. */
export declare function hasVisibleFdToasts(): boolean;
/** Replace the active confirmation and resolve its predecessor as cancelled. */
export declare function showFdConfirm(options: FdConfirmOptions): Promise<boolean>;
/** Report whether a confirmation is awaiting an answer. */
export declare function hasVisibleFdConfirm(): boolean;
/** Cancel the visible confirmation if its escape policy allows it. */
export declare function closeVisibleFdConfirm(): boolean;
/** Handle capture-phase Escape for active confirm dialogs while respecting closeOnEscape: false. */
export declare function handleFdConfirmEscape(): boolean;
/** Release host state, timers and DOM for isolated component tests. */
export declare function unmountFdOverlayHostForTests(): void;

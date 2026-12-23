/**
 * Cached runtime import of the headless chat core. It is not an npm dependency —
 * it is fetched from the widget host after first paint.
 */
let corePromise: Promise<any> | null = null;

export const loadChatCore = (url: string) => (corePromise ??= import(/* @vite-ignore */ url));

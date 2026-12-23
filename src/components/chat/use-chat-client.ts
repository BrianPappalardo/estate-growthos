import { useCallback, useEffect, useRef, useState } from "react";
import {
  CHAT_CORE_URL,
  CHAT_WIDGET_ID,
  LOCATION_ID,
  MARKETPLACE_URL,
  SOURCE,
} from "@/lib/chat-widget-config";
import { loadChatCore } from "./chat-core";

/**
 * Owns the single chat client for the page: creation after first paint,
 * subscription to core state, idle prefetch, and open/close helpers.
 */
export function useChatClient() {
  const clientRef = useRef<any>(null);
  const openIntentRef = useRef(false);
  const [state, setState] = useState<any>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    let client: any;

    (async () => {
      try {
        const mod = await loadChatCore(CHAT_CORE_URL);
        if (cancelled) return;
        client = mod.createChatClient({
          locationId: LOCATION_ID,
          widgetId: CHAT_WIDGET_ID,
          marketplaceUrl: MARKETPLACE_URL,
          source: SOURCE,
        });
        clientRef.current = client;
        unsubscribe = client.subscribe(setState);
        setReady(true);
        if (openIntentRef.current) {
          client.setPanelOpen(true);
          await client.open();
        }
      } catch (err) {
        if (cancelled) return;
        setState({
          error: {
            message: err instanceof Error ? err.message : "Chat could not be loaded.",
          },
        });
      }
    })();

    return () => {
      cancelled = true;
      unsubscribe?.();
      clientRef.current?.close?.();
      clientRef.current = null;
    };
  }, []);

  useEffect(() => {
    const idle = (window as any).requestIdleCallback;
    const run = () => void loadChatCore(CHAT_CORE_URL).catch(() => {});
    const handle = idle ? idle(run) : window.setTimeout(run, 2500);
    return () => {
      const cancel = (window as any).cancelIdleCallback;
      if (idle && cancel) cancel(handle);
      else window.clearTimeout(handle as number);
    };
  }, []);

  const open = useCallback(async () => {
    openIntentRef.current = true;
    const client = clientRef.current;
    if (!client) return;
    client.setPanelOpen(true);
    await client.open();
  }, []);

  const close = useCallback(() => {
    clientRef.current?.setPanelOpen?.(false);
  }, []);

  const prefetch = useCallback(() => {
    void loadChatCore(CHAT_CORE_URL).catch(() => {});
  }, []);

  return { clientRef, state, ready, open, close, prefetch };
}

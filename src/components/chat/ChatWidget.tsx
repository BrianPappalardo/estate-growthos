import { useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, X } from "lucide-react";
import { CHAT_COPY } from "@/lib/chat-widget-copy";
import { useHydrated } from "@/hooks/use-hydrated";
import { useChatClient } from "./use-chat-client";
import { ChatConversation } from "./ChatConversation";
import { ChatContactForm } from "./ChatContactForm";

export function ChatWidget() {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return <ChatWidgetInner />;
}

function ChatWidgetInner() {
  const { clientRef, state, ready, open, close, prefetch } = useChatClient();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);

  // The captcha anchor is the panel root; set it once the panel exists.
  useEffect(() => {
    if (isOpen && ready && panelRef.current) {
      clientRef.current?.setCaptchaAnchor?.(panelRef.current);
    }
  }, [isOpen, ready, clientRef]);

  const openPanel = async () => {
    setIsOpen(true);
    setTeaserDismissed(true);
    await open();
  };

  const closePanel = () => {
    setIsOpen(false);
    close();
  };

  const config = state?.config;

  let body: React.ReactNode;
  if (!config) {
    if (state?.error) {
      body = (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {state.error.message ?? "Chat could not be loaded."}
          </p>
          <button
            type="button"
            onClick={() => void clientRef.current?.open?.()}
            className="rounded-lg bg-[var(--brand-orange)] px-4 py-2 text-xs font-black text-[oklch(0.16_0.04_45)]"
          >
            Try again
          </button>
        </div>
      );
    } else {
      body = (
        <div className="flex flex-1 items-center justify-center gap-2 text-sm text-[var(--muted-foreground)]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading chat…
        </div>
      );
    }
  } else if (state?.awaitingChatTypeSelection) {
    body = (
      <div className="flex flex-1 flex-col justify-center gap-3 px-5">
        <p className="text-sm font-bold text-[var(--foreground)]">How would you like to chat?</p>
        <button
          type="button"
          onClick={() => void clientRef.current?.setActiveChatType?.("liveChat")}
          className="rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-bold text-white hover:brightness-110"
        >
          Live chat
        </button>
        <button
          type="button"
          onClick={() => void clientRef.current?.setActiveChatType?.("emailChat")}
          className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-bold text-[var(--foreground)] hover:border-[var(--brand-orange)]/60"
        >
          Email
        </button>
      </div>
    );
  } else if (state?.activeChatType === "emailChat") {
    body = state?.contactFormSubmitted ? (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <p className="text-sm font-bold text-[var(--foreground)]">Thanks — we got it.</p>
        <p className="text-xs text-[var(--muted-foreground)]">
          We'll reply to you by email shortly.
        </p>
      </div>
    ) : (
      <div className="flex min-h-0 flex-1 flex-col">
        <ChatContactForm
          state={state}
          clientRef={clientRef}
          onBack={() => void clientRef.current?.setActiveChatType?.(null)}
        />
      </div>
    );
  } else if (state?.activeChatType === "liveChat") {
    body = <ChatConversation state={state} clientRef={clientRef} />;
  } else {
    body = (
      <div className="flex flex-1 items-center justify-center px-6 text-center text-xs font-semibold text-[var(--muted-foreground)]">
        {CHAT_COPY.unsupportedNote}
      </div>
    );
  }

  return (
    <>
      {!isOpen ? (
        <div className="fixed bottom-5 right-5 z-[60] flex items-end gap-2.5">
          {!teaserDismissed ? (
            <div className="relative mb-1 hidden max-w-[220px] rounded-2xl rounded-br-sm border border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 shadow-xl sm:block">
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => setTeaserDismissed(true)}
                className="absolute -right-1.5 -top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]"
              >
                <X className="h-3 w-3" />
              </button>
              <p className="text-[12px] font-semibold leading-snug text-[var(--foreground)]">
                {CHAT_COPY.teaser}
              </p>
            </div>
          ) : null}

          <button
            type="button"
            aria-label={CHAT_COPY.launcherLabel}
            onMouseEnter={prefetch}
            onFocus={prefetch}
            onClick={() => void openPanel()}
            className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-orange)] text-[oklch(0.16_0.04_45)] shadow-2xl shadow-black/25 transition-transform hover:scale-105"
          >
            <MessageCircle className="h-6 w-6" />
            {state?.unreadCount ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-dark)] px-1 text-[10px] font-black text-white">
                {state.unreadCount}
              </span>
            ) : null}
          </button>
        </div>
      ) : null}

      {isOpen ? (
        <div
          ref={panelRef}
          className="fixed bottom-4 right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl"
          style={{ height: "min(640px, 100dvh - 7rem)" }}
        >
          <div className="flex items-center gap-2.5 bg-[var(--brand-dark)] px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-white">{CHAT_COPY.heading}</p>
              <p className="truncate text-[10px] font-semibold text-white/60">
                {CHAT_COPY.subHeading}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={closePanel}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">{body}</div>
        </div>
      ) : null}
    </>
  );
}

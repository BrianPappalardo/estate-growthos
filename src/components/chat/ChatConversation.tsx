import { useEffect, useRef, useState } from "react";
import {
  ChevronUp,
  Loader2,
  Paperclip,
  RotateCcw,
  Send,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { CHAT_COPY } from "@/lib/chat-widget-copy";
import { MessageAttachment, fileName } from "./chat-attachments";
import { ChatContactForm } from "./ChatContactForm";

type Props = {
  state: any;
  clientRef: { current: any };
};

export function ChatConversation({ state, clientRef }: Props) {
  const threadRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prevCountRef = useRef(0);
  const [draft, setDraft] = useState("");

  // Drop bubbles with no readable text (empty or punctuation-only) so a blank
  // record line never renders as a stray character in the thread.
  const messages: any[] = (state?.messages ?? []).filter((m: any) => {
    const body = typeof m.body === "string" ? m.body.trim() : "";
    const hasFiles = (m.attachments ?? []).length > 0;
    return hasFiles || /[\p{L}\p{N}]/u.test(body);
  });
  const attachments: any[] = state?.attachments ?? [];
  const liveChat = state?.config?.liveChat;
  const attachConfig = liveChat?.attachments;

  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    if (messages.length > prevCountRef.current) el.scrollTop = el.scrollHeight;
    prevCountRef.current = messages.length;
  }, [messages.length]);

  const uploading = attachments.some((a) => a.status === "uploading");
  const readyUrls = attachments.filter((a) => a.status === "uploaded").map((a) => a.url as string);
  const canSend =
    Boolean(state?.canSend) && !uploading && (draft.trim().length > 0 || readyUrls.length > 0);

  const send = async () => {
    const client = clientRef.current;
    if (!client || !canSend) return;
    const text = draft.trim();
    setDraft("");
    await client.sendMessage({ text, attachments: readyUrls });
  };

  const sendQuickReply = async (text: string) => {
    const client = clientRef.current;
    if (!client) return;
    await client.sendMessage({ text, attachments: [] });
  };

  const upload = async (file: File) => {
    const client = clientRef.current;
    if (!client) return;
    await client.uploadAttachment(file);
  };

  const showQuickReplies = messages.filter((m) => m.direction !== "system").length === 0;
  const cardPending = Boolean(
    state?.showContactForm || state?.feedbackRequested || state?.feedbackSubmitted || state?.ended,
  );
  const statusLine =
    state?.error?.message ??
    (state?.connection === "offline"
      ? CHAT_COPY.offlineNote
      : state?.connection === "reconnecting"
        ? CHAT_COPY.reconnectingNote
        : null);
  const showStatusLine = Boolean(
    state?.rateLimited || state?.connection === "reconnecting" || state?.connection === "offline",
  );

  return (
    <>
      <div
        ref={threadRef}
        className="min-h-0 flex-1 space-y-2.5 overflow-y-auto bg-[var(--background)] px-3.5 py-3"
      >
        {state?.hasMoreHistory ? (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => void clientRef.current?.loadOlderMessages?.()}
              disabled={Boolean(state?.historyLoading)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[10px] font-bold text-[var(--muted-foreground)]"
            >
              {state?.historyLoading ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <ChevronUp className="h-3 w-3" />
              )}
              Older messages
            </button>
          </div>
        ) : null}

        {messages.map((m, i) => {
          if (m.direction === "system") {
            return (
              <p
                key={m.id ?? i}
                className="mx-auto max-w-[85%] text-center text-[10px] font-semibold leading-relaxed text-[var(--muted-foreground)]"
              >
                {m.body}
              </p>
            );
          }
          const mine = m.direction === "outbound";
          return (
            <div key={m.id ?? i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[82%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed ${
                  mine
                    ? "rounded-br-sm bg-[var(--brand-dark)] text-white"
                    : "rounded-bl-sm border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                } ${m.status === "pending" ? "opacity-60" : ""}`}
              >
                {m.body ? <p className="whitespace-pre-wrap">{m.body}</p> : null}
                {(m.attachments ?? []).map((url: string) => (
                  <MessageAttachment key={url} url={url} />
                ))}
                {m.status === "failed" ? (
                  <p className="mt-1 text-[10px] font-bold text-[var(--destructive)]">Not sent</p>
                ) : null}
              </div>
            </div>
          );
        })}

        {showQuickReplies ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {CHAT_COPY.quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendQuickReply(q)}
                className="rounded-full border border-[var(--brand-orange)]/40 bg-[var(--brand-orange)]/10 px-2.5 py-1 text-[11px] font-bold text-[var(--foreground)] hover:bg-[var(--brand-orange)]/20"
              >
                {q}
              </button>
            ))}
          </div>
        ) : null}

        {state?.agentTyping ? (
          <div className="flex items-center gap-1.5 pl-1">
            {[0, 0.15, 0.3].map((delay) => (
              <span
                key={delay}
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted-foreground)]"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        ) : null}
      </div>

      {state?.showContactForm ? <ChatContactForm state={state} clientRef={clientRef} /> : null}

      {!state?.showContactForm && state?.feedbackRequested ? (
        <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-3">
          <p className="text-xs font-bold text-[var(--foreground)]">
            {liveChat?.feedbackMessage ?? "How did we do?"}
          </p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={() => void clientRef.current?.sendFeedback?.("positive")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-bold hover:border-[var(--brand-orange)]/60"
            >
              <ThumbsUp className="h-3.5 w-3.5" /> Good
            </button>
            <button
              type="button"
              onClick={() => void clientRef.current?.sendFeedback?.("negative")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-bold hover:border-[var(--brand-orange)]/60"
            >
              <ThumbsDown className="h-3.5 w-3.5" /> Not great
            </button>
          </div>
        </div>
      ) : null}

      {!state?.showContactForm && !state?.feedbackRequested && state?.feedbackSubmitted ? (
        <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-3">
          <p className="text-xs font-semibold text-[var(--foreground)]">
            {liveChat?.feedbackNote ?? "Thanks for the feedback."}
          </p>
          <button
            type="button"
            onClick={() => void clientRef.current?.restartConversation?.()}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-bold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Start a new chat
          </button>
        </div>
      ) : null}

      {!state?.showContactForm &&
      !state?.feedbackRequested &&
      !state?.feedbackSubmitted &&
      state?.ended ? (
        <div className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-3">
          <button
            type="button"
            onClick={() => void clientRef.current?.restartConversation?.()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-bold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Start a new chat
          </button>
        </div>
      ) : null}

      {!cardPending ? (
        <div className="border-t border-[var(--border)] bg-[var(--card)] px-3 py-2.5">
          {showStatusLine ? (
            <p className="mb-1.5 text-[10px] font-bold text-[var(--muted-foreground)]">
              {statusLine}
            </p>
          ) : null}

          {attachments.length ? (
            <div className="mb-1.5 flex flex-wrap gap-1.5">
              {attachments.map((a) => (
                <span
                  key={a.id}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-1 text-[10px] font-bold text-[var(--foreground)]"
                >
                  {a.status === "uploading" ? <Loader2 className="h-3 w-3 animate-spin" /> : null}
                  <span className="max-w-[120px] truncate">{a.name ?? fileName(a.url ?? "")}</span>
                  {a.status === "failed" ? (
                    <span className="text-[var(--destructive)]">failed</span>
                  ) : null}
                  <button
                    type="button"
                    aria-label="Remove attachment"
                    onClick={() => void clientRef.current?.removeAttachment?.(a.id)}
                    className="opacity-60 hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          ) : null}

          {state?.captchaRequired ? (
            <p className="mb-1.5 text-[10px] font-bold text-[var(--muted-foreground)]">
              {state?.captchaStatusMessage ?? "Please complete the verification above."}
            </p>
          ) : null}

          <div className="flex items-end gap-1.5">
            {attachConfig?.enabled ? (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept={(attachConfig.acceptedTypes ?? []).join(",") || undefined}
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []);
                    e.target.value = "";
                    files.forEach((f) => void upload(f));
                  }}
                />
                <button
                  type="button"
                  aria-label="Attach a file"
                  disabled={attachments.length >= (attachConfig.maxFiles ?? 5)}
                  onClick={() => fileInputRef.current?.click()}
                  className="mb-1 rounded-lg p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-40"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
              </>
            ) : null}

            <textarea
              rows={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              placeholder={CHAT_COPY.composerPlaceholder}
              className="max-h-24 min-h-[38px] flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[13px] text-[var(--foreground)] outline-none focus:border-[var(--brand-orange)]"
            />

            <button
              type="button"
              aria-label="Send message"
              disabled={!canSend}
              onClick={() => void send()}
              className="mb-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-orange)] text-[oklch(0.16_0.04_45)] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

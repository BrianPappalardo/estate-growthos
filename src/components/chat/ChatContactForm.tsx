import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { PhoneField } from "./PhoneField";

type Props = {
  state: any;
  clientRef: { current: any };
  onBack?: () => void;
};

export function ChatContactForm({ state, clientRef, onBack }: Props) {
  const fields: any[] = state?.config?.contactForm?.fields ?? [];
  const compliance = state?.config?.compliance;
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(Boolean(compliance?.defaultConsentCheck));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const captchaPending = Boolean(state?.captchaRequired);
  const inProgress = submitting || state?.requestState === "in_progress";

  const submit = async () => {
    const client = clientRef.current;
    if (!client) return;
    const missing = fields.filter((f) => f.required && !(values[f.value] ?? "").trim());
    if (missing.length) {
      setError(`Please fill in: ${missing.map((f) => f.label).join(", ")}`);
      return;
    }
    if (compliance?.consentRequired && !consent) {
      setError("Please accept the consent to continue.");
      return;
    }
    setError(null);
    setSubmitting(true);
    const payload = Object.fromEntries(fields.map((f) => [f.value, values[f.value] ?? ""]));
    await client.submitContactForm({ ...payload, consentGiven: consent });
    setSubmitting(false);
  };

  const setValue = (key: string, value: string) => setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      className="max-h-[62%] space-y-2.5 overflow-y-auto border-t border-[var(--border)] bg-[var(--card)] px-3.5 py-3"
    >
      {fields.map((field) => {
        const id = `chat-field-${field.value}`;
        const value = values[field.value] ?? "";

        if (field.dataType === "PHONE") {
          return (
            <PhoneField
              key={field.value}
              id={id}
              label={field.label}
              placeholder={field.placeholder}
              required={field.required}
              detectedCountry={state?.detectedCountry ?? null}
              errorMessage={state?.error?.field === field.value ? state.error.message : null}
              onChange={(v) => setValue(field.value, v)}
            />
          );
        }

        if (field.dataType === "TEXTAREA") {
          return (
            <div key={field.value} className="space-y-1.5">
              <label htmlFor={id} className="block text-xs font-bold text-[var(--foreground)]">
                {field.label}
                {field.required ? <span className="text-[var(--brand-orange)]"> *</span> : null}
              </label>
              <textarea
                id={id}
                name={field.value}
                required={field.required}
                placeholder={field.placeholder}
                value={value}
                onChange={(e) => setValue(field.value, e.target.value)}
                rows={3}
                className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand-orange)]"
              />
            </div>
          );
        }

        return (
          <div key={field.value} className="space-y-1.5">
            <label htmlFor={id} className="block text-xs font-bold text-[var(--foreground)]">
              {field.label}
              {field.required ? <span className="text-[var(--brand-orange)]"> *</span> : null}
            </label>
            <input
              id={id}
              name={field.value}
              type={field.dataType === "EMAIL" ? "email" : "text"}
              required={field.required}
              placeholder={field.placeholder}
              value={value}
              onChange={(e) => setValue(field.value, e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand-orange)]"
            />
          </div>
        );
      })}

      {compliance?.consentText ? (
        <div className="space-y-1.5">
          <p className="text-[10px] leading-relaxed text-[var(--muted-foreground)]">
            {compliance.consentText}
          </p>
          {compliance.showConsentCheckbox ? (
            <label className="flex items-start gap-2 text-[10px] font-semibold text-[var(--foreground)]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-[var(--brand-orange)]"
              />
              <span>I agree</span>
            </label>
          ) : null}
        </div>
      ) : null}

      {error ? <p className="text-[11px] font-bold text-[var(--destructive)]">{error}</p> : null}

      {state?.error?.message && !state?.error?.field ? (
        <p className="text-[11px] font-bold text-[var(--destructive)]">{state.error.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={inProgress || captchaPending}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--brand-orange)] px-4 py-2.5 text-sm font-black text-[oklch(0.16_0.04_45)] disabled:opacity-50"
      >
        {inProgress ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
        {inProgress ? "Sending…" : "Send"}
      </button>

      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--muted-foreground)]"
        >
          <ArrowLeft className="h-3 w-3" /> Back
        </button>
      ) : null}
    </form>
  );
}

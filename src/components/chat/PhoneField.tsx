import { useEffect, useMemo, useRef, useState } from "react";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

const displayNames =
  typeof Intl !== "undefined" && "DisplayNames" in Intl
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

function countryName(code: CountryCode) {
  try {
    return displayNames?.of(code) ?? code;
  } catch {
    return code;
  }
}

export function PhoneField({
  id,
  label,
  placeholder,
  required,
  detectedCountry,
  errorMessage,
  onChange,
}: {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  detectedCountry?: string | null;
  errorMessage?: string | null;
  onChange: (value: string) => void;
}) {
  const [raw, setRaw] = useState("");
  const [country, setCountry] = useState<CountryCode>((detectedCountry as CountryCode) ?? "US");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Follow the detected region until the visitor chooses or types.
  useEffect(() => {
    if (!raw && detectedCountry) setCountry(detectedCountry as CountryCode);
  }, [detectedCountry, raw]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const countries = useMemo(
    () =>
      getCountries()
        .map((c) => ({ code: c, name: countryName(c), dial: `+${getCountryCallingCode(c)}` }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const update = (text: string, nextCountry: CountryCode = country) => {
    setRaw(text);
    const parsed = parsePhoneNumberFromString(text, nextCountry);
    onChange(parsed?.isValid() ? parsed.number : "");
  };

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-bold text-[var(--foreground)]">
        {label}
        {required ? <span className="text-[var(--brand-orange)]"> *</span> : null}
      </label>

      <div ref={wrapRef} className="relative flex gap-2">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label="Country calling code"
          onClick={() => setOpen((o) => !o)}
          className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-xs font-bold text-[var(--foreground)] hover:border-[var(--brand-orange)]/50"
        >
          <span>{`+${getCountryCallingCode(country)}`}</span>
          <span aria-hidden className="text-[10px] opacity-60">
            ▾
          </span>
        </button>

        {open ? (
          <div
            role="listbox"
            aria-label="Countries"
            className="absolute left-0 top-full z-20 mt-1 w-64 max-h-56 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--popover)] shadow-xl"
          >
            <div className="sticky top-0 bg-[var(--popover)] p-1.5 border-b border-[var(--border)]">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search countries"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1.5 text-xs text-[var(--foreground)] outline-none focus:border-[var(--brand-orange)]"
              />
            </div>
            {filtered.map((c) => (
              <div
                key={c.code}
                role="option"
                aria-selected={c.code === country}
                tabIndex={0}
                onClick={() => {
                  setCountry(c.code);
                  setOpen(false);
                  update(raw, c.code);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCountry(c.code);
                    setOpen(false);
                    update(raw, c.code);
                  }
                }}
                className={`cursor-pointer px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)] ${
                  c.code === country ? "bg-[var(--muted)]" : ""
                }`}
              >
                <span className="mr-1.5 tabular-nums text-[var(--muted-foreground)]">{c.dial}</span>
                {c.name}
              </div>
            ))}
          </div>
        ) : null}

        <input
          id={id}
          type="tel"
          name="phone"
          required={required}
          placeholder={placeholder ?? "(555) 123-4567"}
          value={raw}
          onChange={(e) => update(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand-orange)]"
        />
      </div>

      {errorMessage ? (
        <p className="text-[11px] font-semibold text-[var(--destructive)]">{errorMessage}</p>
      ) : null}
    </div>
  );
}

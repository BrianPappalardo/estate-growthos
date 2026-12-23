import { useEffect, useState } from "react";

/** True only after hydration, so browser-only widgets never render during SSR. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

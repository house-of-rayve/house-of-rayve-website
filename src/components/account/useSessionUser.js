"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

// Who is signed in, asked from the browser (/api/auth/me) rather than read on the server, so storefront pages
// stay the same for every visitor and can be served from Vercel's cache. One answer is shared by every component
// on the page. Signing in or out always changes the page (to /account, / or back from Google), and the header
// asks again on every page change, so the answer stays current.
//   undefined = not known yet, null = signed out, { name, role } = signed in
let current;
let inflight = null;
const listeners = new Set();

function load() {
  inflight ??= fetch("/api/auth/me", { cache: "no-store", credentials: "same-origin" })
    .then((r) => (r.ok ? r.json() : { user: null }))
    .then(
      (d) => (d.user ? { name: d.user.name, role: d.user.role } : null),
      () => current ?? null, // offline: keep what we knew
    )
    .then((user) => {
      inflight = null;
      if (user?.name !== current?.name || user?.role !== current?.role || current === undefined) {
        current = user;
        listeners.forEach((l) => l());
      }
    });
  return inflight;
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The signed-in user ({ name, role }), null when signed out, or undefined while it is being checked.
 *  `track`: ask again on every page change (the header does this, so one component keeps it fresh). */
export function useSessionUser({ track = false } = {}) {
  const pathname = usePathname();
  const user = useSyncExternalStore(subscribe, () => current, () => undefined);
  useEffect(() => {
    if (track || current === undefined) load();
  }, [track, pathname]);
  return user;
}

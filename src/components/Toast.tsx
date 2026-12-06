"use client";

import { useStore } from "./StoreProvider";
import { CheckIcon } from "./Icons";

export function Toast() {
  const { toast, setDrawerOpen } = useStore();
  return (
    <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
      {toast && (
        <>
          <CheckIcon />
          <span>{toast}</span>
          <button onClick={() => setDrawerOpen(true)}>View bag</button>
        </>
      )}
    </div>
  );
}

import { useEffect, useId, useRef } from "react";

export default function ConfirmWishlistAction({ title, message, busy, onCancel, onConfirm }) {
  const dialog = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const node = dialog.current;
    const previousFocus = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
      aria-busy={busy} onCancel={(event) => { event.preventDefault(); if (!busy) onCancel(); }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6 text-[var(--nc-text-primary)] shadow-xl backdrop:bg-black/50">
      <h2 id={titleId} className="text-xl font-bold">{title}</h2>
      <p id={descriptionId} className="my-4">{message}</p>
      <div className="flex justify-end gap-3">
        <button type="button" autoFocus disabled={busy} onClick={onCancel} className="rounded-xl border px-4 py-2 disabled:opacity-50">Cancel</button>
        <button type="button" disabled={busy} onClick={onConfirm} className="rounded-xl bg-[var(--nc-primary)] px-4 py-2 text-white disabled:opacity-50">{busy ? "Working…" : "Confirm"}</button>
      </div>
    </dialog>
  );
}

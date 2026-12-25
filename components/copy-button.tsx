"use client";

import { useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Скопировано");
    } catch {
      setStatus("Не удалось скопировать");
    }
    setTimeout(() => setStatus(""), 2000);
  }

  return (
    <button type="button" onClick={copy} className="link">
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}

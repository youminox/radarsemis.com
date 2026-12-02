"use client";

import { OPEN_CHAT_EVENT } from "@/lib/client-constants";

export default function OpenChatButton({
  label = "Consultar al Analista IA",
  prompt,
  className = "btn btn-buy shine",
}: {
  label?: string;
  prompt?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } })
          );
        }
      }}
      className={`${className} cursor-pointer`}
    >
      <span aria-hidden>🤖</span>
      <span>{label}</span>
    </button>
  );
}

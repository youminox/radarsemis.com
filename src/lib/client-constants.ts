export const CHAT_ENDPOINT_PUBLIC =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/radarsemis-chat";

export const OPEN_CHAT_EVENT = "radarsemis:open-chat";

export function getVisitor(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const k = "rs_visitor_id";
    let v = localStorage.getItem(k);
    if (!v) {
      v = "v-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(k, v);
    }
    return v;
  } catch {
    return "anon";
  }
}

export function trackClick(payload: {
  session_id?: string | null;
  article_slug?: string;
  article_title?: string;
  category?: string;
  target_url: string;
}) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({
    mode: "track_click",
    visitor_id: getVisitor(),
    page_url: window.location.href,
    ...payload,
  });
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        CHAT_ENDPOINT_PUBLIC,
        new Blob([body], { type: "application/json" })
      );
      return;
    }
  } catch {
    // fallback fetch
  }
  fetch(CHAT_ENDPOINT_PUBLIC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

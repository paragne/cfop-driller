import { el } from "./dom.ts";

const NOTIFY_MS = 10_000;

// Kept apart from the card so a save failure stays visible on the summary.
// A failure is shown until closed or until a save works; a notice from the
// menu is only feedback on what just happened, so it goes away by itself.
export function createStatus() {
  const element = el("div", "notice");
  element.setAttribute("role", "status");
  element.hidden = true;
  const text = el("span", "");
  const close = el("button", "notice-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", "Close");
  element.append(text, close);
  let timer: number | undefined;
  let transient = false;

  function show(message: string | null): void {
    window.clearTimeout(timer);
    transient = false;
    text.textContent = message ?? "";
    element.hidden = message === null;
  }

  close.addEventListener("click", () => show(null));
  return {
    element,
    show,
    notify(message: string | null): void {
      show(message);
      if (message === null) return;
      transient = true;
      timer = window.setTimeout(() => show(null), NOTIFY_MS);
    },
    dismissNotice(): void {
      if (transient) show(null);
    },
  };
}

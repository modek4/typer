import { act } from "@testing-library/react";
import { vi } from "vitest";
import { defaultTypingSettings, TypingSettings } from "../types/TypingSettings";

export const withSettings = (patch: Partial<TypingSettings>): TypingSettings => ({
  ...defaultTypingSettings,
  ...patch,
});

const codeOf = (key: string) => {
  if (key === " ") return "Space";
  if (key.length > 1) return key;
  const base = key.normalize("NFD")[0].replace("ł", "l").toUpperCase();
  return /[A-Z]/.test(base) ? `Key${base}` : "Period";
};

/** Presses a key the way a browser would and returns the event for inspection. */
export const press = (key: string, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent("keydown", {
    key,
    code: codeOf(key),
    bubbles: true,
    cancelable: true,
    ...init,
  });
  // Keeps events on the same (possibly faked) clock the app reads.
  Object.defineProperty(event, "timeStamp", { value: performance.now() });
  act(() => {
    (document.activeElement ?? document.body).dispatchEvent(event);
  });
  return event;
};

export const typeText = (text: string) => [...text].forEach((char) => press(char));

export const advance = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

export const mockWords = (words: unknown) => {
  const fetchMock = vi.fn(async (path: string) => ({
    ok: true,
    status: 200,
    json: async () => ({ path, words }),
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

export const letters = () => [...document.querySelectorAll<HTMLElement>(".letter")];

export const shownWords = () =>
  [...new Set(letters().map((letter) => letter.parentElement!))].map((word) => word.textContent!);

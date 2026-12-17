import { keysToTrack } from "./keysToTrack";

export type KeyAction = "char" | "space" | "backspace";

// AltGr is reported as Ctrl+Alt on Windows and as Alt (Option) on macOS, so those
// combinations have to stay typeable or Polish diacritics would stop working.
const isShortcut = (e: KeyboardEvent): boolean => {
  if (e.metaKey) return true;
  if (e.ctrlKey) return !e.altKey && !e.getModifierState("AltGraph");
  return e.altKey && !e.getModifierState("AltGraph") && /^[a-z0-9]$/i.test(e.key);
};

export const getKeyAction = (e: KeyboardEvent): KeyAction | null => {
  if (!keysToTrack.has(e.code)) return null;
  if (e.code === "Backspace") return "backspace";
  if (isShortcut(e)) return null;
  if (e.code === "Space" || e.key === " " || e.code === "Enter") return "space";
  return e.key.length === 1 ? "char" : null;
};

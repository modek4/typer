import { TypeState, Typing } from "../classes/Typing";
import { TypingSettings, defaultTypingSettings } from "../classes/TypingSettings ";
import { getInputElement } from "./inputElement";

export const startListeners = (
  setState: React.Dispatch<React.SetStateAction<TypeState>>,
  getSettings: () => TypingSettings =  defaultTypingSettings
) => {
  const handler = (e: KeyboardEvent) => {
    const inputElement = getInputElement();
    if (!inputElement) return;
    if (document.activeElement !== inputElement) {
      inputElement.focus();
    }

    setState((prev) => Typing.handleKey(e, prev, getSettings()));
  };

  window.addEventListener("keydown", handler);

  return () => {
    window.removeEventListener("keydown", handler);
  };
};

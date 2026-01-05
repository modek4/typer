import { useEffect, useRef } from "react";
import { Typing } from "../classes/Typing";
import { TypeState } from "../classes/Typing";
import { TypingSettings } from "../classes/TypingSettings";
import { getInputElement } from "./inputElement";

export const useTypingListener = (
  enabled: boolean,
  setState: React.Dispatch<React.SetStateAction<TypeState>>,
  getSettings: () => TypingSettings
) => {
  const lastInputTime = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return;

    const handler = (e: KeyboardEvent) => {
      const inputElement = getInputElement();
      if (!inputElement) return;

      if (document.activeElement !== inputElement) {
        inputElement.focus();
      }

      lastInputTime.current = performance.now();
      setState((prev) => Typing.handleKey(e, prev, getSettings()));
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled, setState, getSettings]);

  return lastInputTime;
};

export const useRestartListener = () => {
  const restartRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") restartRef.current?.();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return restartRef;
};

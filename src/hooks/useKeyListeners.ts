import { useEffect, useRef, useState } from "react";
import { Typing } from "../domain/Typing";
import { TypeState } from "../domain/Typing";
import { TypingSettings } from "../domain/TypingSettings";
import { getInputElement } from "../logic/input/inputElement";

export const useTypingListener = (
  enabled: boolean,
  setState: React.Dispatch<React.SetStateAction<TypeState>>,
  getSettings: () => TypingSettings,
) => {
  const lastInputTime = useRef(0);
  const [capsLock, setCapsLock] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const handler = (e: KeyboardEvent) => {
      const inputElement = getInputElement();
      if (!inputElement) return;

      if (document.activeElement !== inputElement) inputElement.focus();


      setCapsLock(e.getModifierState("CapsLock"));
      lastInputTime.current = performance.now();

      setState((prev) => {
        const next = Typing.handleKey(e, prev, getSettings());

        return next;
      });
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled, setState, getSettings]);

  return { lastInputTime, capsLock };
};

export const useRestartListener = (getSettings: () => TypingSettings) => {
  const restartRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const settings = getSettings();
      if (!settings.fastRestart.enabled) return;
      if (e.key.toLowerCase() === settings.fastRestart.key.toLowerCase()) restartRef.current?.();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [getSettings]);

  return restartRef;
};

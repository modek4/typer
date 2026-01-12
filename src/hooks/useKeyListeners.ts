import { useEffect, useRef, useState } from "react";
import { Typing } from "../domain/Typing";
import { TypeState } from "../domain/Typing";
import { TypingSettings } from "../domain/TypingSettings";
import { getInputElement } from "../logic/input/inputElement";
// import { Word } from "../domain/Word";

// type CaretMove = (wordIndex: number, letterIndex: number, words: Word[]) => void;

export const useTypingListener = (
  enabled: boolean,
  setState: React.Dispatch<React.SetStateAction<TypeState>>,
  getSettings: () => TypingSettings,
) => {
  const lastInputTime = useRef(0);
  const [capsLock, setCapsLock] = useState(false);
  // const caretMoveRef = useRef(onCaretMove);

  // useEffect(() => {
  //   caretMoveRef.current = onCaretMove;
  // }, [onCaretMove]);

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

        if (
          next.activeWordIndex !== prev.activeWordIndex ||
          next.activeLetterIndex !== prev.activeLetterIndex
        ) {
          // requestAnimationFrame(() => {
          //   caretMoveRef.current(next.activeWordIndex, next.activeLetterIndex, next.words);
          // });
        }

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

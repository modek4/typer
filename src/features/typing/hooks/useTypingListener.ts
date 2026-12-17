import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { TypeState } from "../../../classes/Typing";
import { TypingSettings } from "../../../types/TypingSettings";
import { isInputElementFocused, focusInputElement } from "../logic/input/inputElement";
import { handleKeyEvent } from "../logic/input/handleKeyEvent";
import { getKeyAction } from "../logic/input/getKeyAction";

export const useTypingListener = (
  enabled: boolean,
  setState: Dispatch<SetStateAction<TypeState>>,
  getSettings: () => TypingSettings,
) => {
  const [capsLock, setCapsLock] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const handler = (e: KeyboardEvent) => {
      if (!isInputElementFocused()) focusInputElement(true);

      setCapsLock(e.getModifierState("CapsLock"));

      const action = getKeyAction(e);
      if (!action) return;
      e.preventDefault();
      // Holding a key down should only repeat for deleting.
      if (e.repeat && action !== "backspace") return;

      setState((prev) => handleKeyEvent(e, prev, getSettings()));
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled, setState, getSettings]);

  return { capsLock };
};

import { keysToTrack } from "../features/typing/logic/input/keysToTrack";
import { Word } from "./Word";
import { isInputElementFocused, focusInputElement } from "../features/typing/logic/input/inputElement";
import backspace from "../features/typing/logic/input/handleBackspace";
import space from "../features/typing/logic/input/handleSpace";
import letterKey from "../features/typing/logic/input/letterKey";
import { TypingSettings } from "../types/TypingSettings";
import { TypingSpeedUnit } from "../types/TypingSpeedUnit";

export type TypeState = {
  startedAt: number | null;
  finishedAt: number | null;
  elapsedMs: number;
  words: Word[];
  activeWordIndex: number;
  activeLetterIndex: number;
  typingSpeeds?: Record<TypingSpeedUnit, number>;
  charsTyped: number;
  errors: number;
  accuracy: number;
};

export class Typing {
  static initialState(): TypeState {
    return {
      startedAt: null,
      finishedAt: null,
      elapsedMs: 0,
      words: [],
      activeWordIndex: 0,
      activeLetterIndex: 0,
      charsTyped: 0,
      errors: 0,
      accuracy: 100,
    };
  }

  static handleKey(e: KeyboardEvent, state: TypeState, settings: TypingSettings): TypeState {
    if (!isInputElementFocused()) focusInputElement(true);
    if (!keysToTrack.has(e.code)) return state;
    const isChar = e.key.length === 1;
    const isBackspace = e.code === "Backspace";
    const isSpace = e.code === "Space" || e.key === " " || e.code === "Enter";
    if (!isChar && !isBackspace && !isSpace) return state;
    const startedAt = state.startedAt ?? performance.now();
    let next = state;
    if (isBackspace) {
      next = backspace(state, e);
    } else if (isSpace) {
      next = space(state, e);
    } else {
      next = letterKey(state, e, settings);
    }
    return {
      ...next,
      startedAt,
    };
  }
}

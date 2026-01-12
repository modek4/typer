import { keysToTrack } from "../logic/input/keysToTrack";
import { Word } from "./Word";
import { isInputElementFocused, focusInputElement } from "../logic/input/inputElement";
import backspace from "../logic/input/handleBackspace";
import space from "../logic/input/handleSpace";
import letterKey from "../logic/input/letterKey";
import { TypingSettings } from "./TypingSettings";
import { TypingSpeedUnit } from "./TypingSpeedUnit";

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

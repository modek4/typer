import { Word } from "./Word";
import backspace from "../features/typing/logic/input/handleBackspace";
import space from "../features/typing/logic/input/handleSpace";
import letterKey from "../features/typing/logic/input/letterKey";
import { getKeyAction } from "../features/typing/logic/input/getKeyAction";
import { TypingSettings } from "../types/TypingSettings";

export type TypeState = {
  startedAt: number | null;
  finishedAt: number | null;
  elapsedMs: number;
  words: Word[];
  /** Pages shown one after another once the current words run out. */
  upcomingPages: Word[][];
  activeWordIndex: number;
  activeLetterIndex: number;
  /** Every typed character, including ones deleted later. */
  charsTyped: number;
  /** Correct characters currently in the text, spaces included. Drives the typing speed. */
  correctChars: number;
  /** Every mistake, including ones corrected later. */
  errors: number;
};

export class Typing {
  static initialState(): TypeState {
    return {
      startedAt: null,
      finishedAt: null,
      elapsedMs: 0,
      words: [],
      upcomingPages: [],
      activeWordIndex: 0,
      activeLetterIndex: 0,
      charsTyped: 0,
      correctChars: 0,
      errors: 0,
    };
  }

  // Runs inside a React state updater, so it must stay free of side effects.
  static handleKey(e: KeyboardEvent, state: TypeState, settings: TypingSettings): TypeState {
    if (state.finishedAt !== null) return state;
    const startedAt = state.startedAt ?? e.timeStamp;
    const elapsedMs = Math.max(state.elapsedMs, e.timeStamp - startedAt);
    if (elapsedMs >= settings.time * 1000) return state;

    const action = getKeyAction(e);
    let next = state;
    if (action === "backspace") next = backspace(state);
    else if (action === "space") next = space(state);
    else if (action === "char") next = letterKey(state, e.key, settings);

    if (next === state) return state;
    return { ...next, startedAt, elapsedMs };
  }
}

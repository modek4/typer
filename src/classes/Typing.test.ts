import { describe, expect, it } from "vitest";
import { Typing, TypeState } from "./Typing";
import { defaultTypingSettings, TypingSettings } from "../types/TypingSettings";
import { buildWordsModel } from "../features/typing/texts/buildWordsModel";
import { calculateAccuracy } from "../features/timer/logic/calculateAccuracy";

const start = (words: string[], ...upcoming: string[][]): TypeState => ({
  ...Typing.initialState(),
  words: buildWordsModel(words),
  upcomingPages: upcoming.map(buildWordsModel),
});

const event = (key: string, timeStamp: number) => {
  const code = key === " " ? "Space" : key === "<" ? "Backspace" : "KeyA";
  return { key, code, timeStamp, getModifierState: () => false } as unknown as KeyboardEvent;
};

// "<" stands for Backspace. Keys are 100 ms apart, starting at 1000 ms.
const type = (state: TypeState, keys: string, settings: TypingSettings = defaultTypingSettings) =>
  [...keys].reduce((s, key, i) => Typing.handleKey(event(key, 1000 + i * 100), s, settings), state);

const statuses = (state: TypeState, word = 0) => state.words[word].letters.map((l) => l.status);

describe("Typing.handleKey", () => {
  it("marks letters and counts correct characters separately from mistakes", () => {
    const s = type(start(["kot", "dom"]), "kxt ");
    expect(statuses(s)).toEqual(["correct", "incorrect", "correct"]);
    expect(s).toMatchObject({ charsTyped: 4, correctChars: 3, errors: 1 });
    expect(s).toMatchObject({ activeWordIndex: 1, activeLetterIndex: 0 });
  });

  it("starts the clock on the first letter and updates it with every key", () => {
    expect(type(start(["kot"]), " <").startedAt).toBeNull();
    expect(type(start(["kot"]), "kot")).toMatchObject({ startedAt: 1000, elapsedMs: 200 });
  });

  it("resets a deleted letter but keeps the corrected mistake", () => {
    const s = type(start(["kot"]), "x<k");
    expect(statuses(s)).toEqual(["correct", "pending", "pending"]);
    expect(s).toMatchObject({ charsTyped: 2, correctChars: 1, errors: 1 });
    expect(statuses(type(start(["kot"]), "xyz<<<"))).toEqual(["pending", "pending", "pending"]);
  });

  it("does not gain speed from retyping a letter", () => {
    expect(type(start(["kot"]), "k<k<k").correctChars).toBe(1);
  });

  it("never drops accuracy below zero", () => {
    const s = type(start(["kot"]), "xxx<<<x");
    expect(calculateAccuracy(s.charsTyped, s.errors)).toBe(0);
  });

  it("ignores space in the middle of a word", () => {
    expect(type(start(["kot", "dom"]), "ko ")).toMatchObject({ activeWordIndex: 0, activeLetterIndex: 2 });
  });

  it("continues on the next page and keeps the score", () => {
    const s = type(start(["a"], ["b"], ["c"]), "a b");
    expect(s.words[0].letters[0].char).toBe("b");
    expect(statuses(s)).toEqual(["correct"]);
    expect(s.upcomingPages).toHaveLength(1);
    expect(s).toMatchObject({ activeWordIndex: 0, charsTyped: 3, correctChars: 3 });
  });

  it("stays on the last word when there are no pages left", () => {
    expect(type(start(["a"]), "a ")).toMatchObject({ activeWordIndex: 0, activeLetterIndex: 1 });
  });

  it("ignores keys after the time limit", () => {
    const settings = { ...defaultTypingSettings, time: 1 };
    const s = type(start(["abcdefghijklmno"]), "abcdefghijklmno", settings);
    expect(s.charsTyped).toBe(10);
  });

  it("accepts plain letters for diacritics only in Monkeytype mode", () => {
    const monkeyType = { ...defaultTypingSettings, monkeyType: { enabled: true } };
    expect(statuses(type(start(["żó"]), "zo", monkeyType))).toEqual(["correct", "correct"]);
    expect(statuses(type(start(["żó"]), "zo"))).toEqual(["incorrect", "incorrect"]);
  });
});

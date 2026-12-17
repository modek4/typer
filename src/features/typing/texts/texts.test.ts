import { describe, expect, it, vi } from "vitest";
import { applyCapitalization } from "./modifiers/applyCapitalization";
import { applyNumerical } from "./modifiers/applyNumerical";
import { applyPunctuation } from "./modifiers/applyPunctuation";
import { capitalizeFirstLetter } from "./helpers/capitalizeFirstLetter";
import { fetchWords } from "./fetchWords";
import { loadPages } from "./textLoader";
import { prepereWords } from "./prepereWords";
import { splitIntoPages } from "./splitIntoPages";
import { defaultTypingSettings } from "../../../types/TypingSettings";
import { mockWords, withSettings } from "../../../test/helpers";

const capitals = { enabled: true };
const punctuation = { ...defaultTypingSettings.punctuation, enabled: true };
const numerical = { ...defaultTypingSettings.numerical, enabled: true };
const random = (value: number) => vi.spyOn(Math, "random").mockReturnValue(value);

describe("capitalization", () => {
  it("handles Polish letters and empty words", () => {
    expect(capitalizeFirstLetter("żaba")).toBe("Żaba");
    expect(capitalizeFirstLetter("")).toBe("");
  });

  it("applies only at a sentence start with capitals and punctuation on", () => {
    const start = { isSentenceStart: true, wordIndex: 0 };
    const middle = { isSentenceStart: false, wordIndex: 1 };
    expect(applyCapitalization("kot", start, withSettings({ capitals, punctuation }))).toBe("Kot");
    expect(applyCapitalization("kot", middle, withSettings({ capitals, punctuation }))).toBe("kot");
    expect(applyCapitalization("kot", start, withSettings({ capitals }))).toBe("kot");
  });
});

describe("punctuation", () => {
  it("adds a sentence ending, a comma or nothing", () => {
    random(0.01);
    expect(applyPunctuation("kot", withSettings({ punctuation }))).toBe("kot.");
    expect(applyPunctuation("kot", withSettings({}))).toBe("kot");
    random(0.1);
    expect(applyPunctuation("kot", withSettings({ punctuation }))).toBe("kot,");
    random(0.5);
    expect(applyPunctuation("kot", withSettings({ punctuation }))).toBe("kot");
  });
});

describe("numbers", () => {
  it("replace only short words, within the length range", () => {
    random(0.1);
    expect(applyNumerical("kot", withSettings({ numerical }))).toMatch(/^\d{1,3}$/);
    expect(applyNumerical("kotek", withSettings({ numerical }))).toBeNull();
    expect(applyNumerical("kot", withSettings({}))).toBeNull();
    random(0.9);
    expect(applyNumerical("kot", withSettings({ numerical }))).toBeNull();
  });
});

describe("prepereWords", () => {
  const pool = Array.from({ length: 50 }, (_, i) => `słowo${i}`);

  it("picks distinct words and leaves the source intact", () => {
    const source = [...pool];
    const result = prepereWords(source, withSettings({}), 20);
    expect(new Set(result).size).toBe(20);
    expect(result.every((word) => pool.includes(word))).toBe(true);
    expect(source).toEqual(pool);
  });

  it("returns everything when the pool is too small", () => {
    expect(prepereWords(["a", "b"], withSettings({}), 20)).toHaveLength(2);
  });

  it("capitalizes exactly the words that start a sentence", () => {
    const words = prepereWords(pool, withSettings({ capitals, punctuation }), 50);
    words.forEach((word, i) => {
      const startsSentence = i === 0 || /[.!?]$/.test(words[i - 1]);
      expect(word.startsWith("S")).toBe(startsSentence);
    });
  });
});

describe("splitIntoPages", () => {
  it("keeps order and puts the remainder on the last page", () => {
    expect(splitIntoPages([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(splitIntoPages([], 2)).toEqual([]);
  });
});

describe("loading", () => {
  it("builds four pages of pending words", async () => {
    mockWords(Array.from({ length: 1000 }, (_, i) => `w${i}`));
    const pages = await loadPages(withSettings({}));
    expect(pages.map((page) => page.length)).toEqual([100, 100, 100, 100]);
    expect(pages[0][0].getNextPendingIndex()).toBe(0);
  });

  it("rejects failed responses and invalid files", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: false, status: 404 })));
    await expect(fetchWords(withSettings({}))).rejects.toThrow("404");
    mockWords("oops");
    await expect(fetchWords(withSettings({}))).rejects.toThrow("Invalid");
    mockWords([]);
    await expect(fetchWords(withSettings({}))).rejects.toThrow("Invalid");
  });
});

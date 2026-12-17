import { describe, expect, it } from "vitest";
import { Letter } from "./Letter";
import { Word } from "./Word";
import { withSettings } from "../test/helpers";

const word = (...statuses: Letter["status"][]) => new Word(statuses.map((s) => new Letter("a", s)));

describe("Letter", () => {
  it("returns a checked copy without changing the original", () => {
    const letter = new Letter("a");
    expect(letter.check("a", withSettings({})).status).toBe("correct");
    expect(letter.check("b", withSettings({})).isError).toBe(true);
    expect(letter.status).toBe("pending");
  });

  it("resets to pending", () => {
    expect(new Letter("a", "incorrect").reset()).toEqual(new Letter("a", "pending"));
  });
});

describe("Word", () => {
  it("replaces one letter and shares the rest", () => {
    const original = word("pending", "pending");
    const changed = original.withLetter(0, new Letter("a", "correct"));
    expect(changed.letters[0].status).toBe("correct");
    expect(changed.letters[1]).toBe(original.letters[1]);
    expect(original.letters[0].status).toBe("pending");
  });

  it("reports progress", () => {
    expect(word("correct", "pending").getNextPendingIndex()).toBe(1);
    expect(word("correct", "pending").isComplete()).toBe(false);
    expect(word("correct", "incorrect").isComplete()).toBe(true);
    expect(word("correct", "incorrect").isCorrect()).toBe(false);
    expect(word("correct", "correct").isCorrect()).toBe(true);
    expect(word("correct", "incorrect").reset()).toEqual(word("pending", "pending"));
  });
});

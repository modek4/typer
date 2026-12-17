import { describe, expect, it } from "vitest";
import { calculateTypingSpeed } from "./calculateTypingSpeed";

describe("calculateTypingSpeed", () => {
  it("converts between units", () => {
    const input = { chars: 300, elapsedMs: 60_000 };
    expect(calculateTypingSpeed("wpm", input)).toBe(60);
    expect(calculateTypingSpeed("cpm", input)).toBe(300);
    expect(calculateTypingSpeed("cps", input)).toBe(5);
    expect(calculateTypingSpeed("wps", input)).toBe(1);
    expect(calculateTypingSpeed("wph", input)).toBe(3600);
  });

  it("does not spike during the first second", () => {
    expect(calculateTypingSpeed("wpm", { chars: 2, elapsedMs: 100 })).toBe(24);
    expect(calculateTypingSpeed("wpm", { chars: 1, elapsedMs: 0 })).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import { normalizeChar } from "./normalizeChar";
import { shouldRestart } from "./input/shouldRestart";
import { defaultTypingSettings, TypingSettings } from "../../../types/TypingSettings";
import { withSettings } from "../../../test/helpers";

const punctuation = { ...defaultTypingSettings.punctuation, enabled: true };

describe("normalizeChar", () => {
  it("ignores case only when capitals are off", () => {
    expect(normalizeChar("Ż", withSettings({}))).toBe("ż");
    expect(normalizeChar("Ż", withSettings({ capitals: { enabled: true } }))).toBe("Ż");
  });

  it("never turns punctuation into an empty string", () => {
    expect(normalizeChar(".", withSettings({}))).toBe(".");
    expect(normalizeChar(".", withSettings({ punctuation }))).toBe(".");
  });

  it("strips every Polish diacritic in Monkeytype mode", () => {
    const strip = (text: string, patch: Partial<TypingSettings> = {}) =>
      [...text]
        .map((c) => normalizeChar(c, withSettings({ monkeyType: { enabled: true }, ...patch })))
        .join("");
    expect(strip("ąćęłńóśźż")).toBe("acelnoszz");
    expect(strip("ĄĆĘŁŃÓŚŹŻ", { capitals: { enabled: true } })).toBe("ACELNOSZZ");
  });
});

describe("shouldRestart", () => {
  const key = (name: string) => ({ key: name }) as KeyboardEvent;

  it("matches the configured key regardless of case", () => {
    expect(shouldRestart(key("Escape"), withSettings({}))).toBe(true);
    expect(shouldRestart(key("escape"), withSettings({}))).toBe(true);
    expect(shouldRestart(key("a"), withSettings({}))).toBe(false);
  });

  it("does nothing when fast restart is off", () => {
    const fastRestart = { enabled: false, key: "Escape" };
    expect(shouldRestart(key("Escape"), withSettings({ fastRestart }))).toBe(false);
  });
});

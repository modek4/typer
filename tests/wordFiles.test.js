import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { defaultTypingSettings } from "../src/types/TypingSettings";

const dir = "public/assets/texts/pl";
const files = readdirSync(dir);

describe("word files", () => {
  it("include the default one", () => {
    expect(files).toContain(`${defaultTypingSettings.file.name}.json`);
  });

  it.each(files)("%s holds unique words typeable on a Polish keyboard", (file) => {
    const { words } = JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
    expect(words.length).toBeGreaterThan(defaultTypingSettings.words);
    expect(new Set(words).size).toBe(words.length);
    // Anything else could not be typed correctly.
    const untypeable = words.filter((word) => !/^[a-ząćęłńóśźżA-ZĄĆĘŁŃÓŚŹŻ.'-]+$/.test(word));
    expect(untypeable.slice(0, 10)).toEqual([]);
  });
});

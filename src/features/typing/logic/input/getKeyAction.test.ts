import { describe, expect, it } from "vitest";
import { getKeyAction } from "./getKeyAction";

const action = (init: Partial<KeyboardEvent>, altGraph = false) =>
  getKeyAction({
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    getModifierState: (name: string) => name === "AltGraph" && altGraph,
    ...init,
  } as KeyboardEvent);

describe("getKeyAction", () => {
  it("recognises typing keys", () => {
    expect(action({ key: "a", code: "KeyA" })).toBe("char");
    expect(action({ key: " ", code: "Space" })).toBe("space");
    expect(action({ key: "Enter", code: "Enter" })).toBe("space");
    expect(action({ key: "Backspace", code: "Backspace" })).toBe("backspace");
  });

  it("ignores shortcuts and modifier keys", () => {
    expect(action({ key: "c", code: "KeyC", ctrlKey: true })).toBeNull();
    expect(action({ key: "c", code: "KeyC", metaKey: true })).toBeNull();
    expect(action({ key: "f", code: "KeyF", altKey: true })).toBeNull();
    expect(action({ key: "Shift", code: "ShiftLeft" })).toBeNull();
    expect(action({ key: "Escape", code: "Escape" })).toBeNull();
  });

  it("keeps Polish diacritics typeable however AltGr is reported", () => {
    expect(action({ key: "ą", code: "KeyA", ctrlKey: true, altKey: true })).toBe("char");
    expect(action({ key: "ą", code: "KeyA" }, true)).toBe("char");
    expect(action({ key: "ą", code: "KeyA", altKey: true })).toBe("char");
  });
});

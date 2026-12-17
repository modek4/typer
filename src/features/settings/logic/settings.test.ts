import { describe, expect, it, vi } from "vitest";
import { applyTheme } from "./applyTheme";
import { changeUnitLogic } from "./changeUnit";
import { createToggleSetting } from "./createToggleSetting";
import { typingToggleSetting } from "./typingToggleSetting";
import { loadSettings } from "../storage/load";
import { saveSettings } from "../storage/save";
import { SETTINGS_VERSION } from "../storage/storage";
import { defaultTypingSettings } from "../../../types/TypingSettings";
import { TYPING_SPEED_UNITS } from "../../../types/TypingSpeedUnit";
import { EnabledSettingKey } from "../../../types/CheckboxInput";
import { withSettings } from "../../../test/helpers";

const punctuation = { ...defaultTypingSettings.punctuation, enabled: true };

describe("typingToggleSetting", () => {
  it("flips a setting and keeps its other fields", () => {
    expect(typingToggleSetting("numerical", withSettings({}))).toEqual({
      numerical: { ...defaultTypingSettings.numerical, enabled: true },
    });
  });

  it("ties capitals to punctuation", () => {
    const both = withSettings({ punctuation, capitals: { enabled: true } });
    expect(typingToggleSetting("capitals", withSettings({}))).toBeNull();
    expect(typingToggleSetting("capitals", withSettings({ punctuation }))).toEqual({
      capitals: { enabled: true },
    });
    expect(typingToggleSetting("punctuation", both)).toEqual({
      punctuation: { ...punctuation, enabled: false },
      capitals: { enabled: false },
    });
  });

  it("rejects keys that cannot be toggled", () => {
    expect(typingToggleSetting("time" as EnabledSettingKey, withSettings({}))).toBeNull();
    expect(typingToggleSetting("nope" as EnabledSettingKey, withSettings({}))).toBeNull();
  });

  it("reports only real changes", () => {
    const onChange = vi.fn();
    const toggle = createToggleSetting(withSettings({}), onChange);
    toggle("capitals");
    expect(onChange).not.toHaveBeenCalled();
    toggle("monkeyType");
    expect(onChange).toHaveBeenCalledWith({ monkeyType: { enabled: true } });
  });
});

describe("changeUnitLogic", () => {
  it("goes through every unit and back", () => {
    let settings = withSettings({});
    const seen = TYPING_SPEED_UNITS.map(() => (settings = changeUnitLogic(settings)).unit);
    expect(new Set(seen).size).toBe(TYPING_SPEED_UNITS.length);
    expect(settings.unit).toBe("wpm");
  });
});

describe("applyTheme", () => {
  it("keeps exactly one theme class", () => {
    applyTheme(true);
    expect(document.documentElement.className).toBe("theme-dark");
    applyTheme(false);
    expect(document.documentElement.className).toBe("theme-light");
  });
});

describe("storage", () => {
  const stored = (data: object, version = SETTINGS_VERSION) => JSON.stringify({ version, data });

  it("round-trips settings", () => {
    const settings = withSettings({ time: 60, inverted: true });
    saveSettings(settings);
    expect(loadSettings(sessionStorage.getItem("typingSettings")!)).toEqual(settings);
  });

  it("drops options removed from the app", () => {
    const old = stored({ ...defaultTypingSettings, time: 40, mode: "time", highlight: "letters" });
    expect(loadSettings(old)).toEqual(withSettings({ time: 40 }));
  });

  it("falls back to defaults for broken or foreign data", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(loadSettings("{not json")).toEqual(defaultTypingSettings);
    expect(loadSettings(stored(withSettings({ time: -5 })))).toEqual(defaultTypingSettings);
    expect(loadSettings(stored(withSettings({ time: 60 }), 1))).toEqual(defaultTypingSettings);
    expect(error).toHaveBeenCalledTimes(2);
  });
});

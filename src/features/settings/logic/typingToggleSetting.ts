import { TypingSettings } from "../../../types/TypingSettings";
import { EnabledSettingKey } from "../../../types/CheckboxInput";

export const typingToggleSetting = (
    key: EnabledSettingKey,
    settings: TypingSettings,
): Partial<TypingSettings> | null => {
    if (!(key in settings)) return null;
    const setting = settings[key];
    if (typeof setting !== "object" || !("enabled" in setting)) return null;
    if (key === "capitals" && settings.punctuation.enabled === false) return null;
    if (key === "punctuation" && settings.capitals.enabled === true && settings.punctuation.enabled === true) {
        return {
            punctuation: { ...settings.punctuation, enabled: false },
            capitals: { ...settings.capitals, enabled: false },
        };
    }
    return {
        [key]: {
            ...settings[key],
            enabled: !settings[key].enabled,
        },
    }
}
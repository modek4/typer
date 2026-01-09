import { TypingSettings } from "../../../domain/TypingSettings";

type EnabledSettingKey = {
    [K in keyof TypingSettings]: TypingSettings[K] extends { enabled: boolean } ? K : never;
}[keyof TypingSettings];

export const toggle = (key: EnabledSettingKey, settings: TypingSettings, onChange: (changes: Partial<TypingSettings>) => void) => {
    if (!(key in settings)) return;
    if (typeof settings[key] !== "object" || !("enabled" in settings[key])) return;
    if (key === "capitals" && settings.punctuation.enabled === false) return;
    if (key === "punctuation" && settings.capitals.enabled === true && settings.punctuation.enabled === true) {
        onChange({
            punctuation: {
                ...settings.punctuation,
                enabled: false,
            },
            capitals: {
                ...settings.capitals,
                enabled: false,
            },
        } as Partial<TypingSettings>);
        return;
    }
    onChange({
        [key]: {
            ...settings[key],
            enabled: !settings[key].enabled,
        },
    } as Partial<TypingSettings>);
};
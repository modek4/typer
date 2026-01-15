import { TypingSettings } from "../../../types/TypingSettings";
import { EnabledSettingKey } from "../../../types/CheckboxInput";
import { typingToggleSetting } from "./typingToggleSetting";

export const createToggleSetting = (settings: TypingSettings, onChange: (changes: Partial<TypingSettings>) => void) => {
    return (key: EnabledSettingKey) => {
        const patch = typingToggleSetting(key, settings);
        if (patch) onChange(patch);
    }
};
import { storedSettingsSchema } from "./storage";
import { TypingSettings, defaultTypingSettings } from "../../../domain/TypingSettings";

export const loadSettings = (value: string): TypingSettings => {
  try {
    const parsed = JSON.parse(value);
    const result = storedSettingsSchema.safeParse(parsed);
    if (!result.success) {
      console.error("SETTINGS VALIDATION FAILED", result.error.format());
      return defaultTypingSettings;
    }
    return {
      ...defaultTypingSettings,
      ...result.data.data,
    };
  } catch {
    return defaultTypingSettings;
  }
};

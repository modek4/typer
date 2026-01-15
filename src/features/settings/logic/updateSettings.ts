import { TypingSettings } from "../schema";

export const updateSettingsLogic = (prev: TypingSettings, patch: Partial<TypingSettings>): TypingSettings => ({
    ...prev,
    ...patch,
});
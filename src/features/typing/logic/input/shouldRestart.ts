import { TypingSettings } from "../../../../types/TypingSettings";

export const shouldRestart = (e: KeyboardEvent, settings: TypingSettings): boolean => {
    if (!settings.fastRestart.enabled) return false;
    return e.key.toLowerCase() === settings.fastRestart.key.toLowerCase();
}
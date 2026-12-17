import { TypingSettings, timeOptions } from "../../../types/TypingSettings";

// Sends only the time: this runs after a delay, so a full settings copy could be stale.
export const changeTime = (
    newIndex: number,
    onChange: (changes: Partial<TypingSettings>) => void
) => {
    onChange({ time: timeOptions[newIndex] });
};

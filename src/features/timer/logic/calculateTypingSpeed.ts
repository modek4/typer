import { TypingSpeedUnit, TypingSpeedInput } from "../../../types/TypingSpeedUnit";

// Without a floor the first few keystrokes would show speeds in the hundreds.
const MIN_ELAPSED_MS = 1000;

export const calculateTypingSpeed = (
    unit: TypingSpeedUnit,
    { chars, elapsedMs }: TypingSpeedInput
): number => {
    if (elapsedMs <= 0) return 0;
    const seconds = Math.max(elapsedMs, MIN_ELAPSED_MS) / 1000;
    const minutes = seconds / 60;
    const hours = minutes / 60;
    switch (unit) {
        case "cps":
            return chars / seconds;
        case "cpm":
            return chars / minutes;
        case "wps":
            return chars / 5 / seconds;
        case "wpm":
            return chars / 5 / minutes;
        case "wph":
            return chars / 5 / hours;
        default:
            return 0;
    }
}
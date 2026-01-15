import { TypingSettings } from "../../../../types/TypingSettings";
import { insertNumber } from "../helpers/insertNumber";

export const applyNumerical = (word: string, settings: TypingSettings): string | null => {
    const conditions = [
        settings.numerical.enabled,
        word.length <= 4,
        Math.random() < settings.numerical.numberInsertionRate
    ];
    if (conditions.every(Boolean)) {
        const min = settings.numerical.lengthRange[0];
        const max = settings.numerical.lengthRange[1];
        const length = Math.floor(Math.random() * (max - min + 1)) + min;
        return insertNumber(length);
    }
    return null;
}
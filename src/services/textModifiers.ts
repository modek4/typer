import { TypingSettings } from "../domain/TypingSettings";
import { sentenceEndings, commas, numbers } from "../domain/TypingSettings";


type ModifierContext = {
    isSentenceStart: boolean;
    wordIndex: number;
};

const capitalizeFirstLetter = (word: string): string => {
    if (word.length === 0) return word;
    return word[0].toUpperCase() + word.slice(1);
}

const insertNumber = (length: number): string => {
    return Array.from({ length }, () =>
        randomChoice(numbers)
    ).join("");
}

const randomChoice = <T>(arr: T[]): T => {
    return arr[Math.floor(Math.random() * arr.length)];
}

export const applyModifiers = (
    word: string,
    settings: TypingSettings,
    ctx: ModifierContext
): string => {
    let result = word;

    if (settings.capitals.enabled && settings.punctuation.enabled && ctx.isSentenceStart) result = capitalizeFirstLetter(result);

    if (
        settings.numerical.enabled &&
        word.length <= 4 &&
        Math.random() < settings.numerical.numberInsertionRate
    ) {
        const min = settings.numerical.lengthRange[0];
        const max = settings.numerical.lengthRange[1];
        const length = Math.floor(Math.random() * (max - min + 1)) + min;
        return insertNumber(length);
    }

    if (settings.punctuation.enabled) {
        const r = Math.random();

        if (r < 0.08) {
            result += randomChoice(sentenceEndings);
        } else if (r < 0.12) {
            result += commas;
        }
    }

    return result;
};

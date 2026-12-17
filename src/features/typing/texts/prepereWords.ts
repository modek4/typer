import { applyModifiers } from "./applyModifiers";
import { sentenceEndings, TypingSettings } from "../../../types/TypingSettings";

export const prepereWords = (words: string[], settings: TypingSettings, count: number): string[] => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const sliced = shuffled.slice(0, count);
    let isSentenceStart = true;
    return sliced.map((raw, index) => {
        const modified = applyModifiers(raw, settings, {
            isSentenceStart,
            wordIndex: index,
        });
        const endsWithSentence = new RegExp(`[${sentenceEndings.join("")}]$`).test(modified);
        isSentenceStart = endsWithSentence;

        return modified;
    });
};
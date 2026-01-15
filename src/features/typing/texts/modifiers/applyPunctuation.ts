import { randomChoice } from "../helpers/randomChoice";
import { sentenceEndings, commas, TypingSettings } from "../../../../types/TypingSettings";

export const applyPunctuation = (word: string, settings: TypingSettings): string => {
    if (!settings.punctuation.enabled) return word;
    const r = Math.random();

    if (r < 0.08) return word + randomChoice(sentenceEndings);
    if (r < 0.12) return word + commas;
    return word;
}
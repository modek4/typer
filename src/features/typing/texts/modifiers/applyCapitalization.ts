import { TypingSettings } from "../../../../types/TypingSettings";
import { ModifierContext } from "../../../../types/TextModifier";
import { capitalizeFirstLetter } from "../helpers/capitalizeFirstLetter";

export const applyCapitalization = (word: string, context: ModifierContext, settings: TypingSettings): string => {
    if (settings.capitals.enabled && settings.punctuation.enabled && context.isSentenceStart) return capitalizeFirstLetter(word);
    return word;
}
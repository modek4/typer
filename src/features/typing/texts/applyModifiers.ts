import { TypingSettings } from "../../../types/TypingSettings";
import { ModifierContext } from "../../../types/TextModifier";
import { applyNumerical } from "./modifiers/applyNumerical";
import { applyCapitalization } from "./modifiers/applyCapitalization";
import { applyPunctuation } from "./modifiers/applyPunctuation";

export const applyModifiers = (
    word: string,
    settings: TypingSettings,
    ctx: ModifierContext
): string => {
    const numerical = applyNumerical(word, settings);
    if (numerical !== null) return numerical;
    let results = applyCapitalization(word, ctx, settings);
    results = applyPunctuation(results, settings);
    return results;
};

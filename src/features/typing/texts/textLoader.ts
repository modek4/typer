import { Word } from "../../../classes/Word";
import { TypingSettings } from "../../../types/TypingSettings";
import { prepereWords } from "./prepereWords";
import { fetchWords } from "./fetchWords";
import { buildWordsModel } from "./buildWordsModel";


export const loadWords = async (settings: TypingSettings): Promise<Word[]> => {
    const raw = await fetchWords(settings);
    const preped = prepereWords(raw, settings);
    return buildWordsModel(preped);
};

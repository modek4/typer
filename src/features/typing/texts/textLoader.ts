import { Word } from "../../../classes/Word";
import { TypingSettings } from "../../../types/TypingSettings";
import { prepereWords } from "./prepereWords";
import { fetchWords } from "./fetchWords";
import { buildWordsModel } from "./buildWordsModel";
import { splitIntoPages } from "./splitIntoPages";

// One page of 100 words lasts 90 s only up to about 110 WPM; four cover well over 400.
const PAGE_COUNT = 4;

export const loadPages = async (settings: TypingSettings): Promise<Word[][]> => {
    const raw = await fetchWords(settings);
    const preped = prepereWords(raw, settings, settings.words * PAGE_COUNT);
    return splitIntoPages(buildWordsModel(preped), settings.words);
};

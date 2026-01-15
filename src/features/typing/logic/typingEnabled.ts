import { Word } from "../../../classes/Word";

export const typingEnabledLogic = (words: Word[], showSummary: boolean) => {
    return words.length > 0 && !showSummary;
}
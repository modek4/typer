import { Word } from "../../../classes/Word";
import { Letter } from "../../../classes/Letter";
export const buildWordsModel = (words: string[]) => {
    return words.map(word => {
        const letters = word.split("").map((c) => new Letter(c));
        return new Word(letters);
    });
}
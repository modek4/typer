import { Word } from "../domain/Word";
import { Letter } from "../domain/Letter";
import { TypingSettings } from "../domain/TypingSettings";
import { applyModifiers } from "./textModifiers";
import { sentenceEndings } from "../domain/TypingSettings";


export const loadWords = async (settings: TypingSettings): Promise<Word[]> => {
    const filePath = `./assets/texts/${settings.file.language}/${settings.file.name}.json`;
    const res = await fetch(filePath);
    const data = await res.json();
    if (!Array.isArray(data.words))
        throw new Error("Invalid words file");

    const shuffled = [...data.words].sort(() => Math.random() - 0.5);
    const sliced = shuffled.slice(0, settings.words);

    let isSentenceStart = true;

    return sliced.map((raw: string, index: number) => {
        const modified = applyModifiers(raw, settings, {
            isSentenceStart,
            wordIndex: index,
        });
        if (new RegExp(`[${sentenceEndings.join("")}]$`).test(modified)) {
            isSentenceStart = true;
        } else {
            isSentenceStart = false;
        }

        const letters = modified.split("").map((c) => new Letter(c));
        return new Word(letters);
    });
};

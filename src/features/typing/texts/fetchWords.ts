import { TypingSettings } from "../../../types/TypingSettings";

export const fetchWords = async (settings: TypingSettings): Promise<string[]> => {
    const filePath = `./assets/texts/${settings.file.language}/${settings.file.name}.json`;
    const res = await fetch(filePath);
    const data = await res.json();
    if (!Array.isArray(data.words))
        throw new Error("Invalid words file");
    return data.words as string[];
}
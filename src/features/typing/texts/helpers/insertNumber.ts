import { randomChoice } from "./randomChoice";
import { numbers } from "../../../../types/TypingSettings";

export const insertNumber = (length: number): string => {
    return Array.from({ length }, () =>
        randomChoice(numbers)
    ).join("");
}

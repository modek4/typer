export const registerLetterRefLogic = (refs: HTMLSpanElement[][], w: number, l: number, el: HTMLSpanElement | null) => {
    if (!refs[w]) refs[w] = [];
    refs[w][l] = el!;
}
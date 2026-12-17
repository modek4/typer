export const calculateAccuracy = (charsTyped: number, errors: number): number => {
    if (charsTyped <= 0) return 100;
    return Math.round(((charsTyped - errors) / charsTyped) * 10000) / 100;
}

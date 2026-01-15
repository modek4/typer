import { TypingSettings } from "../schema";

export const toggleInvertLogic = (prev: TypingSettings): TypingSettings => ({
    ...prev,
    inverted: !prev.inverted,
});
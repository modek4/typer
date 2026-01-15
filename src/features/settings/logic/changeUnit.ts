import { TYPING_SPEED_UNITS } from "../../../types/TypingSpeedUnit";
import { TypingSettings } from "../schema";

export const changeUnitLogic = (prev: TypingSettings): TypingSettings => {
    const index = TYPING_SPEED_UNITS.indexOf(prev.unit);
    return {
        ...prev,
        unit: TYPING_SPEED_UNITS[(index + 1) % TYPING_SPEED_UNITS.length],
    };
};
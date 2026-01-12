import { TypeState } from "./Typing";
import { TypingSpeedUnit } from "./TypingSpeedUnit";

export type TimerProps = {
    state: TypeState;
    maxTimeSec: number;
    onChangeUnit: () => void;
    unit: TypingSpeedUnit;
};
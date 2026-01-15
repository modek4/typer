import { TypeState } from "../classes/Typing";
import { TypingSpeedUnit } from "./TypingSpeedUnit";

export type TimerComponentProps = {
    state: TypeState;
    maxTimeSec: number;
    unit: TypingSpeedUnit;
    onChangeUnit: () => void;
};
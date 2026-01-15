import { TypeState } from "../classes/Typing";
import { TypingSettings } from "./TypingSettings";

export type SummaryComponentProps = {
    state: TypeState;
    settings: TypingSettings;
    onClose: () => void;
};
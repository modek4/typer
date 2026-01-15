import { TypingSettings } from "../../../../types/TypingSettings";
import { TypeState, Typing } from "../../../../classes/Typing";

export const handleKeyEvent = (e: KeyboardEvent, prev: TypeState, settings: TypingSettings): TypeState => {
    return Typing.handleKey(e, prev, settings);
}
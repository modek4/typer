import { TypingSettings } from "./TypingSettings";
import { RefObject } from "react";

export type TextsProps = {
    settings: TypingSettings;
    restartRef?: RefObject<(() => void) | null>;
    onRestart?: () => void;
    onChangeUnit?: () => void;
};
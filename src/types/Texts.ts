import { TypeState } from "../classes/Typing";
import { TypingSettings } from "./TypingSettings";
import { RefObject } from "react";
import { Word } from "../classes/Word";

export type TextsProps = {
    settings: TypingSettings;
    restartRef?: RefObject<(() => void) | null>;
    onRestart?: () => void;
    onChangeUnit?: () => void;
};

export type TextsLogicProps = {
    state: TypeState;
    loading: boolean;
    loadFailed: boolean;
    showSummary: boolean;
    activeWordIndex: number;
    activeLetterIndex: number;
    words: Word[];
    containerRef: RefObject<HTMLDivElement | null>;
    letterRefs: RefObject<HTMLSpanElement[][]>;
    registerLetterRef: (w: number, l: number, el: HTMLSpanElement | null) => void;
    typingEnabled: boolean;
    capsLock: boolean;
    handleSummaryClose: () => void;

}
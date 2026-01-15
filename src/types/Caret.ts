import { MutableRefObject, RefObject } from "react";
import { TypingSettings } from "./TypingSettings";

export type CaretComponentProps = {
    containerRef: RefObject<HTMLDivElement | null>;
    letterRefs: MutableRefObject<HTMLSpanElement[][]>;
    activeWordIndex: number;
    activeLetterIndex: number;
    settings: TypingSettings;
};

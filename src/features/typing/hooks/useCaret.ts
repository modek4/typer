import { MutableRefObject, RefObject, useLayoutEffect, useState } from "react";
import caretViewScroll from "../logic/caretScroll";

export function useCaret(
    containerRef: RefObject<HTMLDivElement | null>,
    letterRefs: MutableRefObject<HTMLSpanElement[][]>,
    activeWordIndex: number,
    activeLetterIndex: number,
    wordsLength: number
) {
    const [caret, setCaret] = useState({ x: 0, y: 0 });

    useLayoutEffect(() => {
        const word = letterRefs.current[activeWordIndex];
        const container = containerRef.current;

        if (!word || !container) return;
        if (activeLetterIndex < 0) return;

        const clamped = Math.min(activeLetterIndex, word.length - 1);
        const isAfterLast = activeLetterIndex >= word.length;
        const baseEl = word[clamped];

        if (!baseEl?.isConnected) return;

        const rect = baseEl.getBoundingClientRect();
        const parentRect = container.getBoundingClientRect();

        const x = isAfterLast
            ? rect.left - parentRect.left + rect.width
            : rect.left - parentRect.left;

        const y = rect.top - parentRect.top;

        setCaret({ x, y });
        caretViewScroll(y, container);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeWordIndex, activeLetterIndex, wordsLength]);

    return caret;
}

import { RefObject, useRef, MutableRefObject } from "react";

export function useCaret(
    caretRef: RefObject<HTMLDivElement | null>,
    containerRef: RefObject<HTMLDivElement | null>,
    letterRefs: MutableRefObject<HTMLSpanElement[][]>
) {
    const lastPos = useRef({ x: 0, y: 0 });

    const moveCaret = (wordIndex: number, letterIndex: number) => {
        const caret = caretRef.current;
        const container = containerRef.current;
        const letters = letterRefs.current[wordIndex];

        if (!caret || !container || !letters || letters.length === 0) return;

        const clampedIndex = Math.min(letterIndex, letters.length - 1);
        const baseEl = letters[clampedIndex];

        if (!baseEl || !baseEl.isConnected) return;

        const rect = baseEl.getBoundingClientRect();
        const parent = container.getBoundingClientRect();

        const isAfterLast = letterIndex >= letters.length;

        const x = isAfterLast
            ? rect.left - parent.left + baseEl.offsetWidth
            : rect.left - parent.left;

        const y = rect.top - parent.top;

        requestAnimationFrame(() => {
            caret.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });

        lastPos.current = { x, y };
    };

    return { moveCaret };
}
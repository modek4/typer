import { RefObject, useLayoutEffect, useRef } from "react";
import { Word } from "../../../domain/Word";

type CaretMove = (wordIndex: number, letterIndex: number, words: Word[]) => void;

type Metrics = {
    ready: boolean;
    letterWidth: number;
    lineHeight: number;
    lettersPerLine: number;
};

export function useBetterCaret(
    caretRef: RefObject<HTMLDivElement | null>,
    containerRef: RefObject<HTMLDivElement | null>
): { moveCaret: CaretMove } {
    const metricsRef = useRef<Metrics>({
        ready: false,
        letterWidth: 0,
        lineHeight: 0,
        lettersPerLine: 0,
    });

    const measureMetrics = () => {
        const container = containerRef.current;
        if (!container) return;

        const span = document.createElement("span");
        span.textContent = "a";
        span.style.visibility = "hidden";
        span.style.position = "absolute";
        span.style.whiteSpace = "pre";
        span.style.font = "inherit";

        container.appendChild(span);

        const rect = span.getBoundingClientRect();
        const letterWidth = rect.width || 1;
        const lineHeight = rect.height || 1;

        container.removeChild(span);

        const containerRect = container.getBoundingClientRect();
        const lettersPerLine = Math.max(1, Math.floor(containerRect.width / letterWidth));

        metricsRef.current = {
            ready: true,
            letterWidth,
            lineHeight,
            lettersPerLine,
        };
    };

    useLayoutEffect(() => {
        measureMetrics();

        const onResize = () => {
            measureMetrics();
        };

        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const moveCaret: CaretMove = (wordIndex, letterIndex, words) => {
        const caret = caretRef.current;
        const container = containerRef.current;
        const metrics = metricsRef.current;

        if (!caret || !container || !metrics.ready) return;

        const { letterWidth, lineHeight, lettersPerLine } = metrics;

        let globalIndex = letterIndex;

        for (let i = 0; i < wordIndex; i++) {
            const wordsLength = (words[i] as Word).length ?? 0;
            globalIndex += wordsLength + 1; // +1 za spację między słowami
        }

        if (globalIndex < 0) globalIndex = 0;

        const col = globalIndex % lettersPerLine;
        const row = Math.floor(globalIndex / lettersPerLine);

        const x = col * letterWidth;
        const y = row * lineHeight;

        caret.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    return { moveCaret };
}
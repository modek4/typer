import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CaretComponentProps } from "../../../types/Caret";

const useCaret = ({
    containerRef,
    letterRefs,
    activeWordIndex,
    activeLetterIndex,
    settings,
}: CaretComponentProps) => {
    const caretRef = useRef<HTMLDivElement | null>(null);
    const positionRef = useRef<() => void>(() => {});
    const [isTyping, setIsTyping] = useState(false);

    const style = settings?.caret.style ?? "bar";
    const barWidth = settings?.caret.size.width || 2;
    // The horizontal offset separates a bar from its letter; the other styles cover the letter.
    const offsetX = style === "bar" ? (settings?.caret.size.offsetX ?? 0) * 16 : 0;
    const offsetY = (settings?.caret.size.offsetY ?? 0) * 16;

    useEffect(() => {
        setIsTyping(true);

        const timeout = setTimeout(() => {
            setIsTyping(false);
        }, 500);

        return () => clearTimeout(timeout);
    }, [activeWordIndex, activeLetterIndex]);

    useLayoutEffect(() => {
        const position = () => {
            const containerEl = containerRef.current;
            const caretEl = caretRef.current;
            const wordLetters = letterRefs.current[activeWordIndex];

            if (!containerEl || !caretEl || !wordLetters || wordLetters.length === 0) return;

            let letterEl = wordLetters[activeLetterIndex];
            const lastIndex = wordLetters.length - 1;
            let isAtEnd = false;

            if (!letterEl) {
                if (activeLetterIndex >= wordLetters.length) {
                    letterEl = wordLetters[lastIndex];
                    isAtEnd = true;
                } else if (activeLetterIndex > 0) {
                    letterEl = wordLetters[activeLetterIndex - 1];
                    isAtEnd = true;
                } else {
                    caretEl.style.opacity = "0";
                    return;
                }
            }

            const letterRect = letterEl.getBoundingClientRect();
            const containerRect = containerEl.getBoundingClientRect();

            let y = letterRect.top - containerRect.top + offsetY;
            let x = letterRect.left - containerRect.left + offsetX;
            if (isAtEnd)
                x += letterRect.width;
            if (style === "underline")
                y += letterRect.height - barWidth;

            caretEl.style.width = `${style === "bar" ? barWidth : letterRect.width}px`;
            caretEl.style.opacity = "1";
            caretEl.style.transform = `translate(${x}px, ${y}px)`;
        };

        position();
        positionRef.current = position;
    }, [activeWordIndex, activeLetterIndex, containerRef, letterRefs, style, barWidth, offsetX, offsetY]);

    // Resizing re-wraps the text without moving to another letter.
    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new ResizeObserver(() => positionRef.current());
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [containerRef]);

    return { caretRef, isTyping };
}

export default useCaret;
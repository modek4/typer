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
    const [isTyping, setIsTyping] = useState(false);

    const offsetX = (settings?.caret.size.offsetX ?? 0) * 16;
    const offsetY = (settings?.caret.size.offsetY ?? 0) * 16;

    useEffect(() => {
        setIsTyping(true);

        const timeout = setTimeout(() => {
            setIsTyping(false);
        }, 500);

        return () => clearTimeout(timeout);
    }, [activeWordIndex, activeLetterIndex]);

    useLayoutEffect(() => {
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

        const y = letterRect.top - containerRect.top + offsetY;
        let x = letterRect.left - containerRect.left + offsetX;
        if (isAtEnd)
            x += letterRect.width;

        caretEl.style.opacity = "1";
        caretEl.style.transform = `translate(${x}px, ${y}px)`;
    }, [activeWordIndex, activeLetterIndex, containerRef, letterRefs, offsetX, offsetY]);

    return { caretRef, isTyping };
}

export default useCaret;
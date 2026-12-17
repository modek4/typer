import { useCallback, useRef } from "react";
import { TextsLogicProps, TextsProps } from "../../../types/Texts";
import { useTypingListener } from "../hooks/useTypingListener";
import { useTypingSession } from "./useTypingSession";
import { handleSummaryLogic } from "../logic/handleSummary";
import { typingEnabledLogic } from "../logic/typingEnabled";
import { registerLetterRefLogic } from "../logic/registerLetter";

export const useTexts = ({ settings, restartRef, onRestart }: TextsProps): TextsLogicProps => {
    const { state, setState, settingsRef, loading, loadFailed, showSummary } = useTypingSession({
        settings,
        restartRef,
    });
    const { activeWordIndex, activeLetterIndex, words } = state;

    const containerRef = useRef<HTMLDivElement>(null);
    const letterRefs = useRef<HTMLSpanElement[][]>([]);

    const registerLetterRef = useCallback(
        (w: number, l: number, el: HTMLSpanElement | null) => registerLetterRefLogic(letterRefs.current, w, l, el),
        []
    );
    const getSettings = useCallback(() => settingsRef.current, [settingsRef]);

    const typingEnabled = typingEnabledLogic(words, showSummary);
    const { capsLock } = useTypingListener(typingEnabled, setState, getSettings);

    const handleSummaryClose = () => handleSummaryLogic(onRestart);

    return {
        state,
        loading,
        loadFailed,
        showSummary,
        activeWordIndex,
        activeLetterIndex,
        words,
        containerRef,
        letterRefs,
        registerLetterRef,
        typingEnabled,
        capsLock,
        handleSummaryClose,
    };
};
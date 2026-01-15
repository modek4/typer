import { useEffect, useRef } from "react";
import { TypingSettings } from "../../../types/TypingSettings";
import { shouldRestart } from "../logic/input/shouldRestart";

export const useRestartListener = (getSettings: () => TypingSettings) => {
    const restartRef = useRef<(() => void) | null>(null);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            const settings = getSettings();
            if (shouldRestart(e, settings)) restartRef.current?.();
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [getSettings]);

    return restartRef;
};
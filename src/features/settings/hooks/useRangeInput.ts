import { useState, useEffect } from "react";
import { timeOptions } from "../../../types/TypingSettings";
import { useRangeProps } from "../../../types/RangeInput";

export const useRangeInput = ({
    settings,
    onChange,
}: useRangeProps) => {
    const initialIndex = timeOptions.indexOf(settings);
    const [index, setIndex] = useState(initialIndex >= 0 ? initialIndex : 0);

    useEffect(() => {
        if (timeOptions[index] === settings) return;
        const timeout = setTimeout(() => {
            onChange(index);
        }, 500);

        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index]);

    useEffect(() => {
        const newIndex = timeOptions.indexOf(settings);
        if (newIndex !== -1 && newIndex !== index) {
            setIndex(newIndex);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [settings]);

    const percentage = (index / (timeOptions.length - 1)) * 100;

    return { index, setIndex, percentage };
}
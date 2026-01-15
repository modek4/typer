import { useEffect, useState } from "react";
import { MotionValue } from "motion/react";

export const useDockLabel = (isHovered: MotionValue<number> | undefined) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!isHovered) return;
        const unsubscribe = isHovered.on("change", (latest) => {
            setIsVisible(latest === 1);
        });
        return () => unsubscribe();
    }, [isHovered]);

    return { isVisible };
};
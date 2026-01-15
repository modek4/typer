import { useMemo } from "react";
import { useMotionValue, useTransform, useSpring } from "motion/react";
import { useDockProps } from "../../../types/Dock";

export const useDock = ({
    dockHeight,
    magnification,
    panelHeight,
    spring,
}: useDockProps) => {
    const mouseX = useMotionValue(Infinity);
    const isHovered = useMotionValue(0);

    const maxHeight = useMemo(
        () => Math.max(dockHeight, magnification + magnification / 2 + 4),
        [magnification, dockHeight]
    );
    const heightRow = useTransform(isHovered, [0, 1], [panelHeight, maxHeight]);
    const height = useSpring(heightRow, spring);

    return { mouseX, isHovered, height };
}
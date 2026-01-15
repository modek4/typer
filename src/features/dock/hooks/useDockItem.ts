import { useRef, useState } from "react";
import { useMotionValue, useTransform, useSpring } from "motion/react";
import { useDockItemProps } from "../../../types/Dock";

export const useDockItem = ({
    mouseX,
    spring,
    distance,
    magnification,
    baseItemSize,
}: useDockItemProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const isHovered = useMotionValue(0);
    const [hovered, setHovered] = useState(false);

    const mouseDistance = useTransform(mouseX, (val) => {
        const rect = ref.current?.getBoundingClientRect() ?? {
            x: 0,
            width: baseItemSize,
        };
        return val - rect.x - baseItemSize / 2;
    });

    const targetSize = useTransform(
        mouseDistance,
        [-distance, 0, distance],
        [baseItemSize, magnification, baseItemSize]
    );
    const size = useSpring(targetSize, spring);

    return { ref, isHovered, size, hovered, setHovered };
};
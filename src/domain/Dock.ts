import { MotionValue, SpringOptions } from "motion/react";
import { ReactNode } from "react";

type DockItemData = {
    icon: ReactNode;
    label: ReactNode;
    onClick: () => void;
    className?: string;
    popover?: ReactNode;
};

export type DockProps = {
    items: DockItemData[];
    className?: string;
    distance?: number;
    panelHeight?: number;
    baseItemSize?: number;
    dockHeight?: number;
    magnification?: number;
    spring?: SpringOptions;
};

export type DockItemProps = {
    className?: string;
    children: ReactNode;
    onClick?: () => void;
    mouseX: MotionValue<number>;
    spring: SpringOptions;
    distance: number;
    baseItemSize: number;
    magnification: number;
    popover?: ReactNode;
};


export type DockLabelProps = {
    className?: string;
    children: ReactNode;
    isHovered?: MotionValue<number>;
};

export type DockIconProps = {
    className?: string;
    children: ReactNode;
    isHovered?: MotionValue<number>;
};
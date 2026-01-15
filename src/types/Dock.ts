import { MotionValue, SpringOptions } from "motion/react";
import { ReactNode } from "react";
import { TypingSettings } from "./TypingSettings";

export type useDockItemsProps = {
    settings: TypingSettings;
    restart: () => void;
    toggleInvert: () => void;
    updateSettings: (patch: Partial<TypingSettings>) => void;
};

type DockItemData = {
    icon: ReactNode;
    label: ReactNode;
    onClick: () => void;
    className?: string;
    popover?: ReactNode;
};

export type DockComponentProps = {
    items: DockItemData[];
    className?: string;
    distance?: number;
    panelHeight?: number;
    baseItemSize?: number;
    dockHeight?: number;
    magnification?: number;
    spring?: SpringOptions;
};

export type useDockProps = {
    dockHeight: number;
    magnification: number;
    panelHeight: number;
    spring: SpringOptions;
};

export type DockItemComponentProps = {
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

export type useDockItemProps = {
    mouseX: MotionValue<number>;
    spring: SpringOptions;
    distance: number;
    magnification: number;
    baseItemSize: number;
};


export type DockLabelComponentProps = {
    className?: string;
    children: ReactNode;
    isHovered?: MotionValue<number>;
};

export type DockIconComponentProps = {
    className?: string;
    children: ReactNode;
    isHovered?: MotionValue<number>;
};

export type DockSettingsComponentProps = {
    settings: TypingSettings;
    onChange: (changes: Partial<TypingSettings>) => void;
};
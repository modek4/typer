import { MotionValue } from "motion/react";

type DockIconProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

export const DockIcon = ({ children, className = "" }: DockIconProps) => {
  return <div className={`dock-icon ${className}`}>{children}</div>;
};

import { DockIconProps } from "../../domain/Dock";

const IconComponent = ({ children, className = "" }: DockIconProps) => {
  return <div className={`dock-icon ${className}`}>{children}</div>;
};

export default IconComponent;

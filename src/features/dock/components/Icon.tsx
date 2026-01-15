import { DockIconComponentProps } from "../../../types/Dock";

const IconComponent = ({ children, className = "" }: DockIconComponentProps) => {
  return <div className={`dock-icon ${className}`}>{children}</div>;
};

export default IconComponent;

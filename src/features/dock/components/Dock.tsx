import ItemComponent from "./Item";
import IconComponent from "./Icon";
import LabelComponent from "./Label";
import { DockComponentProps } from "../../../types/Dock";
import { motion } from "motion/react";
import { useDock } from "../hooks/useDock";

const DockComponent = ({
  items,
  className = "",
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  dockHeight = 256,
  baseItemSize = 50,
}: DockComponentProps) => {
  const { mouseX, isHovered, height } = useDock({
    dockHeight,
    magnification,
    panelHeight,
    spring,
  });

  return (
    <motion.div style={{ height, scrollbarWidth: "none" }} className="dock-outer">
      <motion.div
        onMouseMove={({ pageX }) => {
          isHovered.set(1);
          mouseX.set(pageX);
        }}
        onMouseLeave={() => {
          isHovered.set(0);
          mouseX.set(Infinity);
        }}
        className={`dock-panel ${className}`}
        style={{ height: panelHeight }}
        role="toolbar"
        aria-label="Application dock">
        {items.map((item, index) => (
          <ItemComponent
            key={index}
            onClick={item.onClick}
            className={item.className}
            mouseX={mouseX}
            spring={spring}
            popover={item.popover}
            distance={distance}
            magnification={magnification}
            baseItemSize={baseItemSize}>
            <IconComponent>{item.icon}</IconComponent>
            {!item.popover && <LabelComponent>{item.label}</LabelComponent>}
          </ItemComponent>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default DockComponent;

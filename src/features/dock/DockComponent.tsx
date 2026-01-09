import ItemComponent from "../dock/ItemComponent";
import IconComponent from "../dock/IconComponent";
import LabelComponent from "../dock/LabelComponent";
import { DockProps } from "../../domain/Dock";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { useMemo } from "react";

const DockComponent = ({
  items,
  className = "",
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  dockHeight = 256,
  baseItemSize = 50,
}: DockProps) => {
  const mouseX = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);

  const maxHeight = useMemo(
    () => Math.max(dockHeight, magnification + magnification / 2 + 4),
    [magnification, dockHeight]
  );
  const heightRow = useTransform(isHovered, [0, 1], [panelHeight, maxHeight]);
  const height = useSpring(heightRow, spring);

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

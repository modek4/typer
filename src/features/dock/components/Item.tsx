import { DockItemComponentProps } from "../../../types/Dock";
import { MotionValue, motion, AnimatePresence } from "motion/react";
import React, { Children, cloneElement } from "react";
import { useDockItem } from "../hooks/useDockItem";

const ItemComponent = ({
  children,
  className = "",
  onClick,
  mouseX,
  spring,
  popover,
  distance,
  magnification,
  baseItemSize,
}: DockItemComponentProps) => {
  const { ref, isHovered, size, hovered, setHovered } = useDockItem({
    mouseX,
    spring,
    distance,
    magnification,
    baseItemSize,
  });

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size,
      }}
      onHoverStart={() => {
        isHovered.set(1);
        setHovered(true);
      }}
      onHoverEnd={() => {
        isHovered.set(0);
        setHovered(false);
      }}
      onFocus={() => {
        isHovered.set(1);
        setHovered(true);
      }}
      onBlur={() => {
        isHovered.set(0);
        setHovered(false);
      }}
      onClick={onClick}
      className={`dock-item ${className}`}
      tabIndex={0}
      role="button"
      aria-haspopup="true">
      {Children.map(children, (child) =>
        React.isValidElement(child)
          ? cloneElement(child as React.ReactElement<{ isHovered?: MotionValue<number> }>, {
              isHovered,
            })
          : child
      )}
      <AnimatePresence>
        {popover && hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-full mb-2 bg-(--bg-color) rounded-lg shadow-lg">
            {popover}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ItemComponent;

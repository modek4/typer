import { DockItemProps } from "../../domain/Dock";
import {
  MotionValue,
  motion,
  useSpring,
  useTransform,
  useMotionValue,
  AnimatePresence,
} from "motion/react";
import React, { Children, cloneElement, useRef, useState } from "react";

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
}: DockItemProps) => {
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

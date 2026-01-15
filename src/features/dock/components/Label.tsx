import { DockLabelComponentProps } from "../../../types/Dock";
import { AnimatePresence, motion } from "motion/react";
import { useDockLabel } from "../hooks/useDockLabel";

const LabelComponent = ({ children, className = "", isHovered }: DockLabelComponentProps) => {
  const { isVisible } = useDockLabel(isHovered);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`dock-label ${className}`}
          role="tooltip"
          style={{ x: "-50%" }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LabelComponent;

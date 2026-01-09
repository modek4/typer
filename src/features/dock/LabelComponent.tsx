import { DockLabelProps } from "../../domain/Dock";
import { AnimatePresence, motion,  } from "motion/react";
import { useEffect, useState } from "react";

const LabelComponent = ({ children, className = "", isHovered }: DockLabelProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) return;
    const unsubscribe = isHovered.on("change", (latest) => {
      setIsVisible(latest === 1);
    });
    return () => unsubscribe();
  }, [isHovered]);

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

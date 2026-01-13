import { CaretProps } from "../../../domain/Caret";
import useCaret from "../hooks/useCaret";

const CaretComponent = ({
  containerRef,
  letterRefs,
  activeWordIndex,
  activeLetterIndex,
  settings,
}: CaretProps) => {
  const { caretRef, isTyping } = useCaret({
    containerRef,
    letterRefs,
    activeWordIndex,
    activeLetterIndex,
    settings,
  });
  const caretColor = settings?.caret.color || "var(--text-color)";
  const caretHeight = settings?.caret.size.height || 1.5;
  const caretWidth = settings?.caret.size.width || 2;
  return (
    <div
      ref={caretRef}
      className={`caret ${isTyping ? "caret-typing" : ""}`}
      style={{
        width: `${caretWidth}px`,
        height: `${caretHeight}em`,
        backgroundColor: caretColor,
        transition: "transform 100ms cubic-bezier(0.25, 0.1, 0.25, 1)",
      }}
    />
  );
};

export default CaretComponent;

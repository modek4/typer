import { CaretComponentProps } from "../../../types/Caret";
import useCaret from "../hooks/useCaret";

const CaretComponent = ({
  containerRef,
  letterRefs,
  activeWordIndex,
  activeLetterIndex,
  settings,
}: CaretComponentProps) => {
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
  const style = settings?.caret.style ?? "bar";
  return (
    <div
      ref={caretRef}
      className={`caret ${isTyping ? "caret-typing" : ""}`}
      style={{
        height: style === "underline" ? `${caretWidth}px` : `${caretHeight}em`,
        backgroundColor:
          style === "block" ? `color-mix(in srgb, ${caretColor} 30%, transparent)` : caretColor,
      }}
    />
  );
};

export default CaretComponent;

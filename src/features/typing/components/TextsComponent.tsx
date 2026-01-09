import { useRef } from "react";
import WordComponent from "./WordComponent";
import CaretComponent from "./CaretComponent";
import SpeedComponent from "./SpeedComponent";
import { useTypingListener } from "../../../hooks/useKeyListeners";
import { TextsProps } from "../../../domain/Texts";
import { useTypingSession } from "../hooks/useTypingSession";
import { useCaret } from "../hooks/useCaret";

const TextsComponent = ({ settings, restartRef }: TextsProps) => {
  const { state, setState, settingsRef, loading } = useTypingSession({ settings, restartRef });

  const { activeWordIndex, activeLetterIndex, words } = state;

  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<HTMLSpanElement[][]>([]);

  const caret = useCaret(
    containerRef,
    letterRefs,
    activeWordIndex,
    activeLetterIndex,
    words.length
  );

  const registerLetterRef = (w: number, l: number, el: HTMLSpanElement | null) => {
    if (!letterRefs.current[w]) letterRefs.current[w] = [];
    if (el) letterRefs.current[w][l] = el;
  };

  const typingEnabled = words.length > 0;
  const { lastInputTime, capsLock } = useTypingListener(
    typingEnabled,
    setState,
    () => settingsRef.current
  );
  if (loading) return null;

  return (
    <>
      <SpeedComponent state={state} />
      <div
        ref={containerRef}
        style={{ fontSize: `${settings.font.size}em` }}
        className="flex items-start relative flex-wrap gap-2 max-w-7/12 mt-4">
        {words.map((word, index) => (
          <WordComponent
            key={index}
            word={word}
            wordIndex={index}
            isActive={index === activeWordIndex}
            activeLetterIndex={index === activeWordIndex ? activeLetterIndex : -1}
            registerLetterRef={registerLetterRef}
          />
        ))}
        <CaretComponent
          x={caret.x}
          y={caret.y}
          settings={settings.caret}
          lastInputTime={lastInputTime}
        />
        {capsLock && (
          <div className="fixed top-2 right-2 bg-(--incorrect-color) text-(--background-color) px-2! py-1! rounded-md shadow-md select-none">
            Caps Lock
          </div>
        )}
      </div>
    </>
  );
};

export default TextsComponent;

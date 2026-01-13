import { useRef } from "react";
import WordComponent from "./WordComponent";
import TimerComponent from "../../timer/components/TimerComponent";
import SummaryComponent from "../../summary/components/SummaryComponent";
import CaretComponent from "../../caret/components/CaretComponent";
import { useTypingListener } from "../../../hooks/useKeyListeners";
import { TextsProps } from "../../../domain/Texts";
import { useTypingSession } from "../hooks/useTypingSession";

const TextsComponent = ({ settings, restartRef, onRestart, onChangeUnit }: TextsProps) => {
  const { state, setState, settingsRef, loading, showSummary } = useTypingSession({
    settings,
    restartRef,
  });

  const { activeWordIndex, activeLetterIndex, words } = state;

  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<HTMLSpanElement[][]>([]);

  const registerLetterRef = (w: number, l: number, el: HTMLSpanElement | null) => {
    if (!letterRefs.current[w]) letterRefs.current[w] = [];
    letterRefs.current[w][l] = el!;
  };

  const typingEnabled = words.length > 0 && !showSummary;
  const { capsLock } = useTypingListener(typingEnabled, setState, () => settingsRef.current);
  if (loading) return null;

  const handleSummaryClose = () => {
    onRestart?.();
  };

  return (
    <>
      <TimerComponent
        state={state}
        maxTimeSec={settings.time}
        unit={settings.unit}
        onChangeUnit={onChangeUnit ?? (() => {})}
      />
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
        {showSummary && (
          <SummaryComponent state={state} settings={settings} onClose={handleSummaryClose} />
        )}
        {capsLock && (
          <div className="fixed top-2 right-2 bg-(--incorrect-color) text-(--background-color) px-2! py-1! rounded-md shadow-md select-none">
            Caps Lock
          </div>
        )}
        {typingEnabled && (
          <CaretComponent
            containerRef={containerRef}
            letterRefs={letterRefs}
            activeWordIndex={activeWordIndex}
            activeLetterIndex={activeLetterIndex}
            settings={settings}
          />
        )}
      </div>
    </>
  );
};

export default TextsComponent;

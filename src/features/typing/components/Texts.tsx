import WordComponent from "./Word";
import LoadErrorComponent from "./LoadError";
import TimerComponent from "../../timer/components/Timer";
import SummaryComponent from "../../summary/components/Summary";
import CaretComponent from "../../caret/components/Caret";
import { TextsProps } from "../../../types/Texts";
import { useTexts } from "../hooks/useTexts";

const TextsComponent = ({ settings, restartRef, onRestart, onChangeUnit }: TextsProps) => {
  const {
    state,
    loading,
    loadFailed,
    showSummary,
    activeWordIndex,
    activeLetterIndex,
    words,
    containerRef,
    letterRefs,
    registerLetterRef,
    typingEnabled,
    capsLock,
    handleSummaryClose,
  } = useTexts({ settings, restartRef, onRestart });

  if (loading) return null;
  if (loadFailed) return <LoadErrorComponent onRetry={onRestart} />;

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
        {capsLock && settings.capslockWarning && (
          <div className="fixed top-2 right-2 bg-(--incorrect-color) text-black px-2! py-1! rounded-md shadow-md select-none">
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

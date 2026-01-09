import { Word } from "../../../domain/Word";
import LetterComponent from "./LetterComponent";

const WordComponent = ({
  word,
  isActive,
  activeLetterIndex,
  registerLetterRef,
  wordIndex,
}: {
  word: Word;
  isActive: boolean;
  activeLetterIndex: number;
  registerLetterRef: (w: number, l: number, el: HTMLSpanElement | null) => void;
  wordIndex: number;
}) => {
  return (
    <div className={`flex`}>
      {word.letters.map((letter, index) => (
        <LetterComponent
          key={index}
          letter={letter}
          active={isActive && index === activeLetterIndex}
          registerRef={(el) => registerLetterRef(wordIndex, index, el)}
        />
      ))}
    </div>
  );
};

export default WordComponent;

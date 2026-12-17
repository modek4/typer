import { memo } from "react";
import { WordComponentProps } from "../../../classes/Word"
import LetterComponent from "./Letter";

const WordComponent = ({
  word,
  isActive,
  activeLetterIndex,
  registerLetterRef,
  wordIndex,
}: WordComponentProps) => {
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

// A keystroke changes one word, so the others must not re-render.
export default memo(WordComponent);

import { TypeState } from "../../../../classes/Typing";

// charsTyped and errors stay untouched: a corrected mistake still lowers the accuracy.
const backspace = (state: TypeState): TypeState => {
  const { words, activeWordIndex, activeLetterIndex, correctChars } = state;
  const word = words[activeWordIndex];
  if (!word || activeLetterIndex === 0) return state;
  const index = activeLetterIndex - 1;
  const removed = word.letters[index];
  const newWords = [...words];
  newWords[activeWordIndex] = word.withLetter(index, removed.reset());
  return {
    ...state,
    words: newWords,
    activeLetterIndex: index,
    correctChars: removed.status === "correct" ? correctChars - 1 : correctChars,
  };
};

export default backspace;

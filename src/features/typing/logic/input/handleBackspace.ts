import { TypeState } from "../../../../classes/Typing";

const backspace = (state: TypeState, e: KeyboardEvent): TypeState => {
  const { words, activeWordIndex, activeLetterIndex, charsTyped } = state;
  const word = words[activeWordIndex];
  if (!word) return state;
  e.preventDefault();
  if (activeLetterIndex === 0) return state;
  const newWords = [...words];
  const newWord = word.clone();
  newWord.letters[activeLetterIndex - 1].reset();
  newWords[activeWordIndex] = newWord;
  return {
    ...state,
    words: newWords,
    activeLetterIndex: activeLetterIndex - 1,
    charsTyped: Math.max(0, charsTyped - 1),
  };
};

export default backspace;

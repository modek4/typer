import { TypeState } from "../../../../classes/Typing";
import { TypingSettings } from "../../../../types/TypingSettings";

const letterKey = (state: TypeState, key: string, settings: TypingSettings): TypeState => {
  const { words, activeWordIndex, activeLetterIndex, charsTyped, correctChars, errors } = state;
  const word = words[activeWordIndex];
  const expected = word?.letters[activeLetterIndex];
  if (!expected) return state;
  const checked = expected.check(key, settings);
  const newWords = [...words];
  newWords[activeWordIndex] = word.withLetter(activeLetterIndex, checked);
  return {
    ...state,
    words: newWords,
    activeLetterIndex: activeLetterIndex + 1,
    charsTyped: charsTyped + 1,
    correctChars: checked.isError ? correctChars : correctChars + 1,
    errors: checked.isError ? errors + 1 : errors,
  };
};

export default letterKey;

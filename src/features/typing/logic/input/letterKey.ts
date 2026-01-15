import { TypeState } from "../../../../classes/Typing";
import { TypingSettings } from "../../../../types/TypingSettings";

const letterKey = (state: TypeState, e: KeyboardEvent, settings: TypingSettings): TypeState => {
  const { words, activeWordIndex, activeLetterIndex, charsTyped, errors } = state;
  const word = words[activeWordIndex];
  if (!word) return state;
  const expected = word.letters[activeLetterIndex];
  if (!expected) return state;
  const newWords = [...words];
  const newWord = word.clone();
  const checked = expected.check(e.key, settings);
  newWord.letters[activeLetterIndex] = checked;
  newWords[activeWordIndex] = newWord;
  return {
    ...state,
    words: newWords,
    activeLetterIndex: activeLetterIndex + 1,
    charsTyped: charsTyped + 1,
    errors: checked.isError ? errors + 1 : errors,
  };
};

export default letterKey;

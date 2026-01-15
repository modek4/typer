import { TypeState } from "../../../../classes/Typing";

const space = (state: TypeState, e: KeyboardEvent): TypeState => {
  e.preventDefault();
  e.stopPropagation();
  const { words, activeWordIndex, activeLetterIndex, charsTyped } = state;
  const nextWordIndex = activeWordIndex + 1;
  if (!words[activeWordIndex] || nextWordIndex >= words.length) return state;
  if (activeLetterIndex >= (words[activeWordIndex]?.letters.length || 0)) {
    return {
      ...state,
      activeWordIndex: nextWordIndex,
      activeLetterIndex: 0,
      charsTyped: charsTyped + 1,
    };
  }
  return state;
};

export default space;

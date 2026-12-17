import { TypeState } from "../../../../classes/Typing";

const space = (state: TypeState): TypeState => {
  const { words, activeWordIndex, activeLetterIndex, charsTyped, correctChars } = state;
  const word = words[activeWordIndex];
  if (!word || activeLetterIndex < word.letters.length) return state;
  const advanced = {
    ...state,
    activeLetterIndex: 0,
    charsTyped: charsTyped + 1,
    correctChars: correctChars + 1,
  };
  const nextWordIndex = activeWordIndex + 1;
  if (nextWordIndex < words.length) return { ...advanced, activeWordIndex: nextWordIndex };

  const [nextPage, ...upcomingPages] = state.upcomingPages;
  if (!nextPage) return state;
  return { ...advanced, words: nextPage, upcomingPages, activeWordIndex: 0 };
};

export default space;

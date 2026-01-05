import { useEffect, useLayoutEffect, useRef, useState } from "react";
import WordComponent from "./Word";
import CaretComponent from "./Caret";
import caretViewScroll from "../utilities/caretViewScroll";
import { Word } from "../classes/Word";
import { Letter } from "../classes/Letter";
import { startListeners } from "../utilities/listeners";
import { TypeState, Typing } from "../classes/Typing";
import SpeedComponent from "./Speed";
import { TypingSettings } from "../classes/TypingSettings ";

type TextsProps = {
  numberOfItems?: number;
  file?: string;
  settings: TypingSettings;
};

const TextsComponent = ({ numberOfItems = 100, file = "polish_10k", settings }: TextsProps) => {
  const filePath = `/assets/${file.replace(/\s+/g, "_").toLowerCase()}.json`;
  const [state, setState] = useState<TypeState>(Typing.initialState());
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<HTMLSpanElement[][]>([]);
  const [caret, setCaret] = useState({ x: 0, y: 0 });
  const { activeWordIndex, activeLetterIndex, words } = state;
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    fetch(filePath)
      .then((response) => response.json())
      .then((data) => {
        if (!Array.isArray(data.words)) return;

        const shuffled = [...data.words].sort(() => 0.5 - Math.random());
        const sliced = shuffled.slice(0, numberOfItems);

        const words = sliced.map((w: string) => new Word(w.split("").map((c) => new Letter(c))));

        setState({
          ...Typing.initialState(),
          words,
        });
      })
      .catch(console.error);
  }, [filePath, numberOfItems]);

  useLayoutEffect(() => {
    const word = letterRefs.current[activeWordIndex];
    const container = containerRef.current;

    if (!word || !container) return;
    if (activeLetterIndex < 0) return;
    if (word.length === 0) return;

    const clampedIndex = Math.min(activeLetterIndex, word.length - 1);
    const isAfterLastLetter = activeLetterIndex >= word.length;
    const letterEl = isAfterLastLetter ? word[word.length - 1] : word[clampedIndex];

    if (!letterEl || !letterEl.isConnected) return;

    const letterRect = letterEl.getBoundingClientRect();
    const parentRect = container.getBoundingClientRect();

    const x = isAfterLastLetter
      ? letterRect.right - parentRect.left
      : letterRect.left - parentRect.left;

    const y = letterRect.top - parentRect.top;

    setCaret({ x, y });
    caretViewScroll(y, container);
  }, [activeWordIndex, activeLetterIndex, words.length]);

  const registerLetterRef = (w: number, l: number, el: HTMLSpanElement | null) => {
    if (!letterRefs.current[w]) letterRefs.current[w] = [];
    if (el) letterRefs.current[w][l] = el;
  };

  useEffect(() => {
    if (words.length === 0) return;
    return startListeners(setState, () => settingsRef.current);
  }, [words.length]);

  return (
    <>
      <SpeedComponent state={state} />
      <div
        ref={containerRef}
        className="flex items-start relative justify-start flex-wrap gap-2 max-w-7/12 mt-4">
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
        <CaretComponent x={caret.x} y={caret.y} />
      </div>
    </>
  );
};

export default TextsComponent;

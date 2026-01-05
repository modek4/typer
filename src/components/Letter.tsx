import { Letter } from "../classes/Letter";

const LetterComponent = ({
  letter,
  active,
  registerRef,
}: {
  letter: Letter;
  active?: boolean;
  registerRef?: (el: HTMLSpanElement | null) => void;
}) => {
  return (
    <span
      ref={registerRef}
      className={`
        text-3xl
        ${active ? "text-stone-500" : ""}
        ${
          letter.status === "correct"
            ? "text-green-500"
            : letter.status === "incorrect"
            ? "text-red-500"
            : "text-neutral-400"
        }
      `}>
      {letter.char}
    </span>
  );
};

export default LetterComponent;

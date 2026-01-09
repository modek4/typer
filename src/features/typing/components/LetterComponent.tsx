import { Letter } from "../../../domain/Letter";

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
      className={[
        "letter",
        active && "pending",
        letter.status === "correct" && "correct",
        letter.status === "incorrect" && "incorrect",
      ]
        .filter(Boolean)
        .join(" ")}>
      {letter.char}
    </span>
  );
};

export default LetterComponent;

import { LetterComponentProps } from "../../../classes/Letter";

const LetterComponent = ({ letter, active, registerRef }: LetterComponentProps) => {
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

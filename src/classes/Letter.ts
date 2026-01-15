import { normalizeChar } from "../features/typing/logic/normalizeChar"
import { TypingSettings } from "../types/TypingSettings";

export type LetterComponentProps = {
  letter: Letter;
  active?: boolean;
  registerRef?: (el: HTMLSpanElement | null) => void;
};

export type LetterStatus = "correct" | "incorrect" | "pending";

export class Letter {
  constructor(public char: string, public status: LetterStatus = "pending") { }

  check(input: string, settings: TypingSettings): Letter {
    const expected = normalizeChar(this.char, settings);
    const typed = normalizeChar(input, settings);
    return new Letter(this.char, typed === expected ? "correct" : "incorrect");
  }

  clone(): Letter {
    return new Letter(this.char, this.status);
  }

  get isError(): boolean {
    return this.status === "incorrect";
  }

  reset(): Letter {
    return new Letter(this.char, "pending");
  }
}

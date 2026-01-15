import { Letter } from "./Letter";

export type WordComponentProps = {
  word: Word;
  isActive: boolean;
  activeLetterIndex: number;
  registerLetterRef: (w: number, l: number, el: HTMLSpanElement | null) => void;
  wordIndex: number;
};

export class Word {
  constructor(public letters: Letter[]) {
    this.letters = letters;
  }

  getNextPendingIndex(): number {
    return this.letters.findIndex((l) => l.status === "pending");
  }

  isComplete(): boolean {
    return this.getNextPendingIndex() === -1;
  }

  isCorrect() {
    return this.letters.every((l) => l.status === "correct");
  }

  clone(): Word {
    return new Word(this.letters.map((l) => l.clone()));
  }

  reset(): Word {
    return new Word(this.letters.map((l) => l.reset()));
  }
}

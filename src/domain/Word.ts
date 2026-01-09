import { Letter } from "./Letter";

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

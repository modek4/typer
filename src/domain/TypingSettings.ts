import { TypingSpeedUnit } from "./TypingSpeedUnit";

export type TypingMode = "time" | "words" | "file";
export type HighlightMode = "letters" | "words" | "none";
export type CaretStyle = "block" | "underline" | "bar";

export const sentenceEndings = [".", "!", "?"];
export const commas = [","];
export const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export interface TypingSettings {
  monkeyType: {
    enabled: boolean;
  };
  capitals: {
    enabled: boolean;
  };
  punctuation: {
    enabled: boolean;
    commaInsertionRate: number;
    sentenceEndingRate: number;
  };
  numerical: {
    enabled: boolean;
    numberInsertionRate: number;
    lengthRange: [number, number];
  };
  mode: TypingMode;
  time: number;
  words: number;
  unit: TypingSpeedUnit;
  file: {
    name: string;
    language: string;
  };

  caret: {
    style: CaretStyle;
    height: number;
    color: string;
  };

  font: {
    size: number;
    family: string;
  };

  highlight: HighlightMode;
  inverted: boolean;
  capslockWarning: boolean;

  fastRestart: {
    enabled: boolean;
    key: string;
  };
}

export const defaultTypingSettings: Readonly<TypingSettings> = {
  monkeyType: {
    enabled: false,
  },
  capitals: {
    enabled: false,
  },
  punctuation: {
    enabled: false,
    commaInsertionRate: 0.12,
    sentenceEndingRate: 0.08,
  },
  numerical: {
    enabled: false,
    numberInsertionRate: 0.15,
    lengthRange: [1, 3],
  },
  mode: "time",
  time: 15,
  words: 100,
  unit: "wpm",
  file: { name: "10k", language: "pl" },
  caret: { style: "bar", height: 1.5, color: "#800080" },
  font: { size: 2, family: "Times New Roman" },
  highlight: "letters",
  inverted: false,
  capslockWarning: true,
  fastRestart: { enabled: true, key: "Escape" },
};

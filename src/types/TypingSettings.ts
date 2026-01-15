import { TypingSpeedUnit } from "./TypingSpeedUnit";

export type TypingMode = "time" | "words" | "file";
export type HighlightMode = "letters" | "words" | "none";
export type CaretStyle = "block" | "underline" | "bar";

export const sentenceEndings = [".", "!", "?"];
export const commas = [","];
export const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
export const timeOptions = [5, 10, 15, 25, 40, 60, 90];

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
    color: string;
    size: { height: number; width: number; offsetX: number; offsetY: number };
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
  caret: { style: "bar", size: { height: 1.5, width: 2, offsetX: -0.1, offsetY: 0 }, color: "" },
  font: { size: 2, family: "Times New Roman" },
  highlight: "letters",
  inverted: false,
  capslockWarning: true,
  fastRestart: { enabled: true, key: "Escape" },
};

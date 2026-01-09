export type TypingMode = "time" | "words" | "file";
export type HighlightMode = "letters" | "words" | "none";
export type CaretStyle = "block" | "underline" | "bar";

export interface TypingSettings {
  monkeyType: boolean;
  capitals: boolean;
  punctuation: boolean;
  numerical: boolean;

  mode: TypingMode;
  time: number;
  words: number;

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
  monkeyType: true,
  capitals: false,
  punctuation: false,
  numerical: false,
  mode: "time",
  time: 60,
  words: 100,
  file: { name: "10k", language: "pl" },
  caret: { style: "bar", height: 1.5, color: "#800080" },
  font: { size: 2, family: "Times New Roman" },
  highlight: "letters",
  inverted: false,
  capslockWarning: true,
  fastRestart: { enabled: true, key: "Escape" },
};

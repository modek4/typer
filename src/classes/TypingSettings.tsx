export type TypingSettings = {
  monkeyType: boolean;
  capitals: boolean;
  punctuation: boolean;
  numerical: boolean;
  mode: "time" | "words" | "file";
  time: number;
  words: number;
  file: string;
  caret: {
    style: "block" | "underline" | "bar";
    height: number;
    color: string;
  };
  font: {
    size: number;
    family: string;
  };
  highlight: "letters" | "words" | "none";
  inverted: boolean;
  capslockWarning: boolean;
  fastRestart: {
    enabled: boolean;
    key: string;
  };
};

export const defaultTypingSettings: TypingSettings = {
  monkeyType: true,
  capitals: false,
  punctuation: false,
  numerical: false,
  mode: "time",
  time: 60,
  words: 100,
  file: "polish_10k",
  caret: {
    style: "bar",
    height: 1.5,
    color: "#800080",
  },
  font: {
    size: 2,
    family: "Times New Roman",
  },
  highlight: "letters",
  inverted: false,
  capslockWarning: true,
  fastRestart: {
    enabled: false,
    key: "ESCAPE",
  },
};

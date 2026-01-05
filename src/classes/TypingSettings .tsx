export type TypingSettings = {
  monkeyType: boolean;
  capitals: boolean;
  punctuation: boolean;
  numerical: boolean;
  mode: "time" | "words" | "file";
  time: number;
  words: number;
  file: string;
  cursor: {
    style: "block" | "underline" | "bar";
    blink: boolean;
  };
  font: {
    size: number;
    family: string;
  };
  highlight: "letters" | "words" | "none";
  colors: {
    background: string;
    text: string;
    correct: string;
    incorrect: string;
    highlight: string;
    cursor: string;
  };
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
  cursor: {
    style: "bar",
    blink: true,
  },
  font: {
    size: 14,
    family: "Times New Roman",
  },
  highlight: "letters",
  colors: {
    background: "#F0EFEB",
    text: "#333533",
    correct: "#4BB543",
    incorrect: "#FF4C4C",
    highlight: "#D3D3D3",
    cursor: "#333533",
  },
  capslockWarning: true,
  fastRestart: {
    enabled: false,
    key: "ESCAPE",
  },
};

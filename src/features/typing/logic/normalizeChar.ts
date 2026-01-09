import { TypingSettings } from "../../../domain/TypingSettings";

const DIACRITIC_MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ż: "z",
  ź: "z",
  Ą: "A",
  Ć: "C",
  Ę: "E",
  Ł: "L",
  Ń: "N",
  Ó: "O",
  Ś: "S",
  Ż: "Z",
  Ź: "Z",
};

export const normalizeChar = (char: string, settings: TypingSettings): string => {
  const InterpunctionRegex = /[.,/#!$%^&*;:{}=\-_`~()]/g;
  let normalized = char;
  if (settings.capitals == false) normalized = normalized.toLowerCase();
  if (settings.punctuation == false) normalized = normalized.replace(InterpunctionRegex, "");
  if (settings.monkeyType == true) normalized = DIACRITIC_MAP[normalized] ?? normalized;
  return normalized ? normalized : char;
};

import { TypingSpeedUnit } from "../../../domain/TypingSpeedUnit";

type SpeedInput = {
  chars: number;
  elapsedMs: number;
};

export const calculateTypingSpeed = (
  unit: TypingSpeedUnit,
  { chars, elapsedMs }: SpeedInput
): number => {
  if (elapsedMs <= 0) return 0;

  const seconds = elapsedMs / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const words = chars / 5;

  switch (unit) {
    case "cps":
      return chars / seconds;
    case "cpm":
      return chars / minutes;
    case "wps":
      return words / seconds;
    case "wpm":
      return words / minutes;
    case "wph":
      return words / hours;
    default:
      return 0;
  }
};

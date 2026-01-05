import { TypingSpeedUnit, TypingSpeedUnits } from "../classes/TypingSpeedUnit";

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
  const words = chars / 5; // WPM Standard
  const map = {
    [TypingSpeedUnits.CPS]: chars / seconds,
    [TypingSpeedUnits.CPM]: chars / minutes,
    [TypingSpeedUnits.WPS]: words / seconds,
    [TypingSpeedUnits.WPM]: words / minutes,
    [TypingSpeedUnits.WPH]: words / hours,
  } as Record<TypingSpeedUnit, number>;

  return map[unit] ?? 0;
};

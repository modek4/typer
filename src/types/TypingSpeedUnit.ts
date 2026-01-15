import { TypeState } from "../classes/Typing"

export const TYPING_SPEED_UNITS = ["wpm", "cpm", "wps", "cps", "wph"];
export type TypingSpeedUnit = typeof TYPING_SPEED_UNITS[number];

export type TimerProps = {
  state: TypeState;
  initialUnit?: TypingSpeedUnit;
  maxTimeSec: number;
};

export type TypingSpeedInput = {
  chars: number;
  elapsedMs: number;
};

export const TypingSpeedLabels: Record<TypingSpeedUnit, string> = {
  wpm: "WPM",
  cpm: "CPM",
  wps: "WPS",
  cps: "CPS",
  wph: "WPH",
};

export const TypingSpeedAbbreviations: Record<TypingSpeedUnit, string> = {
  wpm: "Words per Minute",
  cpm: "Characters per Minute",
  wps: "Words per Second",
  cps: "Characters per Second",
  wph: "Words per Hour",
};

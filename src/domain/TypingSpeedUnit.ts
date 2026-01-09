import { TypeState } from "./Typing"

export const TYPING_SPEED_UNITS = ["wpm", "cpm", "wps", "cps", "wph"] as const;
export type TypingSpeedUnit = typeof TYPING_SPEED_UNITS[number];

export type SpeedProps = {
  state: TypeState;
  initialUnit?: TypingSpeedUnit;
};

export const TypingSpeedLabels: Record<TypingSpeedUnit, string> = {
  wpm: "WPM",
  cpm: "CPM",
  wps: "WPS",
  cps: "CPS",
  wph: "WPH",
};

export const isTypingSpeedUnit = (value: unknown): value is TypingSpeedUnit =>
  typeof value === "string" && TYPING_SPEED_UNITS.includes(value as TypingSpeedUnit);

export const parseTypingSpeedUnit = (
  value: unknown,
  fallback: TypingSpeedUnit = "wpm"
): TypingSpeedUnit => (isTypingSpeedUnit(value) ? value : fallback);

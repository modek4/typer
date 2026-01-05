export type TypingSpeedUnit = "wpm" | "cpm" | "wps" | "cps" | "wph";

export class TypingSpeedUnits {
  static readonly WPM: TypingSpeedUnit = "wpm";
  static readonly CPM: TypingSpeedUnit = "cpm";
  static readonly WPS: TypingSpeedUnit = "wps";
  static readonly CPS: TypingSpeedUnit = "cps";
  static readonly WPH: TypingSpeedUnit = "wph";

  static readonly ALL: TypingSpeedUnit[] = [TypingSpeedUnits.WPM, TypingSpeedUnits.CPM];

  static readonly LABEL: Record<TypingSpeedUnit, string> = {
    wpm: "WPM",
    cpm: "CPM",
    wps: "WPS",
    cps: "CPS",
    wph: "WPH",
  };

  static is(value: unknown): value is TypingSpeedUnit {
    return (
      value === TypingSpeedUnits.WPM ||
      value === TypingSpeedUnits.CPM ||
      value === TypingSpeedUnits.WPS ||
      value === TypingSpeedUnits.CPS ||
      value === TypingSpeedUnits.WPH
    );
  }

  static parse(value: unknown, fallback: TypingSpeedUnit = TypingSpeedUnits.WPM): TypingSpeedUnit {
    return TypingSpeedUnits.is(value) ? value : fallback;
  }
}

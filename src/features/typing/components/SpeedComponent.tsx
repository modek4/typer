import { useEffect, useState } from "react";
import { TypingSpeedUnit, TypingSpeedLabels } from "../../../domain/TypingSpeedUnit";
import { calculateTypingSpeed } from "../logic/typingSpeed";
import { SpeedProps } from "../../../domain/TypingSpeedUnit";

const UNITS: TypingSpeedUnit[] = ["wpm", "cpm", "wps", "cps", "wph"];

const SpeedComponent = ({ state, initialUnit = "wpm" }: SpeedProps) => {
  const { startedAt, charsTyped, errors } = state;

  const [now, setNow] = useState(0);
  const [unit, setUnit] = useState<TypingSpeedUnit>(initialUnit);

  const accuracy = charsTyped > 0 ? ((charsTyped - errors) / charsTyped) * 100 : 100;
  const accuracyRounded = Math.round(accuracy * 100) / 100;

  useEffect(() => {
    if (!startedAt) return;

    setNow(performance.now());
    const id = setInterval(() => setNow(performance.now()), 500);

    return () => clearInterval(id);
  }, [startedAt]);

  const elapsedMs = startedAt ? Math.max(0, now - startedAt) : 0;

  const value = Math.round(
    calculateTypingSpeed(unit, {
      chars: charsTyped,
      elapsedMs,
    })
  );

  const changeUnit = () => {
    const index = UNITS.indexOf(unit);
    setUnit(UNITS[(index + 1) % UNITS.length]);
  };

  return (
    <div className="mt-4 text-sm text-(--pending-color) flex gap-4 w-full justify-between max-w-7/12">
      <div>Accuracy: {accuracyRounded}%</div>
      <div>{Math.floor(elapsedMs / 1000)}s</div>
      <div className="cursor-pointer select-none" onClick={changeUnit} title="Click to change unit">
        {TypingSpeedLabels[unit]}: {value}
      </div>
    </div>
  );
};

export default SpeedComponent;

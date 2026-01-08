import { useEffect, useState } from "react";
import { TypeState } from "../classes/Typing";
import { TypingSpeedUnits, TypingSpeedUnit } from "../classes/TypingSpeedUnit";
import { calculateTypingSpeed } from "../utilities/typingSpeed";

type SpeedComponentProps = {
  state: TypeState;
  unit?: TypingSpeedUnit;
};

const SpeedComponent = ({ state, unit = TypingSpeedUnits.WPM }: SpeedComponentProps) => {
  const [now, setNow] = useState(0);
  const [currentUnit, setCurrentUnit] = useState<TypingSpeedUnit>(unit ?? TypingSpeedUnits.WPM);
  const { startedAt, charsTyped, errors } = state;
  const accuracy = charsTyped > 0 ? ((charsTyped - errors) / charsTyped) * 100 : 100;
  const accuracyRounded = Math.round(accuracy * 100) / 100;

  useEffect(() => {
    if (unit) setCurrentUnit(unit);
  }, [unit]);

  useEffect(() => {
    if (!startedAt) return;
    setNow(performance.now());
    const id = setInterval(() => {
      setNow(performance.now());
    }, 500);

    return () => clearInterval(id);
  }, [startedAt]);

  const elapsedMs = startedAt && now ? Math.max(0, now - startedAt) : 0;

  const value = Math.round(
    calculateTypingSpeed(currentUnit, {
      chars: charsTyped,
      elapsedMs,
    })
  );

  const changeUnit = () => {
    const all = TypingSpeedUnits.ALL;
    const index = all.indexOf(currentUnit);
    const next = all[(index + 1) % all.length];
    setCurrentUnit(next);
  };

  return (
    <div className="mt-4 text-sm text-(--pending-color) flex gap-4 w-full justify-between max-w-7/12">
      <div>Accuracy: {accuracyRounded}%</div>
      <div>{Math.floor(elapsedMs / 1000)}s</div>
      <div className="cursor-pointer select-none" onClick={changeUnit} title="Click to change unit">
        {TypingSpeedUnits.LABEL[currentUnit]}: {value}
      </div>
    </div>
  );
};

export default SpeedComponent;

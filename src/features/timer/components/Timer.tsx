import { TypingSpeedLabels } from "../../../types/TypingSpeedUnit";
import { TimerComponentProps } from "../../../types/Timer";
import { calculateAccuracy } from "../logic/calculateAccuracy";
import { calculateTypingSpeed } from "../logic/calculateTypingSpeed";

const TimerComponent = ({ state, maxTimeSec, unit, onChangeUnit }: TimerComponentProps) => {
  const { elapsedMs, charsTyped, correctChars, errors } = state;
  const accuracy = calculateAccuracy(charsTyped, errors);
  const value = Math.round(calculateTypingSpeed(unit, { chars: correctChars, elapsedMs }));
  const remainingSeconds = Math.max(0, Math.floor(maxTimeSec - elapsedMs / 1000));
  return (
    <div className="mt-4 text-sm text-(--pending-color) flex gap-4 w-full justify-between max-w-7/12">
      <div>Accuracy: {accuracy.toFixed(2)}%</div>
      <div>{remainingSeconds >= 0 ? remainingSeconds : 0}s</div>
      <div
        className="cursor-pointer select-none"
        onClick={onChangeUnit}
        title="Click to change unit">
        {TypingSpeedLabels[unit]}: {value}
      </div>
    </div>
  );
};

export default TimerComponent;

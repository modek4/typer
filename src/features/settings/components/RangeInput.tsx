import { useRangeInput } from "../hooks/useRangeInput";
import { timeOptions } from "../../../types/TypingSettings";
import { RangeComponentProps } from "../../../types/RangeInput";

const RangeComponent = ({ settings, onChange }: RangeComponentProps) => {
  const { index, setIndex, percentage } = useRangeInput({ settings, onChange });

  return (
    <div className="w-full flex flex-col gap-4 font-semibold select-none">
      <div className="relative w-full flex items-center">
        <div className="absolute w-full h-0.75 bg-(--border-color) rounded-full" />

        <div
          className="absolute h-0.75 bg-(--text-color) rounded-full transition-all duration-200"
          style={{ width: `${percentage}%` }}
        />

        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-(--text-color) transition-all duration-200 shadow-[0_0_0_4px_rgba(0,0,0,0.1)] hover:scale-110 active:scale-95 cursor-pointer"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />

        <input
          type="range"
          min={0}
          max={timeOptions.length - 1}
          step={1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      <ul className="flex justify-between w-full px-2 text-sm text-(--pending-color)">
        {timeOptions.map((time, i) => {
          const isActive = i === index;
          return (
            <li
              key={time}
              onClick={() => setIndex(i)}
              className={`
                relative cursor-pointer transition-all
                ${isActive ? "text-(--text-color) scale-110" : "opacity-60 hover:opacity-100"}
              `}>
              {time}s
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default RangeComponent;

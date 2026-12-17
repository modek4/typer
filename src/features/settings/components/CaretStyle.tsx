import { CaretStyle, caretStyles } from "../../../types/TypingSettings";

type CaretStyleComponentProps = {
  value: CaretStyle;
  onChange: (style: CaretStyle) => void;
};

const CaretStyleComponent = ({ value, onChange }: CaretStyleComponentProps) => {
  return (
    <div
      role="group"
      aria-label="Caret style"
      className="flex items-center justify-between gap-3 w-full rounded-lg bg-(--surface-background) px-4! py-3! shadow">
      <span className="text-(--text-color) font-semibold text-sm">Caret</span>
      <div className="flex gap-2">
        {caretStyles.map((style) => (
          <button
            key={style}
            type="button"
            aria-pressed={style === value}
            onClick={() => onChange(style)}
            className={`rounded px-3! py-1! text-sm capitalize cursor-pointer transition-colors ${
              style === value
                ? "bg-(--text-color) text-(--bg-color)"
                : "text-(--pending-color) hover:bg-(--surface-hover)"
            }`}>
            {style}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CaretStyleComponent;

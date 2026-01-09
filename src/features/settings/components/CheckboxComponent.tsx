import { useId } from "react";

const CheckboxComponent: React.FC<{
  label: string;
  text?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, checked, text, disabled, onChange }) => {
  const id = useId();
  const cursorClass = disabled ? "cursor-not-allowed! opacity-50" : "cursor-pointer";

  return (
    <label
      className={`flex items-center gap-3 cursor-pointer rounded-lg bg-(--surface-background) px-4! py-3! shadow transition-colors hover:bg-(--surface-hover) min-w-full ${cursorClass}`}
      {...(disabled ? { title: "Requires additional option to be active" } : {})}
      htmlFor={id}>
      <label
        htmlFor={id}
        className={`relative block w-7.5 h-7.5 rounded-full overflow-hidden cursor-pointer ring-2 ring-(--border-color) transition-all duration-200 ${cursorClass}`}>
        <input
          id={id}
          type="checkbox"
          className="absolute opacity-0 peer"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div className="absolute w-15 h-15 bg-(--text-color) -top-15 -left-15 rotate-45 transition-all duration-300 ease-in-out peer-checked:-top-2.5 peer-checked:-left-2.5" />
      </label>
      <label className={`flex flex-col leading-tight ${cursorClass}`} htmlFor={id}>
        <span className="text-(--text-color) font-semibold text-sm">{label}</span>
        {text && <span className="text-[0.625rem] text-(--pending-color)">{text}</span>}
      </label>
    </label>
  );
};

export default CheckboxComponent;

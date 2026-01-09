import { useId } from "react";

const CheckboxComponent: React.FC<{
  label: string;
  text?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, checked, text, onChange }) => {
  const id = useId();

  return (
    <label
      className="flex items-center gap-3 cursor-pointer rounded-lg bg-(--surface-background) px-4! py-3! shadow transition-colors hover:bg-(--surface-hover)"
      htmlFor={id}>
      <label
        htmlFor={id}
        className="relative block w-7.5 h-7.5 rounded-full overflow-hidden cursor-pointer ring-2 ring-(--border-color) transition-all duration-200">
        <input
          id={id}
          type="checkbox"
          className="absolute opacity-0 peer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div className="absolute w-15 h-15 bg-(--text-color) -top-15 -left-15 rotate-45 transition-all duration-300 ease-in-out peer-checked:-top-2.5 peer-checked:-left-2.5" />
      </label>
      <label className="flex flex-col leading-tight cursor-pointer" htmlFor={id}>
        <span className="text-(--text-color) font-semibold text-sm">{label}</span>
        {text && <span className="text-[0.625rem] text-(--pending-color)">{text}</span>}
      </label>
    </label>
  );
};

export default CheckboxComponent;

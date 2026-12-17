import CheckboxComponent from "./Checkbox";
import RangeComponent from "./RangeInput";
import CaretStyleComponent from "./CaretStyle";
import { defaultTypingSettings } from "../../../types/TypingSettings";
import { createToggleSetting } from "../logic/createToggleSetting";
import { changeTime } from "../logic/changeTime";
import { DockSettingsComponentProps } from "../../../types/Dock";

const SettingsComponent = ({
  settings = defaultTypingSettings,
  onChange,
}: DockSettingsComponentProps) => {
  if (!settings) return null;
  const toggle = createToggleSetting(settings, onChange);
  return (
    <div className="flex flex-wrap items-center justify-start gap-4 p-5! min-w-100">
      <RangeComponent
        settings={settings.time}
        onChange={(newIndex) => changeTime(newIndex, onChange)}
      />
      <hr className="w-full border-(--border-color)" />
      <CheckboxComponent
        label="Monkeytype"
        text="Enable or disable Monkeytype mode"
        checked={settings.monkeyType.enabled}
        onChange={() => toggle("monkeyType")}
      />
      <CheckboxComponent
        label="Capitals"
        text="Include capital letters in the typing test"
        checked={settings.capitals.enabled}
        disabled={settings.punctuation.enabled === false}
        onChange={() => toggle("capitals")}
      />
      <CheckboxComponent
        label="Punctuation"
        text="Include punctuation marks in the typing test"
        checked={settings.punctuation.enabled}
        onChange={() => toggle("punctuation")}
      />
      <CheckboxComponent
        label="Numerical"
        text="Include numbers in the typing test"
        checked={settings.numerical.enabled}
        onChange={() => toggle("numerical")}
      />
      <CheckboxComponent
        label="Caps Lock warning"
        text="Show a warning when Caps Lock is on"
        checked={settings.capslockWarning}
        onChange={(capslockWarning) => onChange({ capslockWarning })}
      />
      <CaretStyleComponent
        value={settings.caret.style}
        onChange={(style) => onChange({ caret: { ...settings.caret, style } })}
      />
    </div>
  );
};

export default SettingsComponent;

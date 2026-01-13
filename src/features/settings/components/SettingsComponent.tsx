import { TypingSettings, defaultTypingSettings } from "../../../domain/TypingSettings";
import CheckboxComponent from "../components/CheckboxComponent";
import RangeComponent from "./RangeComponent";
import { toggle } from "../logic/toggleCheckbox";
import { changeTime } from "../logic/changeTime";

type SettingsComponentProps = {
  settings: TypingSettings;
  onChange: (changes: Partial<TypingSettings>) => void;
};

const SettingsComponent = ({
  settings = defaultTypingSettings,
  onChange,
}: SettingsComponentProps) => {
  if (!settings) return null;

  return (
    <div className="flex flex-wrap items-center justify-start gap-4 p-5! min-w-100">
      <RangeComponent
        settings={settings.time}
        onChange={(newIndex) => changeTime(newIndex, settings, onChange)}
      />
      <hr className="w-full border-(--border-color)" />
      <CheckboxComponent
        label="Monkeytype"
        text="Enable or disable Monkeytype mode"
        checked={settings.monkeyType.enabled}
        onChange={() => toggle("monkeyType", settings, onChange)}
      />
      <CheckboxComponent
        label="Capitals"
        text="Include capital letters in the typing test"
        checked={settings.capitals.enabled}
        disabled={settings.punctuation.enabled === false}
        onChange={() => toggle("capitals", settings, onChange)}
      />
      <CheckboxComponent
        label="Punctuation"
        text="Include punctuation marks in the typing test"
        checked={settings.punctuation.enabled}
        onChange={() => toggle("punctuation", settings, onChange)}
      />
      <CheckboxComponent
        label="Numerical"
        text="Include numbers in the typing test"
        checked={settings.numerical.enabled}
        onChange={() => toggle("numerical", settings, onChange)}
      />
    </div>
  );
};

export default SettingsComponent;

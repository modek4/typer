import { TypingSettings, defaultTypingSettings } from "../../../domain/TypingSettings";
import CheckboxComponent from "../components/CheckboxComponent";

type SettingsComponentProps = {
  settings: TypingSettings;
  onChange: (next: Partial<SettingsComponentProps["settings"]>) => void;
};

const SettingsComponent = ({
  settings = defaultTypingSettings,
  onChange,
}: SettingsComponentProps) => {
  if (!settings) return null;
  const toggle = (key: keyof SettingsComponentProps["settings"]) => {
    onChange({ [key]: !settings[key] });
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 w-full p-5!">
      <CheckboxComponent
        label="Monkeytype"
        text="Enable or disable Monkeytype mode"
        checked={settings.monkeyType}
        onChange={() => toggle("monkeyType")}
      />
      <CheckboxComponent
        label="Capitals"
        text="Include capital letters in the typing test"
        checked={settings.capitals}
        onChange={() => toggle("capitals")}
      />
      <CheckboxComponent
        label="Punctuation"
        text="Include punctuation marks in the typing test"
        checked={settings.punctuation}
        onChange={() => toggle("punctuation")}
      />
      <CheckboxComponent
        label="Numerical"
        text="Include numbers in the typing test"
        checked={settings.numerical}
        onChange={() => toggle("numerical")}
      />
    </div>
  );
};

export default SettingsComponent;

import { TypingSettings, defaultTypingSettings } from "../../classes/TypingSettings";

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
    <ul className="flex flex-row gap-2 items-center my-4">
      <li>
        <button
          onClick={() => toggle("monkeyType")}
          className={`px-3 py-1 rounded text-sm border
            ${
              settings.monkeyType
                ? "bg-purple-600 border-purple-600"
                : "border-gray-600 text-gray-400"
            }`}>
          Monkeytype
        </button>
      </li>

      <li>
        <button
          onClick={() => toggle("capitals")}
          className={`px-3 py-1 rounded text-sm border
            ${
              settings.capitals
                ? "bg-purple-600 border-purple-600"
                : "border-gray-600 text-gray-400"
            }`}>
          Capitals
        </button>
      </li>

      <li>
        <button
          onClick={() => toggle("punctuation")}
          className={`px-3 py-1 rounded text-sm border
            ${
              settings.punctuation
                ? "bg-purple-600 border-purple-600"
                : "border-gray-600 text-gray-400"
            }`}>
          Punctuation
        </button>
      </li>
    </ul>
  );
};

export default SettingsComponent;

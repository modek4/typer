import { TypingSettings } from "./TypingSettings";

export type EnabledSettingKey = {
    [K in keyof TypingSettings]: TypingSettings[K] extends { enabled: boolean } ? K : never;
}[keyof TypingSettings];

export type CheckboxComponentProps = {
  label: string;
  text?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
};
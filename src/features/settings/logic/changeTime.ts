import { TypingSettings, timeOptions } from "../../../domain/TypingSettings";

export const changeTime = (
    newIndex: number,
    settings: TypingSettings,
    onChange: (changes: Partial<TypingSettings>) => void
) => {
    const newTime = timeOptions[newIndex];

    onChange({
        ...settings,
        time: newTime,
    } as Partial<TypingSettings>);
};
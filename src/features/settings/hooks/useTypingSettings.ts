import { useCallback, useEffect, useRef, useState } from "react";
import { applyTheme } from "../logic/applyTheme";
import { saveSettings } from "../storage/save";
import { TypingSettings } from "../schema";
import { defaultTypingSettings } from "../../../types/TypingSettings";
import { loadSettings } from "../storage/load";
import { changeUnitLogic } from "../logic/changeUnit";
import { toggleInvertLogic } from "../logic/toggleInvert";
import { updateSettingsLogic } from "../logic/updateSettings";

export const useTypingSettings = () => {
    const [settings, setSettings] = useState<TypingSettings>(() => {
        const stored = sessionStorage.getItem("typingSettings");
        return stored ? loadSettings(stored) : defaultTypingSettings;
    });
    const settingsRef = useRef(settings);

    useEffect(() => {
        settingsRef.current = settings;
        saveSettings(settings);
    }, [settings]);

    useEffect(() => {
        applyTheme(settings.inverted);
    }, [settings.inverted]);

    const updateSettings = useCallback((patch: Partial<TypingSettings>) => {
        setSettings(prev => updateSettingsLogic(prev, patch));
    }, []);

    const toggleInvert = () => {
        setSettings(prev => toggleInvertLogic(prev));
    };

    const changeUnit = () => {
        setSettings(prev => changeUnitLogic(prev));
    };

    return {
        settings,
        settingsRef,
        updateSettings,
        toggleInvert,
        changeUnit,
    };
}
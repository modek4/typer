import { useEffect, useRef, useState } from "react";
import TextsComponent from "../features/typing/components/TextsComponent";
import TextareaComponent from "../features/typing/components/TextareaComponent";
import Dock from "../features/dock/DockComponent";
import FooterComponent from "../features/footer/FooterComponent";
import SettingsComponent from "../features/settings/components/SettingsComponent";
import { loadSettings } from "../features/settings/storage/load";
import { saveSettings } from "../features/settings/storage/save";
import { defaultTypingSettings, TypingSettings } from "../domain/TypingSettings";
import { VscColorMode, VscRefresh, VscSettingsGear } from "react-icons/vsc";
import { applyTheme } from "../logic/theme/applyTheme";
import { useRestartListener } from "../hooks/useKeyListeners";

const App = () => {
  const [settings, setSettings] = useState<TypingSettings>(() => {
    const stored = sessionStorage.getItem("typingSettings");
    return stored ? loadSettings(stored) : defaultTypingSettings;
  });
  const settingsRef = useRef(settings);
  const getSettings = () => settingsRef.current;
  const restartRef = useRestartListener(getSettings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    applyTheme(settings.inverted);
  }, [settings.inverted]);

  const updateSettings = (next: Partial<typeof settings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...next };
      return updated;
    });
  };

  const items = [
    {
      icon: <VscRefresh size={18} />,
      label: `Restart ${settings.fastRestart.enabled ? `(${settings.fastRestart.key})` : ""}`,
      onClick: () => restartRef.current?.(),
    },
    {
      icon: <VscColorMode size={18} />,
      label: "Invert",
      onClick: () => setSettings((prev: TypingSettings) => ({ ...prev, inverted: !prev.inverted })),
    },
    {
      icon: <VscSettingsGear size={18} />,
      label: "Settings",
      onClick: () => {},
      popover: <SettingsComponent settings={settings} onChange={updateSettings} />,
    },
  ];

  return (
    <div className="w-full justify-center flex flex-col items-center min-h-dvh">
      <Dock items={items} panelHeight={68} baseItemSize={50} magnification={70} />
      <TextareaComponent />
      <TextsComponent settings={settings} restartRef={restartRef} />
      <FooterComponent />
    </div>
  );
};

export default App;

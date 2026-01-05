import { useEffect, useRef, useState } from "react";
import TextsComponent from "./Texts";
import TextareaComponent from "./Textarea";
import Dock from "./Dock/Dock";
import FooterComponent from "./Footer";
import SettingsComponent from "./Settings/Settings";
import { loadSettings } from "./Settings/loadSettings";
import { saveSettings } from "./Settings/saveSettings";
import { defaultTypingSettings, TypingSettings } from "../classes/TypingSettings";
import { VscColorMode, VscRefresh, VscSettingsGear } from "react-icons/vsc";
import { applyTheme } from "../utilities/applyTheme";
import { useRestartListener } from "../utilities/listeners";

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
    { icon: <VscSettingsGear size={18} />, label: "Settings", onClick: () => alert("Settings!") },
  ];

  const updateSettings = (next: Partial<typeof settings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...next };
      return updated;
    });
  };

  return (
    <div className="w-full justify-center flex flex-col items-center min-h-dvh">
      <Dock items={items} panelHeight={68} baseItemSize={50} magnification={70} />
      <SettingsComponent settings={settings} onChange={updateSettings} />
      <TextareaComponent />
      <TextsComponent settings={settings} restartRef={restartRef} />
      <FooterComponent />
    </div>
  );
};

export default App;

import TextsComponent from "./Texts";
import TextareaComponent from "./Textarea";
import FooterComponent from "./Footer";
import SettingsComponent from "./Settings";
import { useEffect, useState } from "react";
import { defaultTypingSettings } from "../classes/TypingSettings";
import { VscColorMode, VscRefresh, VscSettingsGear } from "react-icons/vsc";
import Dock from "./Dock/Dock";
import { applyTheme } from "../utilities/applyTheme";
import { useRestartListener } from "../utilities/listeners";

const App = () => {
  const [settings, setSettings] = useState(defaultTypingSettings);
  const restartRef = useRestartListener();
  useEffect(() => {
    applyTheme(settings.inverted);
  }, [settings.inverted]);

  const items = [
    {
      icon: <VscRefresh size={18} />,
      label: "Restart (Esc)",
      onClick: () => restartRef.current?.(),
    },
    {
      icon: <VscColorMode size={18} />,
      label: "Invert",
      onClick: () =>
        setSettings((prev) => ({
          ...prev,
          inverted: !prev.inverted,
        })),
    },
    { icon: <VscSettingsGear size={18} />, label: "Settings", onClick: () => alert("Settings!") },
  ];

  const updateSettings = (next: Partial<typeof settings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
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

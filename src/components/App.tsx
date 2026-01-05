import TextsComponent from "./Texts";
import TextareaComponent from "./Textarea";
import FooterComponent from "./Footer";
import SettingsComponent from "./Settings";
import { useState } from "react";
import { defaultTypingSettings } from "../classes/TypingSettings ";
import { VscCaseSensitive, VscColorMode, VscRefresh, VscSettingsGear } from "react-icons/vsc";
import Dock from "./Dock";

const items = [
  { icon: <VscRefresh size={18} />, label: "Restart", onClick: () => alert("Restart!") },
  { icon: <VscCaseSensitive size={18} />, label: "Fonts", onClick: () => alert("Home!") },
  { icon: <VscColorMode size={18} />, label: "Invert", onClick: () => alert("Archive!") },
  { icon: <VscSettingsGear size={18} />, label: "Settings", onClick: () => alert("Settings!") },
];

const App = () => {
  const [settings, setSettings] = useState(defaultTypingSettings);

  const updateSettings = (next: Partial<typeof settings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  };
  return (
    <div className="w-full justify-center flex flex-col items-center min-h-dvh bg-[#F0EFEB] text-[#333533]">
      <Dock items={items} panelHeight={68} baseItemSize={50} magnification={70} />
      <SettingsComponent settings={settings} onChange={updateSettings} />
      <TextareaComponent />
      <TextsComponent settings={settings} />
      <FooterComponent />
    </div>
  );
};

export default App;

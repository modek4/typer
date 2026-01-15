import { VscRefresh, VscColorMode, VscSettingsGear } from "react-icons/vsc";
import SettingsComponent from "../../settings/components/Settings";
import { useDockItemsProps } from "../../../types/Dock";

export const useDockItems = ({
  settings,
  restart,
  toggleInvert,
  updateSettings,
}: useDockItemsProps) => {
  return [
    {
      icon: <VscRefresh size={18} />,
      label: `Restart ${settings.fastRestart.enabled ? `(${settings.fastRestart.key})` : ""}`,
      onClick: restart,
    },
    {
      icon: <VscColorMode size={18} />,
      label: "Invert",
      onClick: toggleInvert,
    },
    {
      icon: <VscSettingsGear size={18} />,
      label: "Settings",
      onClick: () => {},
      popover: <SettingsComponent settings={settings} onChange={updateSettings} />,
    },
  ];
};

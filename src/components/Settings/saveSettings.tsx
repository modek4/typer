import { SETTINGS_VERSION } from "./settingsStorage";
import { TypingSettings } from "../../schemas/settingsSchema";

export function saveSettings(settings: TypingSettings) {
  sessionStorage.setItem(
    "typingSettings",
    JSON.stringify({
      version: SETTINGS_VERSION,
      data: settings,
    })
  );
}

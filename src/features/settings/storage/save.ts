import { SETTINGS_VERSION } from "./storage";
import { TypingSettings } from "../schema";

export function saveSettings(settings: TypingSettings) {
  sessionStorage.setItem(
    "typingSettings",
    JSON.stringify({
      version: SETTINGS_VERSION,
      data: settings,
    })
  );
}

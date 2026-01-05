import { typingSettingsSchema } from "../../schemas/settingsSchema";
import { z } from "zod";

export const SETTINGS_VERSION = 4;

export const storedSettingsSchema = z.object({
  version: z.literal(SETTINGS_VERSION),
  data: typingSettingsSchema,
});

export type StoredSettings = z.infer<typeof storedSettingsSchema>;

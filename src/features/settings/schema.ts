import { z } from "zod";

export const typingSettingsSchema = z.object({
  monkeyType: z.boolean(),
  capitals: z.boolean(),
  punctuation: z.boolean(),
  numerical: z.boolean(),

  mode: z.enum(["time", "words", "file"]),
  time: z.number().int().positive(),
  words: z.number().int().positive(),
  file: z.object({
    name: z.string(),
    language: z.string(),
  }),

  caret: z.object({
    style: z.enum(["block", "underline", "bar"]),
    height: z.number().positive(),
    color: z.string(),
  }),

  font: z.object({
    size: z.number().positive(),
    family: z.string(),
  }),

  highlight: z.enum(["letters", "words", "none"]),
  inverted: z.boolean(),
  capslockWarning: z.boolean(),

  fastRestart: z.object({
    enabled: z.boolean(),
    key: z.string(),
  }),
});
export type TypingSettings = z.infer<typeof typingSettingsSchema>;

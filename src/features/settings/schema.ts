import { z } from "zod";
import { TYPING_SPEED_UNITS } from "../../domain/TypingSpeedUnit";

export const typingSettingsSchema = z.object({
  monkeyType: z.object({
    enabled: z.boolean(),
  }),
  capitals: z.object({
    enabled: z.boolean(),
  }),
  punctuation: z.object({
    enabled: z.boolean(),
    commaInsertionRate: z.number().min(0).max(1),
    sentenceEndingRate: z.number().min(0).max(1),
  }),
  numerical: z.object({
    enabled: z.boolean(),
    numberInsertionRate: z.number().min(0).max(1),
    lengthRange: z.tuple([z.number().int().positive(), z.number().int().positive()]),
  }),

  mode: z.enum(["time", "words", "file"]),
  time: z.number().int().positive(),
  words: z.number().int().positive(),
  unit: z.enum(TYPING_SPEED_UNITS),
  file: z.object({
    name: z.string(),
    language: z.string(),
  }),

  caret: z.object({
    style: z.enum(["block", "underline", "bar"]),
    color: z.string(),
    size: z.object({
      height: z.number().positive(),
      width: z.number().positive(),
      offsetX: z.number(),
      offsetY: z.number(),
    }),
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

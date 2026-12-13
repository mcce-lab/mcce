export const MARGIN_SKETCHES = [
  "satellite",
  "resistor",
  "byte",
  "star",
  "period",
  "receiver",
  "xor",
  "pulse",
  "rsa-key-pair",
  "neural-net",
] as const;

export type MarginSketchName = (typeof MARGIN_SKETCHES)[number];

export const MARGIN_PAIR_KEY = "mcce:margin-pair";

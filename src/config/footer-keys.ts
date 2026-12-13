export const FOOTER_KEYS = [
  { letter: "M", color: "chart-1", frequency: 261.63, note: "middle C" },
  { letter: "C", color: "chart-2", frequency: 329.63, note: "E" },
  { letter: "C", color: "chart-3", frequency: 392, note: "G" },
  { letter: "E", color: "chart-4", frequency: 523.25, note: "high C" },
] as const;

export const FOOTER_KEYBOARD_LABEL = "Play the MCCE letters from left to right";
export const FOOTER_SUCCESS = "MCCE melody complete. Graduation cap earned.";
export const CAP_DURATION_MS = 4800;
export const KEY_TONE = {
  attack: 0.012,
  decay: 0.62,
  gain: 0.085,
  floor: 0.0001,
  harmonyDelay: 0.12,
  harmonyGain: 0.035,
} as const;

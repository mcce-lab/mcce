import { FOOTER_KEYS, KEY_TONE } from "@/config/footer-keys";
import { getAudioContext } from "@/lib/sound-engine";

function playTone(
  context: AudioContext,
  frequency: number,
  start: number,
  volume: number
) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(volume, start + KEY_TONE.attack);
  envelope.gain.exponentialRampToValueAtTime(
    KEY_TONE.floor,
    start + KEY_TONE.decay
  );
  oscillator.connect(envelope).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + KEY_TONE.decay);
}

export async function playFooterNote(index: number, isComplete: boolean) {
  if (typeof AudioContext === "undefined") {
    return;
  }
  const context = getAudioContext();
  if (context.state === "suspended") {
    await context.resume();
  }
  const start = context.currentTime;
  playTone(context, FOOTER_KEYS[index].frequency, start, KEY_TONE.gain);
  if (isComplete) {
    for (const { frequency } of FOOTER_KEYS) {
      playTone(
        context,
        frequency,
        start + KEY_TONE.harmonyDelay,
        KEY_TONE.harmonyGain
      );
    }
  }
}

import "@/styles/footer-keys.css";
import {
  FOOTER_KEYBOARD_LABEL,
  FOOTER_KEYS,
  FOOTER_SUCCESS,
} from "@/config/footer-keys";
import { useFooterKeys } from "@/hooks/use-footer-keys";
import { FooterKey } from "./footer-key";
import { FooterWave } from "./footer-wave";

export function FooterWordmark() {
  const { progress, press, isComplete, handlePlay, waveColor } =
    useFooterKeys();

  const wave = <FooterWave color={waveColor} key={press.count} />;
  return (
    <div
      className="bg-secondary text-secondary-foreground relative flex items-center justify-center overflow-clip border-y-2 px-4 py-12 sm:py-14"
      id="mcce-keys"
    >
      <div className="hidden max-w-52 min-w-0 -scale-x-100 pl-6 sm:block">
        {wave}
      </div>
      <fieldset className="grid w-full max-w-[18.25rem] shrink-0 grid-cols-4 gap-3 sm:max-w-[23rem] sm:gap-4">
        <legend className="sr-only">{FOOTER_KEYBOARD_LABEL}</legend>
        {FOOTER_KEYS.map((item, index) => (
          <FooterKey
            hasCap={isComplete && index === 0}
            index={index}
            isLit={index < progress}
            item={item}
            key={item.color}
            onPlay={handlePlay}
            pressCount={press.index === index ? press.count : 0}
          />
        ))}
      </fieldset>
      <div className="hidden max-w-52 min-w-0 pl-6 sm:block">{wave}</div>
      <span aria-live="polite" className="sr-only">
        {isComplete ? FOOTER_SUCCESS : null}
      </span>
    </div>
  );
}

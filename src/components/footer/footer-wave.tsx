interface FooterWaveProps {
  color?: string;
}

const WAVE =
  "M4 23v10M14 15v26M24 4v48M34 12v32M44 21v14M54 24v8M64 19v18M74 11v34M84 17v22M94 24v8M104 21v14M114 16v24M124 21v14M134 24v8M144 22v12M154 25v6M164 26v4M174 27v2";

export function FooterWave({ color }: FooterWaveProps) {
  return (
    <svg
      aria-hidden="true"
      className="w-full"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="4"
      viewBox="0 0 178 56"
      width="178"
    >
      <path d={WAVE} opacity=".22" />
      {color ? (
        <path className="footer-wave" d={WAVE} stroke={`var(--${color})`} />
      ) : null}
    </svg>
  );
}

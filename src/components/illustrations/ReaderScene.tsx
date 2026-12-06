/** Learner reading an open book next to a plant. Decorative, sits on its container's floor. */
export function ReaderScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden="true" focusable="false">
      {/* plant */}
      <path d="M22 140 H52 L48 170 H26 Z" fill="var(--coral-700)" />
      <ellipse cx="30" cy="120" rx="7" ry="20" transform="rotate(-20 30 120)" fill="var(--teal-700)" />
      <ellipse cx="44" cy="118" rx="7" ry="22" transform="rotate(16 44 118)" fill="var(--teal-500)" />

      {/* learner */}
      <path d="M70 170 V140 Q70 106 112 106 Q154 106 154 140 V170 Z" fill="var(--sun-400)" />
      <rect x="103" y="88" width="18" height="22" rx="6" fill="var(--skin-shade)" />
      <circle cx="112" cy="70" r="26" fill="var(--skin)" />
      <path d="M85 70 Q84 38 112 38 Q140 38 139 66 Q132 52 116 54 Q100 50 92 62 Q88 64 85 70 Z" fill="var(--hair)" />
      <circle cx="104" cy="74" r="2.4" fill="var(--navy)" />
      <circle cx="120" cy="74" r="2.4" fill="var(--navy)" />
      <path d="M106 83 Q112 87 118 83" stroke="var(--navy)" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* open book */}
      <path d="M68 132 L112 140 L156 132 L156 170 L112 176 L68 170 Z" fill="var(--teal-700)" />
      <path d="M74 128 L110 136 V170 L74 164 Z" fill="var(--surface)" />
      <path d="M114 136 L150 128 V164 L114 170 Z" fill="var(--surface)" />
      <path d="M80 140 L104 145 M80 148 L104 153 M120 145 L144 140 M120 153 L144 148" stroke="var(--teal-300)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="78" cy="152" r="7" fill="var(--skin)" />
      <circle cx="146" cy="152" r="7" fill="var(--skin)" />
    </svg>
  );
}

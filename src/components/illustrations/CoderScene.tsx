/** Learner (hijab) behind a laptop with a "</>" sticker, plant and mug on the desk. Decorative, sits on its container's floor. */
export function CoderScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 260" className={className} aria-hidden="true" focusable="false">
      {/* wall: code poster and a book shelf */}
      <rect x="36" y="22" width="78" height="92" rx="10" fill="var(--surface)" opacity="0.9" />
      <rect x="50" y="38" width="30" height="6" rx="3" fill="var(--coral-500)" />
      <rect x="58" y="52" width="40" height="6" rx="3" fill="var(--teal-500)" />
      <rect x="58" y="66" width="28" height="6" rx="3" fill="var(--sky-500)" />
      <rect x="50" y="80" width="22" height="6" rx="3" fill="var(--coral-500)" />
      <rect x="50" y="94" width="44" height="6" rx="3" fill="var(--sun-400)" />
      <rect x="250" y="20" width="14" height="38" rx="3" fill="var(--coral-500)" />
      <rect x="266" y="28" width="12" height="30" rx="3" fill="var(--sun-400)" />
      <rect x="280" y="16" width="14" height="42" rx="3" fill="var(--sky-700)" />
      <rect x="296" y="30" width="12" height="28" rx="3" transform="rotate(12 302 44)" fill="var(--teal-700)" />
      <rect x="240" y="58" width="90" height="7" rx="3.5" fill="var(--navy)" />

      {/* desk */}
      <rect x="24" y="200" width="312" height="12" rx="6" fill="var(--navy)" />
      <rect x="52" y="212" width="10" height="48" rx="4" fill="var(--navy)" />
      <rect x="298" y="212" width="10" height="48" rx="4" fill="var(--navy)" />

      {/* learner */}
      <path d="M150 196 V168 Q150 132 198 132 Q246 132 246 168 V196 Z" fill="var(--coral-500)" />
      <path d="M160 96 Q158 146 186 154 H210 Q238 146 236 96 Z" fill="var(--sky-700)" />
      <circle cx="198" cy="88" r="36" fill="var(--sky-700)" />
      <ellipse cx="198" cy="100" rx="22" ry="25" fill="var(--skin)" />
      <path d="M174 92 Q198 66 222 92 Q198 80 174 92 Z" fill="var(--sky-700)" />
      <circle cx="190" cy="102" r="2.6" fill="var(--navy)" />
      <circle cx="206" cy="102" r="2.6" fill="var(--navy)" />
      <path d="M192 112 Q198 117 204 112" stroke="var(--navy)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="184" cy="110" r="4" fill="var(--coral-400)" opacity="0.55" />
      <circle cx="212" cy="110" r="4" fill="var(--coral-400)" opacity="0.55" />

      {/* laptop, seen from behind */}
      <path d="M140 200 L150 136 Q151 130 157 130 H259 Q265 130 266 136 L276 200 Z" fill="var(--navy-hover)" />
      <text x="208" y="174" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="22" fontWeight="600" fill="var(--coral-400)">
        {"</>"}
      </text>

      {/* plant */}
      <ellipse cx="66" cy="150" rx="10" ry="24" transform="rotate(-24 66 150)" fill="var(--teal-700)" />
      <ellipse cx="88" cy="146" rx="10" ry="26" transform="rotate(18 88 146)" fill="var(--teal-500)" />
      <ellipse cx="77" cy="138" rx="9" ry="26" fill="var(--teal-700)" />
      <path d="M56 168 H98 L92 200 H62 Z" fill="var(--coral-700)" />

      {/* mug */}
      <rect x="292" y="174" width="24" height="26" rx="5" fill="var(--sun-400)" />
      <path d="M316 180 Q328 180 328 188 Q328 196 316 196" stroke="var(--sun-400)" strokeWidth="5" fill="none" />
    </svg>
  );
}

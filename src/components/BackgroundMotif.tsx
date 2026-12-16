/**
 * Subtle zero-gradient FinTech x Tech geometric SVG background motif.
 * Fuses precision instrument ticks/candlesticks, signal wave & nodes,
 * and modular blueprint connectors. Hidden during print/PDF export.
 */
export function BackgroundMotif() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none print:hidden"
    >
      {/* Subtle architectural coordinate grid */}
      <svg
        className="h-full w-full text-zinc-900/[0.045] dark:text-zinc-100/[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="fintech-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="0" cy="0" r="1" fill="currentColor" fillOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fintech-grid)" />
      </svg>

      {/* Upper-right Hero composition: Candlesticks + Wave & Nodes + Crosshair */}
      <svg
        viewBox="0 0 720 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-24 -top-8 w-[640px] max-w-none text-zinc-900/[0.06] sm:-right-12 sm:top-4 sm:w-[760px] dark:text-zinc-100/[0.06]"
      >
        {/* Corner registration marks */}
        <path
          d="M32 48 V32 H48 M672 32 H688 V48 M32 372 V388 H48 M672 388 H688 V372"
          stroke="currentColor"
          strokeWidth="1.25"
        />

        {/* Bottom precision ruler ticks */}
        <g stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 19 }, (_, idx) => {
            const x = 64 + idx * 32;
            const tall = idx % 3 === 0;
            return (
              <line
                key={x}
                x1={x}
                y1={tall ? 356 : 362}
                x2={x}
                y2={370}
                strokeOpacity={tall ? 0.9 : 0.45}
              />
            );
          })}
        </g>

        {/* Abstract candlestick rhythm */}
        <g stroke="currentColor" strokeWidth="1.4">
          <line x1="250" y1="190" x2="250" y2="262" />
          <rect
            x="242"
            y="206"
            width="16"
            height="36"
            rx="2"
            fill="currentColor"
            fillOpacity="0.25"
          />

          <line x1="296" y1="164" x2="296" y2="244" />
          <rect x="288" y="182" width="16" height="42" rx="2" fill="none" />

          <line x1="342" y1="176" x2="342" y2="246" />
          <rect
            x="334"
            y="194"
            width="16"
            height="32"
            rx="2"
            fill="currentColor"
            fillOpacity="0.25"
          />

          <line x1="388" y1="132" x2="388" y2="216" />
          <rect x="380" y="148" width="16" height="46" rx="2" fill="none" />

          <line x1="434" y1="120" x2="434" y2="202" />
          <rect
            x="426"
            y="138"
            width="16"
            height="38"
            rx="2"
            fill="currentColor"
            fillOpacity="0.25"
          />

          <line x1="480" y1="140" x2="480" y2="220" />
          <rect x="472" y="156" width="16" height="40" rx="2" fill="none" />

          {/* Highlighted candlestick */}
          <g className="text-emerald-600/35 dark:text-emerald-400/30" stroke="currentColor">
            <line x1="526" y1="92" x2="526" y2="180" />
            <rect
              x="518"
              y="108"
              width="16"
              height="46"
              rx="2"
              fill="currentColor"
              fillOpacity="0.25"
            >
              <animate attributeName="height" values="46;54;46" dur="5s" repeatCount="indefinite" />
              <animate attributeName="y" values="108;100;108" dur="5s" repeatCount="indefinite" />
            </rect>
          </g>

          <line x1="572" y1="78" x2="572" y2="162" />
          <rect x="564" y="94" width="16" height="42" rx="2" fill="none" />

          <line x1="618" y1="98" x2="618" y2="174" />
          <rect
            x="610"
            y="114"
            width="16"
            height="36"
            rx="2"
            fill="currentColor"
            fillOpacity="0.25"
          />
        </g>

        {/* Crosshair reticle */}
        <g
          className="text-emerald-600/30 dark:text-emerald-400/25"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
        >
          <line x1="526" y1="32" x2="526" y2="340" />
          <line x1="180" y1="128" x2="688" y2="128" />
        </g>
        <circle
          cx="526"
          cy="128"
          r="9"
          className="text-emerald-600/30 motion-reduce:animate-none dark:text-emerald-400/25"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        >
          <animate attributeName="r" values="5;14;5" dur="4s" repeatCount="indefinite" />
          <animate
            attributeName="stroke-opacity"
            values="0.6;0;0.6"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle
          cx="526"
          cy="128"
          r="5"
          className="text-emerald-600/45 dark:text-emerald-400/35"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Market / Signal wave & system nodes */}
        <path
          id="hero-signal-wave"
          d="M72 292 L154 252 L236 268 L322 198 L412 218 L526 128 L648 152"
          className="animate-signal-draw"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Live traveling data pulse along the signal wave */}
        <circle
          r="3.5"
          className="text-emerald-600/55 dark:text-emerald-400/50"
          fill="currentColor"
        >
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#hero-signal-wave" />
          </animateMotion>
        </circle>
        <circle cx="154" cy="252" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="322" cy="198" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M322 203 V290 H392"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx="396" cy="290" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />

        {/* Minimalist code symbols >_ and { } */}
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M88 92 L98 100 L88 108" />
          <line x1="102" y1="108" x2="115" y2="108" />
          <path d="M624 276 C618 276 618 282 618 285 C618 288 615 290 612 290 C615 290 618 292 618 295 C618 298 618 304 624 304" />
          <path d="M646 276 C652 276 652 282 652 285 C652 288 655 290 658 290 C655 290 652 292 652 295 C652 298 652 304 646 304" />
        </g>
      </svg>

      {/* Lower-left Modular Blueprint motif */}
      <svg
        viewBox="0 0 360 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-subtle-float absolute -left-16 bottom-8 hidden w-[360px] text-zinc-900/[0.045] md:block dark:text-zinc-100/[0.045]"
      >
        <g stroke="currentColor" strokeWidth="1.3">
          <rect x="36" y="44" width="76" height="32" rx="4" />
          <rect
            x="36"
            y="92"
            width="76"
            height="32"
            rx="4"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <rect x="36" y="140" width="76" height="32" rx="4" />
          <line x1="48" y1="60" x2="88" y2="60" />
          <line x1="48" y1="108" x2="96" y2="108" />
          <line x1="48" y1="156" x2="78" y2="156" />
          <path d="M112 60 H156 V96 H196" />
          <path d="M112 108 H196" />
          <path d="M112 156 H156 V120 H196" />
          <rect x="196" y="56" width="112" height="108" rx="4" />
          <line x1="196" y1="78" x2="308" y2="78" />
          <rect
            x="216"
            y="116"
            width="12"
            height="32"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="236"
            y="102"
            width="12"
            height="46"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="256"
            y="108"
            width="12"
            height="40"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="276"
            y="90"
            width="12"
            height="58"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.3"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Handcrafted painterly inline SVG props matching the snowy Himalayan cottage illustration palette.
 */

export function MarigoldRosette({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="#c94b16" opacity="0.95" />
      <circle cx="20" cy="20" r="14" fill="#ea6a1f" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x = 20 + Math.cos(angle) * 10;
        const y = 20 + Math.sin(angle) * 10;
        return <circle key={i} cx={x} cy={y} r="5.5" fill={i % 2 === 0 ? '#f89b24' : '#e65b1c'} />;
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = ((i * 45 + 15) * Math.PI) / 180;
        const x = 20 + Math.cos(angle) * 5.2;
        const y = 20 + Math.sin(angle) * 5.2;
        return <circle key={i} cx={x} cy={y} r="4.2" fill="#ffc44d" />;
      })}
      <circle cx="20" cy="20" r="3.6" fill="#ffde80" />
    </svg>
  );
}

export function OrnateGoldenKey({
  className = 'w-14 h-28',
  withRibbon = true,
  glow = true,
}: {
  className?: string;
  withRibbon?: boolean;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 160"
      className={className}
      style={
        glow
          ? {
              filter:
                'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 18px rgba(255, 206, 110, 0.65))',
            }
          : { filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.7))' }
      }
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="antiqueBrass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0be" />
          <stop offset="22%" stopColor="#c99c4e" />
          <stop offset="48%" stopColor="#6f4c1e" />
          <stop offset="72%" stopColor="#e2b96d" />
          <stop offset="100%" stopColor="#583a14" />
        </linearGradient>
        <linearGradient id="brassShaft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4c3110" />
          <stop offset="32%" stopColor="#f0ca7d" />
          <stop offset="56%" stopColor="#b08139" />
          <stop offset="86%" stopColor="#5a3b14" />
          <stop offset="100%" stopColor="#e2bc73" />
        </linearGradient>
        <linearGradient id="silkRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a81d2c" />
          <stop offset="48%" stopColor="#6d0f1a" />
          <stop offset="100%" stopColor="#3c060c" />
        </linearGradient>
      </defs>

      {withRibbon && (
        <g>
          {/* Real folded crimson silk bow tails */}
          <path
            d="M39 20 C27 12, 16 14, 18 24 C20 31, 30 28, 38 22 Z"
            fill="url(#silkRibbon)"
            stroke="#2a0307"
            strokeWidth="0.8"
          />
          <path
            d="M41 20 C53 12, 64 14, 62 24 C60 31, 50 28, 42 22 Z"
            fill="url(#silkRibbon)"
            stroke="#2a0307"
            strokeWidth="0.8"
          />
          <path
            d="M37 22 Q28 34 23 49 L29 45 L33 49 Q35 34 39 24 Z"
            fill="url(#silkRibbon)"
            opacity="0.96"
          />
          <path
            d="M43 22 Q52 34 57 49 L51 45 L47 49 Q45 34 41 24 Z"
            fill="url(#silkRibbon)"
            opacity="0.96"
          />
          <ellipse cx="40" cy="21" rx="4.2" ry="3.8" fill="#8f1826" stroke="#2c0408" strokeWidth="0.7" />
        </g>
      )}

      {/* Engraved vintage skeleton bow */}
      <circle cx="40" cy="44" r="19" fill="none" stroke="url(#antiqueBrass)" strokeWidth="4.6" />
      <circle cx="40" cy="44" r="14.2" fill="none" stroke="#3c260c" strokeWidth="0.9" opacity="0.65" />
      <path
        d="M40 53 C32 46, 29 40, 34 36 C37 33.5, 39.2 35.5, 40 38 C40.8 35.5, 43 33.5, 46 36 C51 40, 48 46, 40 53 Z"
        fill="none"
        stroke="url(#antiqueBrass)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Delicate specular glint dots */}
      <circle cx="29" cy="31" r="1.4" fill="#fff7da" opacity="0.85" />
      <circle cx="40" cy="25" r="2.2" fill="url(#antiqueBrass)" />

      {/* Turned brass collar rings */}
      <rect x="34" y="61" width="12" height="5" rx="2.5" fill="url(#brassShaft)" stroke="#3d270c" strokeWidth="0.6" />
      <rect x="35.5" y="67.5" width="9" height="4" rx="2" fill="url(#brassShaft)" stroke="#3d270c" strokeWidth="0.6" />

      {/* Cylindrical tarnished brass shaft */}
      <rect x="37.4" y="71.5" width="5.2" height="69" rx="2.6" fill="url(#brassShaft)" stroke="#3b260c" strokeWidth="0.6" />
      <line x1="39.2" y1="73" x2="39.2" y2="138" stroke="#fff4cd" strokeWidth="0.8" opacity="0.55" />

      {/* Ornate engraved skeleton teeth */}
      <path
        d="M42.6 116 H58 V122 H52.5 V126.5 H56.5 V131.5 H51 V135 H58 V140 H42.6 Z"
        fill="url(#antiqueBrass)"
        stroke="#3b250b"
        strokeWidth="0.9"
      />
      <circle cx="40" cy="142.5" r="3.6" fill="url(#antiqueBrass)" stroke="#3b250b" strokeWidth="0.6" />
    </svg>
  );
}

export function MatchingSlippers({ className = 'w-64' }: { className?: string }) {
  const renderSlipper = (scale = 1, xOffset = 0) => (
    <g transform={`translate(${xOffset}, ${scale < 1 ? 8 : 0}) scale(${scale})`}>
      {/* Soft floor shadow */}
      <ellipse cx="26" cy="58" rx="18" ry="6" fill="rgba(22, 8, 4, 0.55)" />
      {/* Sole */}
      <path
        d="M9 36 C8 14, 15 4, 26 4 C37 4, 44 14, 43 36 C42 52, 36 58, 26 58 C16 58, 10 52, 9 36Z"
        fill="#4f1c14"
      />
      {/* Knit red wool body */}
      <path
        d="M11 33 C11 15, 17 6, 26 6 C35 6, 41 15, 41 33 C41 44, 37 51, 26 51 C15 51, 11 44, 11 33Z"
        fill="#a82626"
        stroke="#661414"
        strokeWidth="1.5"
      />
      {/* Cream knit Nordic pattern */}
      <path
        d="M14 26 Q26 20 38 26"
        fill="none"
        stroke="#f8e8cc"
        strokeWidth="2.4"
        strokeDasharray="3 3"
      />
      <path
        d="M15 33 Q26 28 37 33"
        fill="none"
        stroke="#f3be6b"
        strokeWidth="2"
        strokeDasharray="2 3"
      />
      <circle cx="26" cy="18" r="2.2" fill="#f8e8cc" />
      <circle cx="20" cy="21" r="1.5" fill="#f8e8cc" />
      <circle cx="32" cy="21" r="1.5" fill="#f8e8cc" />
      {/* Fluffy sherpa collar opening */}
      <ellipse cx="26" cy="40" rx="13" ry="9" fill="#f6ead6" />
      <ellipse cx="26" cy="41" rx="9" ry="6" fill="#3a1610" />
    </g>
  );

  return (
    <svg viewBox="0 0 220 70" className={className} aria-label="Two pairs of matching red knit winter slippers">
      {/* Bigger pair (left) */}
      {renderSlipper(1, 4)}
      {renderSlipper(1, 56)}
      {/* Smaller cute pair (right) */}
      {renderSlipper(0.84, 122)}
      {renderSlipper(0.84, 166)}
    </svg>
  );
}

export function ParathaGraphic({
  toasted = false,
  className = 'w-44 h-20',
}: {
  toasted?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 76" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="parathaBase" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor={toasted ? '#e2ac56' : '#f2ca7e'} />
          <stop offset="68%" stopColor={toasted ? '#b97831' : '#d8a14f'} />
          <stop offset="100%" stopColor={toasted ? '#804519' : '#b2742f'} />
        </radialGradient>
      </defs>
      {/* Flat elliptical dough */}
      <ellipse cx="90" cy="38" rx="82" ry="30" fill="url(#parathaBase)" stroke="#7a4419" strokeWidth="2.5" />
      {/* Golden flaky blisters */}
      <ellipse cx="52" cy="34" rx="13" ry="5" fill="#9c5522" opacity="0.6" />
      <ellipse cx="118" cy="32" rx="15" ry="6" fill="#9c5522" opacity="0.55" />
      <ellipse cx="86" cy="48" rx="16" ry="5" fill="#a86327" opacity="0.5" />
      <ellipse cx="70" cy="24" rx="9" ry="4" fill="#ffe29c" opacity="0.45" />
      {/* Cute toasted slightly burnt patch after flipping */}
      {toasted && (
        <g opacity="0.92">
          <ellipse cx="114" cy="42" rx="22" ry="11" fill="#3a1c0d" opacity="0.72" />
          <ellipse cx="105" cy="44" rx="12" ry="6" fill="#230e06" opacity="0.82" />
          <ellipse cx="56" cy="46" rx="10" ry="4" fill="#4f2712" opacity="0.6" />
          {/* Ghee shimmer */}
          <ellipse cx="78" cy="31" rx="20" ry="5" fill="#ffe8ab" opacity="0.28" />
        </g>
      )}
    </svg>
  );
}

export function CoupleShadowSilhouette({
  swayOffset = 0,
  className = 'w-56 h-72',
}: {
  swayOffset?: number;
  className?: string;
}) {
  const tilt = swayOffset * 9;
  const shiftX = swayOffset * 18;
  return (
    <svg
      viewBox="0 0 220 300"
      className={className}
      style={{
        transform: `translateX(${shiftX}px) rotate(${tilt}deg)`,
        transformOrigin: '50% 96%',
        transition: 'transform 160ms ease-out',
        filter: 'blur(1.4px)',
      }}
      aria-hidden="true"
    >
      {/* Unified soft warm firelight shadow silhouette */}
      <g fill="rgba(78, 43, 18, 0.58)">
        {/* Partner Left (slightly shorter, leaning close) */}
        <circle cx="88" cy="54" r="21" />
        <path d="M62 78 C54 96, 56 130, 62 152 L54 226 C52 246, 58 265, 62 288 L82 288 L88 228 L94 288 L112 288 L112 190 L118 118 C118 92, 108 74, 88 74 Z" />
        {/* Hair bun */}
        <circle cx="71" cy="46" r="10" />

        {/* Partner Right (slightly taller, arm wrapping warmly) */}
        <circle cx="128" cy="44" r="22" />
        <path d="M106 72 C92 94, 96 136, 98 168 L98 288 L120 288 L128 220 L138 288 L158 288 L158 178 C164 148, 168 112, 152 80 C145 69, 128 65, 106 72 Z" />

        {/* Embracing arm across back */}
        <path d="M114 96 C92 102, 74 114, 68 134 C66 142, 75 147, 81 139 C88 126, 100 116, 118 112 Z" />
      </g>
    </svg>
  );
}

export function SeatedCoupleBackView({
  shawlProgress = 0,
  className = 'w-64 h-44',
}: {
  shawlProgress?: number;
  className?: string;
}) {
  const draped = shawlProgress > 0.65;
  const leanDeg = Math.min(1, shawlProgress) * 9.5;
  const shawlWidth = 96 + Math.min(1, shawlProgress) * 106;

  return (
    <svg viewBox="0 0 260 176" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="creamSweater" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e6c8a0" />
          <stop offset="55%" stopColor="#c99f6e" />
          <stop offset="100%" stopColor="#9c7247" />
        </linearGradient>
        <linearGradient id="shawlRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8322a" />
          <stop offset="55%" stopColor="#8d201c" />
          <stop offset="100%" stopColor="#5e1310" />
        </linearGradient>
        <linearGradient id="beanieRust" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b84a39" />
          <stop offset="100%" stopColor="#6f2218" />
        </linearGradient>
      </defs>

      {/* Soft contact shadow on bench */}
      <ellipse cx="128" cy="160" rx="92" ry="11" fill="rgba(22, 8, 3, 0.5)" />

      {/* Right person — Cream cable-knit sweater & cozy tan beanie */}
      <g
        style={{
          transform: `rotate(${-leanDeg * 0.65}deg)`,
          transformOrigin: '166px 158px',
          transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <path
          d="M126 160 C123 114, 134 78, 166 76 C198 78, 209 114, 206 160 Z"
          fill="url(#creamSweater)"
          stroke="#593a1f"
          strokeWidth="2.2"
        />
        {/* Rich cable knit texture */}
        {[144, 158, 174, 188].map((x) => (
          <path
            key={x}
            d={`M${x} 84 Q${x + (x % 2 === 0 ? 4 : -4)} 106 ${x} 126 Q${x - 3} 142 ${x} 156`}
            fill="none"
            stroke="#f5dfb9"
            strokeOpacity="0.48"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}
        {/* Rim moonlight highlight */}
        <path
          d="M134 86 C146 77, 186 77, 198 86"
          fill="none"
          stroke="#cfe2ff"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Head & beanie */}
        <ellipse cx="166" cy="54" rx="19" ry="20" fill="#7c5636" stroke="#3c2614" strokeWidth="1.8" />
        <path d="M144 53 C144 26, 188 26, 188 53 Z" fill="#b48a5b" stroke="#4f3319" strokeWidth="2" />
        <path d="M150 38 L150 51 M160 34 L160 51 M172 34 L172 51 M182 38 L182 51" stroke="#8a643c" strokeWidth="1.5" />
        <rect x="142" y="49" width="48" height="10" rx="5" fill="#926a3f" stroke="#4f3319" strokeWidth="1.5" />
        <circle cx="166" cy="25" r="7" fill="#d9b78d" stroke="#593a1f" strokeWidth="1.4" />
      </g>

      {/* Left person — Dark wine sweater & rust knit beanie with dark hair */}
      <g
        style={{
          transform: `rotate(${leanDeg}deg)`,
          transformOrigin: '88px 158px',
          transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <path
          d="M50 160 C49 116, 58 82, 88 80 C118 82, 127 116, 126 160 Z"
          fill="#5a261f"
          stroke="#2d100c"
          strokeWidth="2.2"
        />
        {/* Soft flowing dark hair */}
        <path
          d="M65 56 C61 84, 65 104, 72 114 Q88 120 104 114 C111 104, 115 84, 111 56 Z"
          fill="#26130d"
          stroke="#140905"
          strokeWidth="1.5"
        />
        {/* Moonlight sheen on hair */}
        <path d="M74 68 Q88 74 102 68" fill="none" stroke="#8ab0e6" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />
        {/* Beanie */}
        <path d="M65 56 C65 28, 111 28, 111 56 Z" fill="url(#beanieRust)" stroke="#3e130d" strokeWidth="2" />
        <path d="M72 41 L72 53 M82 36 L82 53 M94 36 L94 53 M104 41 L104 53" stroke="#5c1a12" strokeWidth="1.5" />
        <rect x="63" y="52" width="50" height="10" rx="5" fill="#7c281e" stroke="#3e130d" strokeWidth="1.5" />
        <circle cx="88" cy="27" r="7" fill="#d96c57" stroke="#42140e" strokeWidth="1.4" />
      </g>

      {/* Interactive Kashmiri embroidered red wool shawl */}
      <g style={{ transition: 'all 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <path
          d={`M 39 162 C 37 110, 48 79, 92 77 L ${Math.round(42 + shawlWidth - 18)} ${draped ? 77 : 81} C ${Math.round(42 + shawlWidth + 9)} ${draped ? 82 : 98}, ${Math.round(42 + shawlWidth + 7)} 124, ${Math.round(42 + shawlWidth)} 162 Z`}
          fill="url(#shawlRed)"
          stroke="#470e0b"
          strokeWidth="2.2"
        />
        {/* Soft fabric drape fold shadow */}
        <path
          d={`M ${Math.round(70 + shawlWidth * 0.25)} 86 Q ${Math.round(62 + shawlWidth * 0.22)} 124 ${Math.round(74 + shawlWidth * 0.28)} 158`}
          fill="none"
          stroke="#3b0b08"
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Golden Kashmiri embroidery bands */}
        <path
          d={`M 44 103 Q ${Math.round(42 + shawlWidth / 2)} 93 ${Math.round(42 + shawlWidth - 1)} 103`}
          fill="none"
          stroke="#f5d38c"
          strokeWidth="3.2"
          strokeDasharray="6 4"
        />
        <path
          d={`M 43 121 Q ${Math.round(42 + shawlWidth / 2)} 111 ${Math.round(42 + shawlWidth - 1)} 121`}
          fill="none"
          stroke="#f7e8ca"
          strokeWidth="2.4"
          strokeDasharray="3 4"
        />
        <path
          d={`M 42 139 Q ${Math.round(42 + shawlWidth / 2)} 129 ${Math.round(42 + shawlWidth)} 139`}
          fill="none"
          stroke="#f0aa47"
          strokeWidth="3.2"
          strokeDasharray="8 5"
        />
        {/* Tassel fringe */}
        <path
          d={`M 42 162 H ${Math.round(42 + shawlWidth)}`}
          stroke="#f5d38c"
          strokeWidth="5.5"
          strokeDasharray="2 5.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Rich carved teak wooden wall key-rack panel background for Slide 8 (Raat 11:59).
 * Uses the painted entryway wood interior softly defocused underneath for cohesive storybook lighting.
 */
export function KeyRackPanel() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#231109]">
      {/* Painted Himalayan wood room softly blurred behind the close-up rack */}
      <img
        src="/src/assets/images/entryway_real_1798636824433.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-125 blur-[6px] brightness-[0.58] saturate-[1.08]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 52% at 50% 45%, rgba(255, 191, 94, 0.2) 0%, rgba(26, 11, 5, 0.56) 62%, rgba(14, 6, 3, 0.84) 100%)',
        }}
      />

      {/* Fluffy multi-petal marigold garland draped across top of rack */}
      <svg
        viewBox="0 0 360 120"
        className="absolute top-[22%] left-0 w-full h-auto pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
        aria-hidden="true"
      >
        <path d="M-10 8 Q180 96 370 8" fill="none" stroke="#3e2008" strokeWidth="4.5" />
        {Array.from({ length: 17 }).map((_, i) => {
          const t = i / 16;
          const x = t * 360;
          const y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 96 + t * t * 8;
          const mainColor = i % 3 === 0 ? '#f47b1e' : i % 3 === 1 ? '#ffae2b' : '#df5416';
          const innerColor = i % 3 === 0 ? '#ffbd45' : '#ffcf5c';
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r="13" fill="#8f2e0d" opacity="0.55" cy="2" />
              {Array.from({ length: 8 }).map((__, p) => {
                const a = (p * 45 * Math.PI) / 180;
                return (
                  <circle
                    key={p}
                    cx={Math.cos(a) * 8.5}
                    cy={Math.sin(a) * 8.5}
                    r="6"
                    fill={mainColor}
                  />
                );
              })}
              <circle r="6.5" fill={innerColor} />
              <circle r="2.8" fill="#ffe89c" />
            </g>
          );
        })}
      </svg>

      {/* Carved dark teak plaque with brass bevel & precisely centered hooks at left=30%, right=70%, top=46% */}
      <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[82%] h-[132px] rounded-2xl bg-gradient-to-b from-[#66351a] via-[#4c2410] to-[#341608] border-2 border-[#c28a45]/70 shadow-[0_18px_42px_rgba(0,0,0,0.72),inset_0_2px_0_rgba(255,214,150,0.34)]">
        <div className="absolute inset-2.5 rounded-xl border border-[#d69f55]/35" />
        {/* Corner brass studs */}
        {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos) => (
          <div
            key={pos}
            className={`absolute ${pos} w-2 h-2 rounded-full bg-gradient-to-b from-[#ffe29e] to-[#8c5211]`}
          />
        ))}
        {/* Left brass hook plate (x: 30% of full stage ≈ 25.6% of 82% width plaque) */}
        <div className="absolute left-[25.6%] top-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#ffe8ad] via-[#d79837] to-[#824d10] border border-[#4f2d06] shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#3f2005]" />
          </div>
          <div className="w-2.5 h-6 -mt-1.5 rounded-b-full bg-gradient-to-b from-[#f3c463] to-[#7c450d] shadow" />
        </div>
        {/* Right brass hook plate (x: 70% of full stage ≈ 74.4% of 82% width plaque) */}
        <div className="absolute left-[74.4%] top-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#ffe8ad] via-[#d79837] to-[#824d10] border border-[#4f2d06] shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#3f2005]" />
          </div>
          <div className="w-2.5 h-6 -mt-1.5 rounded-b-full bg-gradient-to-b from-[#f3c463] to-[#7c450d] shadow" />
        </div>
      </div>

      {/* Console wooden shelf at lower edge with woven Kashmiri runner and glowing brass diya */}
      <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-gradient-to-b from-[#4c2410] via-[#2b1308] to-[#160803] border-t-2 border-[#b47b3b]/55 shadow-[0_-12px_30px_rgba(0,0,0,0.5)]">
        <div
          className="absolute left-0 top-0 bottom-0 w-[46%] border-r-4 border-[#e9bf6c]/75"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, #8b1e1b 0px, #8b1e1b 14px, #681311 14px, #681311 24px, #a52d26 24px, #a52d26 30px)',
          }}
        />
        {/* Glowing diya lamp */}
        <div
          className="absolute right-[14%] top-[-28px] w-16 h-16 rounded-full animate-lantern-flicker pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,220,130,0.92) 0%, rgba(255,145,45,0.34) 42%, transparent 72%)',
          }}
        />
        <div className="absolute right-[19.5%] top-[-8px] w-3 h-5 rounded-full bg-gradient-to-t from-[#ff9422] via-[#ffe07a] to-white blur-[0.5px] animate-lantern-flicker" />
        <div className="absolute right-[17%] top-[4px] w-8 h-3.5 rounded-b-full bg-gradient-to-b from-[#c87228] to-[#6e330b] border-t border-[#ffcb78]/80 shadow-md" />
      </div>
    </div>
  );
}

/**
 * Rich sculpted Kashmiri patchwork quilt SVG for Slide 5 (tucking the tiny foot).
 */
export function PatchworkQuiltSvg({
  tucked = false,
  className = 'w-full h-full',
}: {
  tucked?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 280 120" className={className} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="quiltShade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,232,190,0.28)" />
          <stop offset="35%" stopColor="rgba(255,220,170,0.06)" />
          <stop offset="85%" stopColor="rgba(35,12,6,0.38)" />
          <stop offset="100%" stopColor="rgba(18,5,2,0.58)" />
        </linearGradient>
        <pattern id="patchwork" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#7c1f1a" />
          <rect x="0" y="0" width="28" height="28" fill="#9c2c24" />
          <rect x="28" y="28" width="28" height="28" fill="#8e251e" />
          <polygon points="14,3 25,14 14,25 3,14" fill="#d99b3c" opacity="0.88" />
          <polygon points="14,8 20,14 14,20 8,14" fill="#f5dfb3" opacity="0.85" />
          <polygon points="42,3 53,14 42,25 31,14" fill="#3a1c14" opacity="0.82" />
          <polygon points="42,8 48,14 42,20 36,14" fill="#d99b3c" opacity="0.9" />
          <polygon points="14,31 25,42 14,53 3,42" fill="#462018" opacity="0.85" />
          <polygon points="14,36 20,42 14,48 8,42" fill="#e5af52" opacity="0.9" />
          <polygon points="42,31 53,42 42,53 31,42" fill="#e8ba62" opacity="0.9" />
          <polygon points="42,36 48,42 42,48 36,42" fill="#6b1a16" opacity="0.9" />
          <path d="M0 0 L56 56 M56 0 L0 56" stroke="rgba(255,232,190,0.22)" strokeWidth="1" strokeDasharray="3 3" />
        </pattern>
      </defs>

      {/* Cozy curved quilted contour */}
      <path
        d={
          tucked
            ? 'M8 22 C45 6, 130 2, 196 6 C238 9, 266 20, 272 42 L274 108 Q272 116 260 116 L20 116 Q8 116 6 108 Z'
            : 'M8 22 C45 6, 130 2, 192 8 C222 12, 232 28, 224 60 C218 82, 212 96, 212 108 Q210 116 196 116 L20 116 Q8 116 6 108 Z'
        }
        fill="url(#patchwork)"
        stroke="#4f1612"
        strokeWidth="2.6"
        style={{ transition: 'd 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      />
      <path
        d={
          tucked
            ? 'M8 22 C45 6, 130 2, 196 6 C238 9, 266 20, 272 42 L274 108 Q272 116 260 116 L20 116 Q8 116 6 108 Z'
            : 'M8 22 C45 6, 130 2, 192 8 C222 12, 232 28, 224 60 C218 82, 212 96, 212 108 Q210 116 196 116 L20 116 Q8 116 6 108 Z'
        }
        fill="url(#quiltShade)"
        style={{ transition: 'd 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      />
      {/* Warm cream sherpa rolled top cuff */}
      <path
        d={
          tucked
            ? 'M18 22 Q140 8 258 24'
            : 'M18 22 Q115 8 206 24'
        }
        fill="none"
        stroke="#f3e0bc"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

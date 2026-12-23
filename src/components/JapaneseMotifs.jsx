import { memo, useId } from 'react';

function getCloudPalette(variant) {
  if (variant === 'navy') {
    return {
      fillA: 'rgba(14, 165, 233, 0.09)',
      fillB: 'rgba(23, 54, 120, 0.04)',
      strokeMain: 'rgba(23, 54, 120, 0.36)',
      strokeAccent: 'rgba(217, 155, 38, 0.44)'
    };
  }
  if (variant === 'gold') {
    return {
      fillA: 'rgba(253, 224, 141, 0.08)',
      fillB: 'rgba(56, 189, 248, 0.04)',
      strokeMain: 'rgba(245, 196, 81, 0.52)',
      strokeAccent: 'rgba(253, 224, 141, 0.38)'
    };
  }
  return {
    fillA: 'rgba(147, 197, 253, 0.09)',
    fillB: 'rgba(56, 189, 248, 0.03)',
    strokeMain: 'rgba(147, 197, 253, 0.46)',
    strokeAccent: 'rgba(253, 224, 141, 0.36)'
  };
}

function renderCloudArtwork(shape, fillUrl, strokeUrl, accentColor) {
  const commonProps = {
    fill: fillUrl,
    stroke: strokeUrl,
    strokeWidth: 2.35,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };

  switch (shape) {
    /* 1. 3-tier Suyari-gasumi horizontal mist band + top-right floating pearl */
    case 'suyari-a':
      return (
        <>
          <g className="jp-cloud-layer-fore">
            <path
              {...commonProps}
              d="M 44 52 H 264 A 11 11 0 0 1 264 74 H 188 A 10 10 0 0 0 188 94 H 224 A 11 11 0 0 1 224 116 H 204 A 10 10 0 0 0 204 136 H 294 A 11 11 0 0 1 294 158 H 104 A 11 11 0 0 1 104 136 H 136 A 10 10 0 0 0 136 116 H 48 A 11 11 0 0 1 48 94 H 82 A 10 10 0 0 0 82 74 H 44 A 11 11 0 0 1 44 52 Z"
            />
          </g>
          <g className="jp-cloud-layer-back">
            <rect
              x="294"
              y="52"
              width="26"
              height="22"
              rx="11"
              {...commonProps}
              stroke={accentColor}
            />
          </g>
        </>
      );

    /* 2. 4-tier wide emakimono mist band + top-left pearl & bottom-right capsule */
    case 'suyari-b':
      return (
        <>
          <g className="jp-cloud-layer-fore">
            <path
              {...commonProps}
              d="M 156 46 H 272 A 11 11 0 0 1 272 68 H 230 A 10 10 0 0 0 230 88 H 326 A 11 11 0 0 1 326 110 H 214 A 10 10 0 0 0 214 130 H 276 A 11 11 0 0 1 276 152 H 96 A 11 11 0 0 1 96 130 H 142 A 10 10 0 0 0 142 110 H 42 A 11 11 0 0 1 42 88 H 184 A 10 10 0 0 0 184 68 H 156 A 11 11 0 0 1 156 46 Z"
            />
          </g>
          <g className="jp-cloud-layer-back">
            <rect
              x="98"
              y="46"
              width="26"
              height="22"
              rx="11"
              {...commonProps}
              stroke={accentColor}
            />
            <rect
              x="306"
              y="130"
              width="48"
              height="22"
              rx="11"
              {...commonProps}
              stroke={accentColor}
            />
          </g>
        </>
      );

    /* 3. 5-tier stepped byobu court-mist band + top-right pearl & bottom-left capsule */
    case 'suyari-c':
      return (
        <>
          <g className="jp-cloud-layer-fore">
            <path
              {...commonProps}
              d="M 118 32 H 276 A 10 10 0 0 1 276 52 H 242 A 9 9 0 0 0 242 70 H 336 A 10 10 0 0 1 336 90 H 256 A 9 9 0 0 0 256 108 H 302 A 10 10 0 0 1 302 128 H 236 A 9 9 0 0 0 236 146 H 270 A 10 10 0 0 1 270 166 H 104 A 10 10 0 0 1 104 146 H 148 A 9 9 0 0 0 148 128 H 52 A 10 10 0 0 1 52 108 H 156 A 9 9 0 0 0 156 90 H 84 A 10 10 0 0 1 84 70 H 164 A 9 9 0 0 0 164 52 H 118 A 10 10 0 0 1 118 32 Z"
            />
          </g>
          <g className="jp-cloud-layer-back">
            <rect
              x="312"
              y="32"
              width="24"
              height="20"
              rx="10"
              {...commonProps}
              stroke={accentColor}
            />
            <rect
              x="38"
              y="146"
              width="42"
              height="20"
              rx="10"
              {...commonProps}
              stroke={accentColor}
            />
          </g>
        </>
      );

    /* 4. Winged Zuiun cloud with tapered tips & clean inward calligraphic spiral curls */
    case 'zuiun-wing':
      return (
        <g className="jp-cloud-layer-fore">
          <path
            {...commonProps}
            d="M 24 114
               C 54 114, 78 96, 102 74
               C 122 54, 154 52, 174 68
               C 192 42, 238 42, 256 72
               C 278 66, 304 76, 318 94
               C 336 112, 356 110, 378 98
               C 362 122, 332 132, 306 120
               C 290 148, 246 154, 224 132
               C 198 152, 152 150, 132 126
               C 98 140, 56 134, 24 114 Z"
          />
          {/* Left & right inward C-scroll spiral hooks continuing seamlessly from lobes */}
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.25"
            strokeLinecap="round"
            d="M 174 68 C 188 82, 184 106, 164 108 C 146 110, 140 92, 154 84 C 164 78, 172 86, 168 94"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.25"
            strokeLinecap="round"
            d="M 224 132 C 212 116, 220 94, 240 94 C 258 94, 262 114, 248 120 C 238 124, 232 116, 236 108"
          />
        </g>
      );

    /* 5. Plump 4-lobe round auspicious cloud with four inward C-scroll curls */
    case 'zuiun-billow':
      return (
        <g className="jp-cloud-layer-fore">
          <path
            {...commonProps}
            d="M 88 126
               C 56 124, 48 84, 78 70
               C 84 40, 126 28, 154 46
               C 178 24, 226 26, 246 54
               C 282 52, 306 88, 286 118
               C 298 146, 264 170, 234 156
               C 208 178, 156 176, 134 152
               C 104 164, 74 148, 88 126 Z"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M 154 46 C 162 64, 148 82, 130 78 C 116 74, 116 56, 130 54"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M 246 54 C 234 70, 244 90, 262 88 C 276 86, 276 68, 262 66"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M 234 156 C 222 140, 232 120, 250 122 C 264 124, 264 142, 250 144"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M 88 126 C 104 118, 120 128, 116 142 C 112 152, 98 150, 98 140"
          />
        </g>
      );

    /* 6. Ascending Kumo cloud head with sinuous S-curved trailing vapor tail */
    case 'zuiun-trail':
    default:
      return (
        <g className="jp-cloud-layer-fore">
          <path
            {...commonProps}
            d="M 106 96
               C 80 94, 74 62, 98 50
               C 106 24, 144 18, 166 36
               C 192 22, 228 38, 230 66
               C 254 70, 264 96, 244 112
               C 268 118, 296 116, 304 130
               C 312 144, 274 150, 250 156
               C 234 160, 236 170, 262 172
               C 302 174, 344 170, 352 184
               C 358 196, 308 202, 214 198
               C 178 196, 152 200, 134 206
               C 156 190, 192 188, 238 188
               C 272 188, 286 184, 252 180
               C 208 176, 196 156, 228 146
               C 252 138, 252 128, 216 124
               C 182 120, 166 130, 144 116
               C 124 124, 102 114, 106 96 Z"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M 166 36 C 156 54, 166 76, 186 74 C 202 72, 202 52, 188 50"
          />
          <path
            fill="none"
            stroke={accentColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            d="M 106 96 C 120 88, 132 96, 128 108"
          />
        </g>
      );
  }
}

export const KasumiCloud = memo(function KasumiCloud({
  className = '',
  variant = 'light',
  shape = 'suyari-a',
  flip = false
}) {
  const uid = useId().replace(/:/g, '');
  const gradFill = `kc-fill-${uid}`;
  const gradStroke = `kc-str-${uid}`;
  const pal = getCloudPalette(variant);
  const viewBox = shape === 'zuiun-trail' ? '0 0 390 216' : '0 0 390 190';

  return (
    <div
      className={`jp-cloud ${className} ${flip ? 'is-flipped' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox={viewBox} fill="none">
        <defs>
          <linearGradient id={gradFill} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pal.fillA} />
            <stop offset="100%" stopColor={pal.fillB} />
          </linearGradient>
          <linearGradient id={gradStroke} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={pal.strokeMain} />
            <stop offset="55%" stopColor={pal.strokeAccent} />
            <stop offset="100%" stopColor={pal.strokeMain} />
          </linearGradient>
        </defs>
        {renderCloudArtwork(shape, `url(#${gradFill})`, `url(#${gradStroke})`, pal.strokeAccent)}
      </svg>
    </div>
  );
});

export const SeigaihaPattern = memo(function SeigaihaPattern({ className = '', variant = 'dark' }) {
  const uid = useId().replace(/:/g, '');
  const patId = `seigaiha-${uid}`;
  const fanId = `seigaiha-fan-${uid}`;

  const isLight = variant === 'light';
  const shieldFill = isLight ? '#f2f8ff' : '#081537';
  const ringSky = isLight
    ? 'rgba(2, 132, 199, 0.28)'
    : 'rgba(56, 189, 248, 0.26)';
  const ringNavy = isLight
    ? 'rgba(23, 54, 120, 0.22)'
    : 'rgba(147, 197, 253, 0.20)';
  const ringGold = isLight
    ? 'rgba(217, 155, 38, 0.42)'
    : 'rgba(253, 224, 141, 0.38)';

  return (
    <div className={`jp-seigaiha ${className}`} aria-hidden="true">
      <svg viewBox="0 0 480 300">
        <defs>
          <g id={fanId}>
            <circle r="54" fill={shieldFill} stroke={ringSky} strokeWidth="1.65" />
            <circle r="42" fill="none" stroke={ringNavy} strokeWidth="1.5" />
            <circle r="30" fill="none" stroke={ringSky} strokeWidth="1.5" />
            <circle r="18" fill="none" stroke={ringNavy} strokeWidth="1.4" />
            <circle r="7" fill="none" stroke={ringGold} strokeWidth="1.5" />
          </g>

          <pattern
            id={patId}
            width="112"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <use href={`#${fanId}`} x="56" y="0" />
            <use href={`#${fanId}`} x="0" y="28" />
            <use href={`#${fanId}`} x="112" y="28" />
            <use href={`#${fanId}`} x="56" y="56" />
            <use href={`#${fanId}`} x="0" y="84" />
            <use href={`#${fanId}`} x="112" y="84" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="480" height="300" fill={`url(#${patId})`} />
      </svg>
    </div>
  );
});

export const WaveOrnament = memo(function WaveOrnament({ variant = 'dark' }) {
  const line =
    variant === 'light'
      ? 'rgba(23, 54, 120, 0.26)'
      : 'rgba(147, 197, 253, 0.34)';
  const wave = variant === 'light' ? '#0284c7' : '#38bdf8';
  const gold = variant === 'light' ? '#d99b26' : '#fde08d';

  return (
    <div className="jp-orn" aria-hidden="true">
      <svg viewBox="0 0 260 32" fill="none">
        <line x1="10" y1="17" x2="74" y2="17" stroke={line} strokeWidth="1.2" />
        <line x1="186" y1="17" x2="250" y2="17" stroke={line} strokeWidth="1.2" />
        <circle cx="79" cy="17" r="2.2" fill={gold} />
        <circle cx="181" cy="17" r="2.2" fill={gold} />
        <path
          className="jp-orn-wave"
          d="M 86 20 C 96 20, 102 7, 112 8 C 118 9, 116 16, 112 15 C 119 22, 131 6, 142 7 C 149 8, 147 16, 143 15 C 150 21, 162 12, 174 18"
          stroke={wave}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 94 24 C 108 18, 120 26, 132 19 C 144 12, 154 25, 168 21"
          stroke={gold}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="114" cy="5.5" r="1.5" fill={gold} />
        <circle cx="144" cy="4.5" r="1.7" fill={gold} />
      </svg>
    </div>
  );
});

/**
 * Shared Circular Medallion Arrow (Used in Festivals Timeline & Gallery Theater)
 * Preserves the concentric Kinpaku-gold & sky-crystal medallion border while pairing it
 * with a clean, minimalist crescent-wing fantasy chevron + subtle diamond spark.
 */
export const FantasyMedallionArrow = memo(function FantasyMedallionArrow({
  direction = 'left'
}) {
  const uid = useId().replace(/:/g, '');
  const bgId = `fma-bg-${uid}`;
  const goldId = `fma-gold-${uid}`;
  const isRight = direction === 'right';

  return (
    <svg
      className={`fa-svg ${isRight ? 'is-right' : 'is-left'}`}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={bgId} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#173c8a" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#091b46" stopOpacity="0.97" />
          <stop offset="100%" stopColor="#040b22" stopOpacity="0.98" />
        </radialGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffef7" />
          <stop offset="44%" stopColor="#fde08d" />
          <stop offset="100%" stopColor="#d99b26" />
        </linearGradient>
      </defs>

      {/* Outer circular Kinpaku gold medallion border */}
      <circle
        className="fa-outer"
        cx="36"
        cy="36"
        r="33.2"
        fill={`url(#${bgId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="2.1"
      />

      {/* Concentric sky-crystal & dashed filigree inner border rings */}
      <circle
        cx="36"
        cy="36"
        r="28.2"
        stroke="#38bdf8"
        strokeOpacity="0.56"
        strokeWidth="1.1"
      />
      <circle
        cx="36"
        cy="36"
        r="24.5"
        stroke="#fde08d"
        strokeOpacity="0.32"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* 4 Cardinal Rim Accents */}
      <path
        d="M36 0.4 Q36 4.2 39.2 4.2 Q36 4.2 36 8.0 Q36 4.2 32.8 4.2 Q36 4.2 36 0.4 Z"
        fill="#fde68a"
      />
      <path
        d="M36 64.0 Q36 67.8 39.2 67.8 Q36 67.8 36 71.6 Q36 67.8 32.8 67.8 Q36 67.8 36 64.0 Z"
        fill="#fde68a"
      />
      <circle cx="4.0" cy="36" r="1.85" fill="#7dd3fc" />
      <circle cx="68.0" cy="36" r="1.85" fill="#fde68a" />

      {/* Simplified, Clean Crescent-Wing Fantasy Chevron + Subtle Diamond Spark */}
      <g className="fa-glyph">
        <path
          className="fa-blade"
          d="M 41.8 23.2 Q 33.4 30.2 23.6 36 Q 33.4 41.8 41.8 48.8 Q 36.2 41.2 31.8 36 Q 36.2 30.8 41.8 23.2 Z"
          fill={`url(#${goldId})`}
        />
        <path
          className="fa-spark"
          d="M 42.8 33.0 Q 42.8 36 45.8 36 Q 42.8 36 42.8 39.0 Q 42.8 36 39.8 36 Q 42.8 36 42.8 33.0 Z"
          fill="#7dd3fc"
        />
      </g>
    </svg>
  );
});

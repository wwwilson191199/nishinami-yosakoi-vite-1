import { memo, useId } from 'react';

const PD_SUYARI_MINI =
  'M472.464,216.464h-99.822c-17.45,0-31.577-14.14-31.577-31.577c0-17.444,14.126-31.583,31.577-31.583h36.687c21.829,0,39.536-17.702,39.536-39.536c0-21.835-17.708-39.537-39.536-39.537H221.822c-21.848,0-39.543,17.702-39.543,39.537c0,21.835,17.695,39.536,39.543,39.536h36.674c17.444,0,31.583,14.139,31.583,31.583c0,17.437-14.139,31.577-31.583,31.577H39.536C17.708,216.464,0,234.171,0,256s17.708,39.536,39.536,39.536h85.676c17.438,0,31.577,14.14,31.577,31.577c0,17.444-14.139,31.583-31.577,31.583H89.656c-21.842,0-39.543,17.702-39.543,39.537c0,21.829,17.701,39.536,39.543,39.536h276.039c21.835,0,39.536-17.708,39.536-39.536c0-21.836-17.701-39.537-39.536-39.537H239.352c-17.444,0-31.589-14.139-31.589-31.583c0-17.437,14.145-31.577,31.589-31.577h233.112C494.292,295.536,512,277.829,512,256S494.292,216.464,472.464,216.464z';

// Culled strictly to fans intersecting the [0..200] pattern tile (-32.5 < cx < 232.5), sorted back-to-front
const MAIN_GARLAND_FANS = [
  { x: 80, y: 35, peak: true },
  { x: 120, y: 47, peak: false },
  { x: 40, y: 48, peak: false },
  { x: 100, y: 57, peak: false },
  { x: 160, y: 57, peak: false },
  { x: 60, y: 58, peak: false },
  { x: 0, y: 60, peak: false },
  { x: 200, y: 60, peak: false },
  { x: 80, y: 67, peak: true },
  { x: 140, y: 69, peak: false },
  { x: 20, y: 72, peak: false },
  { x: 220, y: 72, peak: false },
  { x: -20, y: 76, peak: false },
  { x: 180, y: 76, peak: false },
  { x: 120, y: 77, peak: false },
  { x: 40, y: 78, peak: false },
  { x: 160, y: 87, peak: false },
  { x: 0, y: 89, peak: false },
  { x: 200, y: 89, peak: false }
];

const BACK_SWELL_FANS = [
  { x: 80, y: 35 },
  { x: 120, y: 47 },
  { x: 40, y: 48 },
  { x: 160, y: 57 },
  { x: 0, y: 60 },
  { x: 200, y: 60 }
];

const SCALLOP_BASE_CAPS = [
  { x: 100, y: 91 },
  { x: 60, y: 92 },
  { x: 140, y: 102 },
  { x: 20, y: 104 },
  { x: 220, y: 104 },
  { x: -20, y: 107 },
  { x: 180, y: 107 }
];

function SeigaihaFanDef({
  id,
  outerSky,
  deepIndigo,
  midSky,
  coreNavy,
  gapColor,
  rimColor,
  coreAccent
}) {
  return (
    <g id={id}>
      <circle r="30.6" fill={rimColor} />
      <circle r="29.5" fill={outerSky} />
      <circle r="25.1" fill={gapColor} />
      <circle r="22.7" fill={deepIndigo} />
      <circle r="18.3" fill={gapColor} />
      <circle r="15.9" fill={midSky} />
      <circle r="11.7" fill={gapColor} />
      <circle r="9.3" fill={coreNavy} />
      <circle r="5.2" fill={gapColor} />
      <circle r="3.1" fill={coreAccent} />
    </g>
  );
}

const WaveDivider = memo(function WaveDivider({ bg, fill, bridge = false }) {
  const uid = useId().replace(/:/g, '');
  const fanStdId = `sg-std-${uid}`;
  const fanPeakId = `sg-peak-${uid}`;
  const fanBackId = `sg-back-${uid}`;
  const patBackId = `pat-back-${uid}`;
  const patSparkId = `pat-spark-${uid}`;
  const patMainId = `pat-main-${uid}`;
  const baseSmudgeId = `base-smudge-${uid}`;
  const topSmudgeId = `top-smudge-${uid}`;
  const mistGlowId = `mist-glow-${uid}`;

  const isFromLight = bg === '#e7f2ff' || bg === '#f4f9ff' || bg === '#fff';
  const isToLight = fill === '#f4f9ff' || fill === '#e7f2ff' || fill === '#fff';

  const palette = isFromLight
    ? {
        outerSky: '#63bce9',
        peakSky: '#7dd3fc',
        deepIndigo: '#0b4a8f',
        midSky: '#3eaee5',
        coreNavy: '#09316a',
        gapColor: '#f4f9ff',
        rimStd: '#ffffff',
        rimPeak: '#f5c451',
        backOuter: '#93c5fd',
        backDeep: '#2563eb',
        backMid: '#bae6fd',
        backCore: '#1e40af',
        backGap: '#eef7ff',
        backRim: '#ffffff',
        baseRim: 'rgba(56, 189, 248, 0.36)',
        sparkGold: '#d99b26',
        sparkSky: '#0284c7',
        wispStroke: 'rgba(2, 132, 199, 0.34)',
        filigree: '#fde08d',
        smudgeTop: '#102c69',
        smudgeMid: '#08173b',
        mistHex: '#38bdf8',
        mistAlpha: 0.22
      }
    : {
        outerSky: '#6ec3ee',
        peakSky: '#7dd3fc',
        deepIndigo: '#0b4a8f',
        midSky: '#46b2e7',
        coreNavy: '#09316a',
        gapColor: '#f2f8ff',
        rimStd: 'rgba(240, 249, 255, 0.92)',
        rimPeak: '#fde08d',
        backOuter: '#38bdf8',
        backDeep: '#0e2f6e',
        backMid: '#60a5fa',
        backCore: '#091e4a',
        backGap: '#0c2254',
        backRim: 'rgba(147, 197, 253, 0.38)',
        baseRim: isToLight
          ? 'rgba(125, 211, 252, 0.48)'
          : 'rgba(245, 196, 81, 0.42)',
        sparkGold: '#fde08d',
        sparkSky: '#7dd3fc',
        wispStroke: 'rgba(147, 197, 253, 0.42)',
        filigree: isToLight ? '#d99b26' : '#fde08d',
        smudgeTop: isToLight ? '#d4ebff' : '#102c69',
        smudgeMid: isToLight ? '#eaf5ff' : '#08173b',
        mistHex: isToLight ? '#7dd3fc' : '#38bdf8',
        mistAlpha: isToLight ? 0.26 : 0.20
      };

  const svgHeight = bridge ? 76 : 66;

  return (
    <div
      className={`wave ${bridge ? 'wave-bridge' : ''}`}
      style={{
        background: bg,
        '--wave-bg': bg,
        '--wave-fill': fill
      }}
      aria-hidden="true"
    >
      <svg className="wave-svg" width="100%" height={svgHeight}>
        <defs>
          <linearGradient
            id={baseSmudgeId}
            x1="0"
            y1="58"
            x2="0"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={palette.smudgeTop} />
            <stop offset="48%" stopColor={palette.smudgeMid} />
            <stop offset="92%" stopColor={fill} />
            <stop offset="100%" stopColor={fill} />
          </linearGradient>

          <linearGradient id={topSmudgeId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={bg} stopOpacity="1" />
            <stop offset="45%" stopColor={bg} stopOpacity="0.42" />
            <stop offset="100%" stopColor={bg} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={mistGlowId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.mistHex} stopOpacity="0" />
            <stop offset="42%" stopColor={palette.mistHex} stopOpacity={palette.mistAlpha} />
            <stop offset="86%" stopColor={fill} stopOpacity="0.94" />
            <stop offset="100%" stopColor={fill} stopOpacity="1" />
          </linearGradient>

          <SeigaihaFanDef
            id={fanStdId}
            outerSky={palette.outerSky}
            deepIndigo={palette.deepIndigo}
            midSky={palette.midSky}
            coreNavy={palette.coreNavy}
            gapColor={palette.gapColor}
            rimColor={palette.rimStd}
            coreAccent="#38bdf8"
          />
          <SeigaihaFanDef
            id={fanPeakId}
            outerSky={palette.peakSky}
            deepIndigo={palette.deepIndigo}
            midSky="#38bdf8"
            coreNavy={palette.coreNavy}
            gapColor={palette.gapColor}
            rimColor={palette.rimPeak}
            coreAccent="#f5c451"
          />
          <SeigaihaFanDef
            id={fanBackId}
            outerSky={palette.backOuter}
            deepIndigo={palette.backDeep}
            midSky={palette.backMid}
            coreNavy={palette.backCore}
            gapColor={palette.backGap}
            rimColor={palette.backRim}
            coreAccent="#93c5fd"
          />

          <pattern id={patBackId} width="200" height="140" patternUnits="userSpaceOnUse">
            {BACK_SWELL_FANS.map((f, idx) => (
              <use key={idx} href={`#${fanBackId}`} x={f.x} y={f.y} />
            ))}
          </pattern>

          <pattern id={patSparkId} width="200" height="140" patternUnits="userSpaceOnUse">
            <circle cx="80" cy="4.8" r="2.2" fill={palette.sparkGold} />
            <circle cx="64" cy="9.0" r="1.45" fill={palette.sparkSky} />
            <circle cx="96" cy="8.5" r="1.55" fill={palette.sparkGold} opacity="0.82" />
            <path
              d="M28,12.6 Q28,16.2 31.6,16.2 Q28,16.2 28,19.8 Q28,16.2 24.4,16.2 Q28,16.2 28,12.6 Z"
              fill={palette.sparkGold}
              opacity="0.88"
            />
            <path
              d="M136,15.5 C148,10.5 162,19.5 176,13.5"
              fill="none"
              stroke={palette.wispStroke}
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </pattern>

          <pattern id={patMainId} width="200" height="144" patternUnits="userSpaceOnUse">
            {MAIN_GARLAND_FANS.map((f, idx) => (
              <use
                key={idx}
                href={`#${f.peak ? fanPeakId : fanStdId}`}
                x={f.x}
                y={f.y}
              />
            ))}

            {SCALLOP_BASE_CAPS.map((c, idx) => (
              <circle
                key={`rim-${idx}`}
                cx={c.x}
                cy={c.y}
                r="32.2"
                fill={palette.baseRim}
              />
            ))}

            {SCALLOP_BASE_CAPS.map((c, idx) => (
              <circle
                key={`cap-${idx}`}
                cx={c.x}
                cy={c.y}
                r="30.4"
                fill={`url(#${baseSmudgeId})`}
              />
            ))}
            <rect x="0" y="102" width="200" height="46" fill={`url(#${baseSmudgeId})`} />

            {SCALLOP_BASE_CAPS.map((c, idx) => (
              <path
                key={`fil-${idx}`}
                d={`M ${c.x - 19},${c.y - 13} A 23,23 0 0,1 ${c.x + 19},${c.y - 13}`}
                fill="none"
                stroke={palette.filigree}
                strokeWidth="1.05"
                strokeDasharray="3 3"
                opacity="0.4"
              />
            ))}
          </pattern>
        </defs>

        <g className="wv-scale-wrap">
          {bridge && (
            <g className="wv-clouds" transform="translate(0, 2)">
              <g transform="translate(140, -10) scale(0.32, 0.20)">
                <path
                  d={PD_SUYARI_MINI}
                  fill="rgba(147, 197, 253, 0.12)"
                  stroke="rgba(253, 224, 141, 0.36)"
                  strokeWidth="5"
                />
              </g>
              <g transform="translate(1480, -12) scale(0.36, 0.21)">
                <path
                  d={PD_SUYARI_MINI}
                  fill="rgba(56, 189, 248, 0.12)"
                  stroke="rgba(147, 197, 253, 0.38)"
                  strokeWidth="5"
                />
              </g>
            </g>
          )}

          <g transform={bridge ? 'translate(0, 14)' : undefined}>
            <g className="wv-garland-back">
              <rect x="-400" y="-1" width="6800" height="140" fill={`url(#${patBackId})`} />
            </g>
            <g className="wv-garland-sparkles">
              <rect x="-400" y="1" width="6800" height="140" fill={`url(#${patSparkId})`} />
            </g>
            <g className="wv-garland-main">
              <rect x="-400" y="2" width="6800" height="144" fill={`url(#${patMainId})`} />
            </g>
          </g>
        </g>

        <rect x="0" y="0" width="100%" height="24%" fill={`url(#${topSmudgeId})`} />
        <rect x="0" y="73%" width="100%" height="28%" fill={`url(#${mistGlowId})`} />
      </svg>
    </div>
  );
});

export default WaveDivider;

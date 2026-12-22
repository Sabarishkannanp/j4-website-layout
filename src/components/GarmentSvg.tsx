import type { GarmentType } from '../utils/storeLogic';

interface GarmentSvgProps {
  type: GarmentType;
  color: string;
  accentColor?: string;
  view?: 'front' | 'back';
  className?: string;
  showHanger?: boolean;
}

export function GarmentSvg({
  type,
  color,
  accentColor = '#1c1d20',
  view = 'front',
  className = 'w-full h-full',
  showHanger = true,
}: GarmentSvgProps) {
  const isLight =
    color.toLowerCase().startsWith('#f') ||
    color.toLowerCase().startsWith('#e') ||
    color.toLowerCase().startsWith('#d');
  const stitchColor = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.22)';
  const shadowColor = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.28)';

  return (
    <svg
      viewBox="0 0 220 270"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${type} ${view} illustration`}
    >
      {showHanger && (
        <g aria-hidden="true">
          {/* Chrome hook */}
          <path
            d="M110 28 C110 17, 121 12, 121 20 C121 24, 114 27, 110 31 L110 39"
            stroke="#8a9099"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="110" cy="39" r="3" fill="#6b7280" />
          {/* Wooden hanger shoulders */}
          <path
            d="M110 39 L56 68 Q51 71 54 76 L62 76 L110 50 L158 76 L166 76 Q169 71 164 68 Z"
            fill="#9f6f46"
            stroke="#6d4728"
            strokeWidth="1.2"
          />
        </g>
      )}

      {type === 'hoodie' && (
        <g transform={showHanger ? 'translate(0, 2)' : 'translate(0, -14)'}>
          {/* Sleeves */}
          <path
            d="M66 66 L30 98 L20 198 L44 202 L54 128 L66 116 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.5"
          />
          <path
            d="M154 66 L190 98 L200 198 L176 202 L166 128 L154 116 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.5"
          />
          {/* Sleeve cuffs */}
          <rect x="20" y="191" width="24" height="14" rx="2" fill={accentColor} />
          <rect x="176" y="191" width="24" height="14" rx="2" fill={accentColor} />
          {/* Main body */}
          <path
            d="M66 66 Q110 74 154 66 L158 222 L62 222 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.5"
          />
          {/* Waistband rib */}
          <rect x="62" y="212" width="96" height="14" rx="2" fill={accentColor} />
          {/* Hood */}
          {view === 'front' ? (
            <>
              <path
                d="M78 66 Q72 34 110 34 Q148 34 142 66 Q128 84 110 86 Q92 84 78 66 Z"
                fill={color}
                stroke={shadowColor}
                strokeWidth="1.5"
              />
              <path
                d="M89 65 Q110 80 131 65 Q128 50 110 48 Q92 50 89 65 Z"
                fill={accentColor}
                opacity="0.72"
              />
              {/* Drawstrings */}
              <path d="M101 79 L99 124" stroke="#f0ede6" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M119 79 L121 124" stroke="#f0ede6" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="97.5" y="122" width="3" height="5" rx="1" fill="#8b8e93" />
              <rect x="119.5" y="122" width="3" height="5" rx="1" fill="#8b8e93" />
              {/* Kangaroo Pocket */}
              <path
                d="M77 166 L143 166 L147 198 L73 198 Z"
                fill={shadowColor}
                stroke={stitchColor}
                strokeWidth="1.2"
              />
            </>
          ) : (
            <>
              {/* Back hood drape */}
              <path
                d="M78 64 Q76 34 110 32 Q144 34 142 64 L138 112 Q110 120 82 112 Z"
                fill={color}
                stroke={shadowColor}
                strokeWidth="1.5"
              />
              <path d="M110 34 L110 115" stroke={stitchColor} strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="66" y1="128" x2="154" y2="128" stroke={stitchColor} strokeWidth="1.2" />
            </>
          )}
        </g>
      )}

      {type === 'tshirt' && (
        <g transform={showHanger ? 'translate(0, 6)' : 'translate(0, -10)'}>
          {/* Sleeves */}
          <path
            d="M66 64 L26 94 L42 128 L66 112 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          <path
            d="M154 64 L194 94 L178 128 L154 112 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          {/* Body */}
          <path
            d="M66 64 Q110 78 154 64 L154 222 L66 222 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          {/* Collar ring */}
          {view === 'front' ? (
            <>
              <path
                d="M84 65 Q110 88 136 65"
                stroke={accentColor}
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              {/* Minimalist chest mark */}
              <rect x="122" y="106" width="14" height="10" rx="1.5" fill={accentColor} opacity="0.85" />
              <line x1="122" y1="120" x2="138" y2="120" stroke={accentColor} strokeWidth="1.5" opacity="0.55" />
            </>
          ) : (
            <>
              <path
                d="M86 64 Q110 73 134 64"
                stroke={accentColor}
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
              />
              <line x1="68" y1="88" x2="152" y2="88" stroke={stitchColor} strokeWidth="1.2" strokeDasharray="3 3" />
            </>
          )}
          <line x1="67" y1="214" x2="153" y2="214" stroke={stitchColor} strokeWidth="1.2" />
        </g>
      )}

      {type === 'shirt' && (
        <g transform={showHanger ? 'translate(0, 4)' : 'translate(0, -12)'}>
          {/* Sleeves */}
          <path
            d="M64 64 L26 98 L20 198 L42 200 L52 126 L64 114 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          <path
            d="M156 64 L194 98 L200 198 L178 200 L168 126 L156 114 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          {/* Cuffs */}
          <rect x="20" y="191" width="22" height="11" fill={accentColor} opacity="0.85" />
          <rect x="178" y="191" width="22" height="11" fill={accentColor} opacity="0.85" />
          {/* Body */}
          <path
            d="M64 64 Q110 74 156 64 L158 222 Q110 232 62 222 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.4"
          />
          {view === 'front' ? (
            <>
              {/* Collar points */}
              <path d="M84 62 L110 78 L96 92 L78 72 Z" fill={color} stroke={stitchColor} strokeWidth="1.2" />
              <path d="M136 62 L110 78 L124 92 L142 72 Z" fill={color} stroke={stitchColor} strokeWidth="1.2" />
              {/* Button placket */}
              <rect x="106" y="76" width="8" height="148" fill={shadowColor} />
              {[94, 118, 142, 166, 190, 212].map((y) => (
                <circle key={y} cx="110" cy={y} r="2.2" fill="#d9d5ce" />
              ))}
              {/* Twin flap pockets */}
              <path d="M74 108 L99 108 L99 134 L74 134 Z" fill={shadowColor} stroke={stitchColor} strokeWidth="1.1" />
              <path d="M74 108 L99 108 L99 116 L86.5 121 L74 116 Z" fill={accentColor} opacity="0.45" />
              <path d="M121 108 L146 108 L146 134 L121 134 Z" fill={shadowColor} stroke={stitchColor} strokeWidth="1.1" />
              <path d="M121 108 L146 108 L146 116 L133.5 121 L121 116 Z" fill={accentColor} opacity="0.45" />
            </>
          ) : (
            <>
              {/* Yoke & box pleat */}
              <path d="M64 88 L156 88" stroke={stitchColor} strokeWidth="1.4" />
              <rect x="104" y="88" width="12" height="134" fill={shadowColor} opacity="0.6" />
              <line x1="110" y1="88" x2="110" y2="222" stroke={stitchColor} strokeWidth="1.1" strokeDasharray="3 3" />
            </>
          )}
        </g>
      )}

      {type === 'polo' && (
        <g transform={showHanger ? 'translate(0, 6)' : 'translate(0, -10)'}>
          {/* Sleeves */}
          <path d="M66 64 L26 94 L42 128 L66 112 Z" fill={accentColor} stroke={shadowColor} strokeWidth="1.4" />
          <path d="M154 64 L194 94 L178 128 L154 112 Z" fill={accentColor} stroke={shadowColor} strokeWidth="1.4" />
          {/* Three-tone blocked body */}
          <path d="M66 64 Q110 74 154 64 L154 116 L66 116 Z" fill={color} />
          <rect x="66" y="116" width="88" height="58" fill="#f3f2ed" />
          <rect x="66" y="174" width="88" height="48" fill={accentColor} />
          <path d="M66 64 Q110 74 154 64 L154 222 L66 222 Z" stroke={shadowColor} strokeWidth="1.4" fill="none" />
          {view === 'front' ? (
            <>
              {/* Knit collar */}
              <path d="M84 62 L110 78 L96 89 L79 70 Z" fill={color} stroke="#f3f2ed" strokeWidth="1.2" />
              <path d="M136 62 L110 78 L124 89 L141 70 Z" fill={color} stroke="#f3f2ed" strokeWidth="1.2" />
              {/* Placket */}
              <rect x="105" y="78" width="10" height="36" fill="#f3f2ed" stroke={shadowColor} strokeWidth="1" />
              <circle cx="110" cy="88" r="2" fill="#9a958c" />
              <circle cx="110" cy="100" r="2" fill="#9a958c" />
            </>
          ) : (
            <>
              <rect x="82" y="61" width="56" height="8" rx="3" fill={color} stroke="#f3f2ed" strokeWidth="1" />
            </>
          )}
        </g>
      )}

      {type === 'jacket' && (
        <g transform={showHanger ? 'translate(0, 4)' : 'translate(0, -12)'}>
          {/* Sleeves */}
          <path
            d="M62 62 L22 96 L18 202 L44 202 L52 128 L62 114 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.6"
          />
          <path
            d="M158 62 L198 96 L202 202 L176 202 L168 128 L158 114 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.6"
          />
          {/* Body */}
          <path
            d="M62 62 Q110 70 158 62 L162 224 L58 224 Z"
            fill={color}
            stroke={shadowColor}
            strokeWidth="1.6"
          />
          {view === 'front' ? (
            <>
              {/* Storm flap & snaps */}
              <rect x="102" y="68" width="16" height="156" fill={accentColor} opacity="0.55" />
              {[88, 118, 148, 178, 208].map((y) => (
                <circle key={y} cx="110" cy={y} r="2.6" fill="#d1d5db" />
              ))}
              {/* Stand collar */}
              <rect x="82" y="52" width="56" height="18" rx="3" fill={accentColor} />
              {/* Lower bellows pockets */}
              <rect x="70" y="156" width="26" height="44" rx="2" fill={shadowColor} stroke={stitchColor} strokeWidth="1.2" />
              <rect x="124" y="156" width="26" height="44" rx="2" fill={shadowColor} stroke={stitchColor} strokeWidth="1.2" />
            </>
          ) : (
            <>
              <rect x="82" y="52" width="56" height="16" rx="3" fill={accentColor} />
              <path d="M74 68 L74 140 M146 68 L146 140" stroke={stitchColor} strokeWidth="1.5" />
              <line x1="60" y1="142" x2="160" y2="142" stroke={stitchColor} strokeWidth="1.2" />
            </>
          )}
        </g>
      )}
    </svg>
  );
}

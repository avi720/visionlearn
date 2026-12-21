import type { PageTheme } from '../types/catalog';

interface AppPreviewPlateProps {
  appId: string;
  theme: PageTheme;
  compact?: boolean;
}

/**
 * Handcrafted miniature visual plates representing each interactive lab's actual subject
 * (vertical multiplication, triangle similarity, 3D cube spatial vision).
 */
export function AppPreviewPlate({ appId, theme, compact = false }: AppPreviewPlateProps) {
  const heightClass = compact ? 'preview-plate compact' : 'preview-plate';

  if (appId === 'vertical-multiplication') {
    return (
      <div className={`${heightClass} plate-math`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          {/* Warm subtle notebook ruled lines */}
          <line x1="28" y1="32" x2="292" y2="32" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="62" x2="292" y2="62" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="92" x2="292" y2="92" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="122" x2="292" y2="122" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="152" x2="292" y2="152" stroke="#DCE5EA" strokeWidth="1" />

          {/* Place-value highlight column (ones) */}
          <rect x="218" y="14" width="32" height="142" rx="8" fill="#175676" fillOpacity="0.08" />

          {/* Carry digit */}
          <circle cx="200" cy="18" r="9" fill="#C2592B" fillOpacity="0.14" />
          <text
            x="200"
            y="22"
            textAnchor="middle"
            fontFamily="Rubik, sans-serif"
            fontSize="11"
            fontWeight="700"
            fill="#C2592B"
          >
            1
          </text>

          {/* 24 × 13 */}
          <g fontFamily="Rubik, sans-serif" fontWeight="700" fontSize="22" fill="#16191D">
            <text x="200" y="51" textAnchor="middle">2</text>
            <text x="234" y="51" textAnchor="middle" fill="#175676">4</text>

            <text x="166" y="79" textAnchor="middle" fill="#6E7681" fontSize="19">×</text>
            <text x="200" y="79" textAnchor="middle">1</text>
            <text x="234" y="79" textAnchor="middle" fill="#175676">3</text>
          </g>

          <line x1="152" y1="86" x2="250" y2="86" stroke="#16191D" strokeWidth="2" strokeLinecap="round" />

          {/* Partial products: 72 and 240 */}
          <g fontFamily="Rubik, sans-serif" fontWeight="600" fontSize="19" fill="#434A54">
            <text x="200" y="106" textAnchor="middle">7</text>
            <text x="234" y="106" textAnchor="middle" fill="#175676">2</text>

            <text x="142" y="128" textAnchor="middle" fill="#6E7681" fontSize="16">+</text>
            <text x="166" y="128" textAnchor="middle">2</text>
            <text x="200" y="128" textAnchor="middle">4</text>
            <text x="234" y="128" textAnchor="middle" fill="#8C95A0">0</text>
          </g>

          <line x1="136" y1="134" x2="250" y2="134" stroke="#16191D" strokeWidth="2.2" strokeLinecap="round" />

          {/* Final sum: 312 */}
          <g fontFamily="Rubik, sans-serif" fontWeight="800" fontSize="21" fill="#175676">
            <text x="166" y="156" textAnchor="middle">3</text>
            <text x="200" y="156" textAnchor="middle">1</text>
            <text x="234" y="156" textAnchor="middle">2</text>
          </g>

          {/* Step callout (explicit LTR so 3 × 4 = 12 never flips) */}
          <rect x="34" y="58" width="84" height="32" rx="8" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text
            x="76"
            y="78"
            textAnchor="middle"
            direction="ltr"
            unicodeBidi="bidi-override"
            fontFamily="Rubik, sans-serif"
            fontSize="13"
            fontWeight="700"
            fill="#175676"
          >
            3 × 4 = 12
          </text>
        </svg>
      </div>
    );
  }

  if (appId === 'triangle-similarity') {
    return (
      <div className={`${heightClass} plate-geometry`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          {/* Small triangle ABC */}
          <polygon
            points="44,132 122,132 72,68"
            fill="#FFFFFF"
            stroke="#16191D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Angle arcs on ABC */}
          <path d="M 62,132 A 18,18 0 0 0 55,118" fill="none" stroke="#2A6F4E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 106,132 A 16,16 0 0 1 112,119" fill="none" stroke="#C2592B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Highlighted side */}
          <line x1="44" y1="132" x2="122" y2="132" stroke="#175676" strokeWidth="3.2" strokeLinecap="round" />

          {/* Similarity symbol */}
          <text
            x="146"
            y="102"
            textAnchor="middle"
            fontFamily="Rubik, sans-serif"
            fontSize="24"
            fontWeight="700"
            fill="#6E7681"
          >
            ~
          </text>

          {/* Large proportional triangle DEF */}
          <polygon
            points="170,140 286,140 212,44"
            fill="#FFFFFF"
            stroke="#16191D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Matching angle arcs on DEF */}
          <path d="M 192,140 A 22,22 0 0 0 183,123" fill="none" stroke="#2A6F4E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 265,140 A 21,21 0 0 1 273,123" fill="none" stroke="#C2592B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Highlighted proportional base */}
          <line x1="170" y1="140" x2="286" y2="140" stroke="#175676" strokeWidth="3.2" strokeLinecap="round" />

          {/* Clean measurements */}
          <g fontFamily="Rubik, sans-serif" fontSize="12" fontWeight="700">
            <text x="83" y="150" textAnchor="middle" fill="#175676">4</text>
            <text x="228" y="158" textAnchor="middle" fill="#175676">6</text>
            <rect x="230" y="22" width="58" height="24" rx="7" fill="#FFFFFF" stroke="#D7E0E4" strokeWidth="1.2" />
            <text x="259" y="38" textAnchor="middle" direction="ltr" unicodeBidi="bidi-override" fill="#16191D">
              k = 1.5
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (appId === 'spatial-vision-372') {
    const drawCube = (cx: number, cy: number, size = 22) => {
      const dx = size * 0.88;
      const dy = size * 0.48;
      const top = `${cx},${cy - size} ${cx + dx},${cy - size + dy} ${cx},${cy - size + dy * 2} ${cx - dx},${cy - size + dy}`;
      const left = `${cx - dx},${cy - size + dy} ${cx},${cy - size + dy * 2} ${cx},${cy + dy} ${cx - dx},${cy}`;
      const right = `${cx},${cy - size + dy * 2} ${cx + dx},${cy - size + dy} ${cx + dx},${cy} ${cx},${cy + dy}`;
      return (
        <g key={`${cx}-${cy}`} stroke="#16191D" strokeWidth="1.25" strokeLinejoin="round">
          <polygon points={top} fill="#E9EFF3" />
          <polygon points={left} fill="#175676" />
          <polygon points={right} fill="#2A7497" />
        </g>
      );
    };

    return (
      <div className={`${heightClass} plate-exam`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg">
          {/* Isometric base shadow */}
          <polygon
            points="108,144 176,112 108,80 40,112"
            fill="#C2592B"
            fillOpacity="0.09"
            stroke="#C2592B"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          {/* Back-to-front stacked cubes */}
          {drawCube(108, 102, 22)}
          {drawCube(108, 80, 22)}
          {drawCube(108, 58, 22)}
          {drawCube(89, 113, 22)}
          {drawCube(127, 113, 22)}
          {drawCube(127, 91, 22)}
          {drawCube(108, 124, 22)}

          {/* 2D number diagram companion on the right */}
          <g transform="translate(202, 46)">
            <rect x="0" y="0" width="84" height="84" rx="10" fill="#FFFFFF" stroke="#D5CEC2" strokeWidth="1.2" />
            {[
              [3, 2, 1],
              [1, 1, 0],
              [1, 0, 0],
            ].map((row, r) =>
              row.map((val, c) => (
                <g key={`${r}-${c}`} transform={`translate(${8 + c * 24}, ${8 + r * 24})`}>
                  <rect
                    width="20"
                    height="20"
                    rx="4"
                    fill={val === 0 ? '#F4F1EA' : val === 3 ? '#175676' : '#DCE8EE'}
                  />
                  <text
                    x="10"
                    y="14"
                    textAnchor="middle"
                    fontFamily="Rubik, sans-serif"
                    fontSize="11"
                    fontWeight="700"
                    fill={val === 3 ? '#FFFFFF' : val === 0 ? '#A0A7B0' : '#16191D'}
                  >
                    {val}
                  </text>
                </g>
              ))
            )}
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className={`${heightClass} plate-${theme}`} aria-hidden="true">
      <svg viewBox="0 0 320 170" className="plate-svg">
        <circle cx="160" cy="85" r="38" fill="none" stroke="#175676" strokeWidth="2.5" />
        <rect x="142" y="67" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#16191D" strokeWidth="2" />
      </svg>
    </div>
  );
}

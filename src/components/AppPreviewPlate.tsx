import type { PageTheme, PreviewKind } from '../types/catalog';

interface AppPreviewPlateProps {
  appId: string;
  theme: PageTheme;
  compact?: boolean;
  previewKind?: PreviewKind;
}

function drawIsoCube(cx: number, cy: number, size = 20, topFill = '#E9EFF3', leftFill = '#175676', rightFill = '#2A7497') {
  const dx = size * 0.88;
  const dy = size * 0.48;
  const top = `${cx},${cy - size} ${cx + dx},${cy - size + dy} ${cx},${cy - size + dy * 2} ${cx - dx},${cy - size + dy}`;
  const left = `${cx - dx},${cy - size + dy} ${cx},${cy - size + dy * 2} ${cx},${cy + dy} ${cx - dx},${cy}`;
  const right = `${cx},${cy - size + dy * 2} ${cx + dx},${cy - size + dy} ${cx + dx},${cy} ${cx},${cy + dy}`;
  return (
    <g key={`${cx}-${cy}`} stroke="#16191D" strokeWidth="1.25" strokeLinejoin="round">
      <polygon points={top} fill={topFill} />
      <polygon points={left} fill={leftFill} />
      <polygon points={right} fill={rightFill} />
    </g>
  );
}

const LTR_TEXT = {
  direction: 'ltr' as const,
  unicodeBidi: 'bidi-override' as const,
  fontFamily: 'Rubik, sans-serif',
};

/**
 * Handcrafted miniature visual plates representing each interactive lab's actual subject
 * in the VisionLearn Studio Paper & Ink palette.
 */
export function AppPreviewPlate({ appId, theme, compact = false, previewKind }: AppPreviewPlateProps) {
  const heightClass = compact ? 'preview-plate compact' : 'preview-plate';
  const kind: PreviewKind | undefined =
    previewKind ??
    (appId === 'vertical-multiplication'
      ? 'vertical-mult'
      : appId === 'triangle-similarity'
        ? 'triangle-similarity'
        : appId === 'spatial-vision-372'
          ? 'spatial-cubes-3d'
          : undefined);

  const plateTone = theme === 'exam' ? 'plate-exam' : theme === 'english' ? 'plate-english' : 'plate-math';

  if (kind === 'vertical-mult') {
    return (
      <div className={`${heightClass} plate-math`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="28" y1="32" x2="292" y2="32" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="62" x2="292" y2="62" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="92" x2="292" y2="92" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="122" x2="292" y2="122" stroke="#DCE5EA" strokeWidth="1" />
          <line x1="28" y1="152" x2="292" y2="152" stroke="#DCE5EA" strokeWidth="1" />
          <rect x="218" y="14" width="32" height="142" rx="8" fill="#175676" fillOpacity="0.08" />
          <circle cx="200" cy="18" r="9" fill="#C2592B" fillOpacity="0.14" />
          <text x="200" y="22" textAnchor="middle" fontFamily="Rubik, sans-serif" fontSize="11" fontWeight="700" fill="#C2592B">1</text>
          <g fontFamily="Rubik, sans-serif" fontWeight="700" fontSize="22" fill="#16191D">
            <text x="200" y="51" textAnchor="middle">2</text>
            <text x="234" y="51" textAnchor="middle" fill="#175676">4</text>
            <text x="166" y="79" textAnchor="middle" fill="#6E7681" fontSize="19">×</text>
            <text x="200" y="79" textAnchor="middle">1</text>
            <text x="234" y="79" textAnchor="middle" fill="#175676">3</text>
          </g>
          <line x1="152" y1="86" x2="250" y2="86" stroke="#16191D" strokeWidth="2" strokeLinecap="round" />
          <g fontFamily="Rubik, sans-serif" fontWeight="600" fontSize="19" fill="#434A54">
            <text x="200" y="106" textAnchor="middle">7</text>
            <text x="234" y="106" textAnchor="middle" fill="#175676">2</text>
            <text x="142" y="128" textAnchor="middle" fill="#6E7681" fontSize="16">+</text>
            <text x="166" y="128" textAnchor="middle">2</text>
            <text x="200" y="128" textAnchor="middle">4</text>
            <text x="234" y="128" textAnchor="middle" fill="#8C95A0">0</text>
          </g>
          <line x1="136" y1="134" x2="250" y2="134" stroke="#16191D" strokeWidth="2.2" strokeLinecap="round" />
          <g fontFamily="Rubik, sans-serif" fontWeight="800" fontSize="21" fill="#175676">
            <text x="166" y="156" textAnchor="middle">3</text>
            <text x="200" y="156" textAnchor="middle">1</text>
            <text x="234" y="156" textAnchor="middle">2</text>
          </g>
          <rect x="34" y="58" width="84" height="32" rx="8" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="76" y="78" textAnchor="middle" {...LTR_TEXT} fontSize="13" fontWeight="700" fill="#175676">
            3 × 4 = 12
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'triangle-similarity') {
    return (
      <div className={`${heightClass} plate-geometry`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <polygon points="44,132 122,132 72,68" fill="#FFFFFF" stroke="#16191D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 62,132 A 18,18 0 0 0 55,118" fill="none" stroke="#2A6F4E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 106,132 A 16,16 0 0 1 112,119" fill="none" stroke="#C2592B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="132" x2="122" y2="132" stroke="#175676" strokeWidth="3.2" strokeLinecap="round" />
          <text x="146" y="102" textAnchor="middle" fontFamily="Rubik, sans-serif" fontSize="24" fontWeight="700" fill="#6E7681">~</text>
          <polygon points="170,140 286,140 212,44" fill="#FFFFFF" stroke="#16191D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 192,140 A 22,22 0 0 0 183,123" fill="none" stroke="#2A6F4E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 265,140 A 21,21 0 0 1 273,123" fill="none" stroke="#C2592B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="170" y1="140" x2="286" y2="140" stroke="#175676" strokeWidth="3.2" strokeLinecap="round" />
          <g fontFamily="Rubik, sans-serif" fontSize="12" fontWeight="700">
            <text x="83" y="150" textAnchor="middle" fill="#175676">4</text>
            <text x="228" y="158" textAnchor="middle" fill="#175676">6</text>
            <rect x="230" y="22" width="58" height="24" rx="7" fill="#FFFFFF" stroke="#D7E0E4" strokeWidth="1.2" />
            <text x="259" y="38" textAnchor="middle" {...LTR_TEXT} fill="#16191D">k = 1.5</text>
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'spatial-cubes-3d') {
    return (
      <div className={`${heightClass} plate-exam`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg">
          <polygon points="108,144 176,112 108,80 40,112" fill="#C2592B" fillOpacity="0.09" stroke="#C2592B" strokeOpacity="0.28" strokeWidth="1.2" />
          {drawIsoCube(108, 102, 22)}
          {drawIsoCube(108, 80, 22)}
          {drawIsoCube(108, 58, 22)}
          {drawIsoCube(89, 113, 22)}
          {drawIsoCube(127, 113, 22)}
          {drawIsoCube(127, 91, 22)}
          {drawIsoCube(108, 124, 22)}
          <g transform="translate(202, 46)">
            <rect x="0" y="0" width="84" height="84" rx="10" fill="#FFFFFF" stroke="#D5CEC2" strokeWidth="1.2" />
            {[
              [3, 2, 1],
              [1, 1, 0],
              [1, 0, 0],
            ].map((row, r) =>
              row.map((val, c) => (
                <g key={`${r}-${c}`} transform={`translate(${8 + c * 24}, ${8 + r * 24})`}>
                  <rect width="20" height="20" rx="4" fill={val === 0 ? '#F4F1EA' : val === 3 ? '#175676' : '#DCE8EE'} />
                  <text x="10" y="14" textAnchor="middle" fontFamily="Rubik, sans-serif" fontSize="11" fontWeight="700" fill={val === 3 ? '#FFFFFF' : val === 0 ? '#A0A7B0' : '#16191D'}>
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

  if (kind === 'long-division') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <rect x="52" y="20" width="216" height="130" rx="12" fill="#FFFFFF" stroke="#D7E0E4" strokeWidth="1.3" />
          <text x="172" y="48" textAnchor="middle" {...LTR_TEXT} fontSize="18" fontWeight="800" fill="#175676">142</text>
          <path d="M 118 58 L 222 58 M 118 58 L 118 112" stroke="#16191D" strokeWidth="2.4" strokeLinecap="round" />
          <text x="92" y="82" textAnchor="middle" {...LTR_TEXT} fontSize="20" fontWeight="700" fill="#B84D24">3</text>
          <text x="172" y="82" textAnchor="middle" {...LTR_TEXT} fontSize="20" fontWeight="700" fill="#16191D">4 2 6</text>
          <text x="150" y="106" textAnchor="middle" {...LTR_TEXT} fontSize="16" fontWeight="600" fill="#666E78">-3</text>
          <line x1="132" y1="112" x2="188" y2="112" stroke="#8C95A0" strokeWidth="1.5" />
          <text x="160" y="132" textAnchor="middle" {...LTR_TEXT} fontSize="16" fontWeight="700" fill="#236647">12 → 0</text>
          <rect x="208" y="96" width="44" height="22" rx="6" fill="#E8F3ED" />
          <text x="230" y="111" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#236647">R = 0</text>
        </svg>
      </div>
    );
  }

  if (kind === 'number-tree') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g stroke="#16191D" strokeWidth="1.8">
            <line x1="160" y1="44" x2="108" y2="88" />
            <line x1="160" y1="44" x2="212" y2="88" />
            <line x1="212" y1="88" x2="176" y2="132" />
            <line x1="212" y1="88" x2="248" y2="132" />
          </g>
          <circle cx="160" cy="40" r="20" fill="#FFFFFF" stroke="#175676" strokeWidth="2.2" />
          <text x="160" y="45" textAnchor="middle" {...LTR_TEXT} fontSize="15" fontWeight="800" fill="#16191D">36</text>
          <circle cx="108" cy="90" r="18" fill="#E8F3ED" stroke="#236647" strokeWidth="2" />
          <text x="108" y="95" textAnchor="middle" {...LTR_TEXT} fontSize="14" fontWeight="800" fill="#236647">3</text>
          <circle cx="212" cy="90" r="18" fill="#FFFFFF" stroke="#175676" strokeWidth="2" />
          <text x="212" y="95" textAnchor="middle" {...LTR_TEXT} fontSize="14" fontWeight="700" fill="#16191D">12</text>
          <circle cx="176" cy="134" r="16" fill="#E8F3ED" stroke="#236647" strokeWidth="2" />
          <text x="176" y="139" textAnchor="middle" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#236647">3</text>
          <circle cx="248" cy="134" r="16" fill="#F9EDE7" stroke="#B84D24" strokeWidth="2" />
          <text x="248" y="139" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#B84D24">2²</text>
          <rect x="28" y="118" width="90" height="28" rx="8" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="73" y="137" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#175676">2² × 3²</text>
        </svg>
      </div>
    );
  }

  if (kind === 'fractions' || kind === 'fraction-ops') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g transform="translate(36, 40)">
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={i * 42} y="0" width="40" height="34" rx="5" fill={i < 3 ? '#175676' : '#FFFFFF'} stroke="#16191D" strokeWidth="1.5" />
            ))}
            <text x="188" y="23" {...LTR_TEXT} fontSize="18" fontWeight="800" fill="#175676">3/4</text>
          </g>
          <g transform="translate(36, 94)">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={i * 21} y="0" width="19" height="34" rx="4" fill={i < 6 ? (kind === 'fraction-ops' ? '#B84D24' : '#2A7497') : '#FFFFFF'} stroke="#16191D" strokeWidth="1.3" />
            ))}
            <text x="188" y="23" {...LTR_TEXT} fontSize="18" fontWeight="800" fill={kind === 'fraction-ops' ? '#B84D24' : '#2A7497'}>
              {kind === 'fraction-ops' ? '1/2 + 1/4' : '6/8'}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'decimals') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g transform="translate(38, 30)">
            {Array.from({ length: 10 }).map((_, c) =>
              Array.from({ length: 5 }).map((__, r) => {
                const filled = c * 5 + r < 24;
                return (
                  <rect key={`${c}-${r}`} x={c * 14} y={r * 14} width="12" height="12" rx="2" fill={filled ? '#175676' : '#FFFFFF'} stroke="#D5DFE5" strokeWidth="1" />
                );
              })
            )}
          </g>
          <rect x="196" y="42" width="90" height="44" rx="10" fill="#FFFFFF" stroke="#175676" strokeWidth="1.6" />
          <text x="241" y="70" textAnchor="middle" {...LTR_TEXT} fontSize="22" fontWeight="800" fill="#175676">0.48</text>
          <line x1="40" y1="130" x2="280" y2="130" stroke="#16191D" strokeWidth="2.2" />
          {[0, 0.25, 0.5, 0.75, 1].map((v, i) => (
            <g key={v} transform={`translate(${40 + i * 60}, 130)`}>
              <line y1="-6" y2="6" stroke="#16191D" strokeWidth="1.8" />
              <text y="22" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="600" fill="#434A54">{v}</text>
            </g>
          ))}
          <circle cx="155" cy="130" r="6" fill="#B84D24" />
        </svg>
      </div>
    );
  }

  if (kind === 'percentages-ratio') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g transform="translate(36, 26)">
            {Array.from({ length: 10 }).map((_, r) =>
              Array.from({ length: 10 }).map((__, c) => {
                const idx = r * 10 + c;
                return (
                  <rect key={idx} x={c * 11.5} y={r * 11.5} width="10" height="10" rx="2" fill={idx < 35 ? '#175676' : '#E8E3D9'} />
                );
              })
            )}
          </g>
          <rect x="174" y="42" width="110" height="36" rx="9" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="229" y="66" textAnchor="middle" {...LTR_TEXT} fontSize="19" fontWeight="800" fill="#175676">35% = 7:20</text>
          <rect x="174" y="96" width="110" height="16" rx="8" fill="#EFECE4" />
          <rect x="174" y="96" width="38.5" height="16" rx="8" fill="#B84D24" />
          <text x="229" y="132" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#434A54">0.35 × 200 = 70</text>
        </svg>
      </div>
    );
  }

  if (kind === 'data-stats') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="42" y1="138" x2="278" y2="138" stroke="#16191D" strokeWidth="2" />
          {[
            { x: 58, h: 48, f: '#2A7497' },
            { x: 102, h: 92, f: '#175676' },
            { x: 146, h: 66, f: '#2A7497' },
            { x: 190, h: 108, f: '#175676' },
            { x: 234, h: 60, f: '#2A7497' },
          ].map((b) => (
            <rect key={b.x} x={b.x} y={138 - b.h} width="28" height={b.h} rx="5" fill={b.f} />
          ))}
          <line x1="42" y1="64" x2="278" y2="64" stroke="#B84D24" strokeWidth="2.4" strokeDasharray="6 4" />
          <rect x="218" y="24" width="60" height="24" rx="7" fill="#FFFFFF" stroke="#E7B9A4" strokeWidth="1.2" />
          <text x="248" y="40" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">x̄ = 7.4</text>
        </svg>
      </div>
    );
  }

  if (kind === 'probability-tree') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g stroke="#16191D" strokeWidth="1.9" strokeLinecap="round">
            <line x1="48" y1="85" x2="140" y2="46" stroke="#175676" />
            <line x1="48" y1="85" x2="140" y2="124" />
            <line x1="140" y1="46" x2="240" y2="28" stroke="#175676" />
            <line x1="140" y1="46" x2="240" y2="66" />
            <line x1="140" y1="124" x2="240" y2="104" />
            <line x1="140" y1="124" x2="240" y2="142" />
          </g>
          <circle cx="48" cy="85" r="7" fill="#16191D" />
          <circle cx="140" cy="46" r="7" fill="#175676" />
          <circle cx="140" cy="124" r="7" fill="#666E78" />
          {[28, 66, 104, 142].map((y, i) => (
            <circle key={y} cx="240" cy={y} r="6" fill={i === 0 ? '#B84D24' : '#FFFFFF'} stroke="#16191D" strokeWidth="1.8" />
          ))}
          <text x="86" y="54" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#175676">0.6</text>
          <text x="86" y="120" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#666E78">0.4</text>
          <text x="190" y="29" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#175676">0.7</text>
          <text x="275" y="33" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#B84D24">0.42</text>
        </svg>
      </div>
    );
  }

  if (kind === 'normal-curve') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <path d="M 30 134 C 75 134, 98 118, 118 76 C 134 42, 147 28, 160 28 C 173 28, 186 42, 202 76 C 222 118, 245 134, 290 134 Z" fill="#EAF1F5" />
          <path d="M 118 134 L 118 76 C 134 42, 147 28, 160 28 C 173 28, 186 42, 202 76 L 202 134 Z" fill="#175676" fillOpacity="0.28" />
          <path d="M 30 134 C 75 134, 98 118, 118 76 C 134 42, 147 28, 160 28 C 173 28, 186 42, 202 76 C 222 118, 245 134, 290 134" fill="none" stroke="#175676" strokeWidth="2.6" />
          <line x1="26" y1="134" x2="294" y2="134" stroke="#16191D" strokeWidth="2" />
          <line x1="160" y1="26" x2="160" y2="134" stroke="#B84D24" strokeWidth="1.8" strokeDasharray="4 4" />
          <text x="160" y="152" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#B84D24">μ</text>
          <text x="118" y="152" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="600" fill="#434A54">-σ</text>
          <text x="202" y="152" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="600" fill="#434A54">+σ</text>
          <text x="160" y="88" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#175676">68%</text>
        </svg>
      </div>
    );
  }

  if (kind === 'regression-scatter') {
    const pts = [[62, 122], [84, 108], [106, 102], [126, 86], [150, 92], [176, 68], [198, 72], [224, 52], [248, 42]];
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="42" y1="140" x2="280" y2="140" stroke="#16191D" strokeWidth="2" />
          <line x1="42" y1="24" x2="42" y2="140" stroke="#16191D" strokeWidth="2" />
          <line x1="54" y1="126" x2="262" y2="34" stroke="#B84D24" strokeWidth="2.4" />
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#175676" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          <rect x="64" y="24" width="76" height="24" rx="7" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="102" y="40" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">r = 0.94</text>
        </svg>
      </div>
    );
  }

  if (kind === 'angles-polygons') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="44" y1="54" x2="276" y2="54" stroke="#16191D" strokeWidth="2.2" />
          <line x1="44" y1="118" x2="276" y2="118" stroke="#16191D" strokeWidth="2.2" />
          <line x1="104" y1="148" x2="216" y2="22" stroke="#175676" strokeWidth="2.6" />
          <path d="M 188 54 A 20 20 0 0 0 174 40" fill="none" stroke="#B84D24" strokeWidth="2.5" />
          <path d="M 131 118 A 20 20 0 0 1 145 104" fill="none" stroke="#236647" strokeWidth="2.5" />
          <text x="160" y="42" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">α</text>
          <text x="148" y="138" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#236647">β</text>
        </svg>
      </div>
    );
  }

  if (kind === 'heights-area') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <polygon points="78,136 244,136 212,42 110,42" fill="#EAF1F5" stroke="#16191D" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="110" y1="42" x2="110" y2="136" stroke="#B84D24" strokeWidth="2.4" strokeDasharray="5 4" />
          <rect x="110" y="124" width="12" height="12" fill="none" stroke="#B84D24" strokeWidth="1.8" />
          <text x="95" y="92" textAnchor="middle" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#B84D24">h</text>
          <text x="161" y="156" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#175676">S = a × h</text>
        </svg>
      </div>
    );
  }

  if (kind === 'circle-geometry') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <circle cx="152" cy="86" r="56" fill="#FFFFFF" stroke="#16191D" strokeWidth="2.2" />
          <line x1="152" y1="86" x2="208" y2="86" stroke="#B84D24" strokeWidth="2.4" />
          <polygon points="152,30 103,114 201,114" fill="#EAF1F5" fillOpacity="0.65" stroke="#175676" strokeWidth="2" />
          <line x1="208" y1="24" x2="208" y2="148" stroke="#236647" strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="152" cy="86" r="3.5" fill="#16191D" />
          <circle cx="208" cy="86" r="4" fill="#236647" />
          <text x="180" y="79" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">r</text>
          <text x="242" y="88" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#236647">πr²</text>
        </svg>
      </div>
    );
  }

  if (kind === 'trig-unit') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="56" y1="86" x2="204" y2="86" stroke="#9AA3AD" strokeWidth="1.4" />
          <line x1="130" y1="18" x2="130" y2="152" stroke="#9AA3AD" strokeWidth="1.4" />
          <circle cx="130" cy="86" r="54" fill="#FFFFFF" stroke="#16191D" strokeWidth="2" />
          <line x1="130" y1="86" x2="174" y2="54" stroke="#175676" strokeWidth="2.8" />
          <line x1="174" y1="54" x2="174" y2="86" stroke="#B84D24" strokeWidth="2.6" />
          <line x1="130" y1="86" x2="174" y2="86" stroke="#236647" strokeWidth="2.6" />
          <circle cx="174" cy="54" r="4.5" fill="#175676" />
          <text x="234" y="64" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">sin(α)</text>
          <text x="234" y="86" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#236647">cos(α)</text>
          <text x="234" y="108" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#175676">R = 1</text>
        </svg>
      </div>
    );
  }

  if (kind === 'solids-3d') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g stroke="#16191D" strokeWidth="1.8" strokeLinejoin="round">
            <polygon points="82,66 146,46 196,66 132,88" fill="#E7EFF3" />
            <polygon points="82,66 132,88 132,140 82,118" fill="#175676" />
            <polygon points="132,88 196,66 196,118 132,140" fill="#2A7497" />
          </g>
          <line x1="132" y1="88" x2="146" y2="46" stroke="#F9EDE7" strokeWidth="1.4" strokeDasharray="3 3" />
          <g stroke="#16191D" strokeWidth="1.6" strokeLinejoin="round" fill="none">
            <polygon points="222,126 276,126 254,40" fill="#F9EDE7" fillOpacity="0.6" />
            <line x1="254" y1="40" x2="254" y2="126" stroke="#B84D24" strokeDasharray="4 3" />
            <ellipse cx="249" cy="126" rx="27" ry="8" fill="#EAF1F5" stroke="#175676" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'vectors-3d') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <g stroke="#16191D" strokeWidth="1.5" strokeDasharray="4 3" fill="none">
            <polygon points="94,118 164,136 226,110 156,92" />
            <polygon points="94,54 164,72 226,46 156,28" />
            <line x1="94" y1="118" x2="94" y2="54" />
            <line x1="164" y1="136" x2="164" y2="72" />
            <line x1="226" y1="110" x2="226" y2="46" />
            <line x1="156" y1="92" x2="156" y2="28" />
          </g>
          <line x1="94" y1="118" x2="226" y2="46" stroke="#B84D24" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="226,46 212,48 218,58" fill="#B84D24" />
          <line x1="94" y1="118" x2="164" y2="136" stroke="#175676" strokeWidth="2.8" />
          <line x1="94" y1="118" x2="94" y2="54" stroke="#236647" strokeWidth="2.8" />
          <text x="166" y="70" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#B84D24">u + v + w</text>
        </svg>
      </div>
    );
  }

  if (kind === 'planes-3d') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <polygon points="56,120 184,138 264,88 136,70" fill="#175676" fillOpacity="0.16" stroke="#175676" strokeWidth="2" />
          <line x1="160" y1="104" x2="160" y2="28" stroke="#B84D24" strokeWidth="3" strokeLinecap="round" />
          <polygon points="160,24 154,37 166,37" fill="#B84D24" />
          <rect x="160" y="92" width="11" height="11" fill="none" stroke="#B84D24" strokeWidth="1.6" />
          <line x1="102" y1="112" x2="218" y2="44" stroke="#236647" strokeWidth="2.5" strokeLinecap="round" />
          <text x="176" y="42" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#B84D24">n⃗</text>
          <text x="234" y="54" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#236647">ℓ</text>
        </svg>
      </div>
    );
  }

  if (kind === 'number-line') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="28" y1="98" x2="292" y2="98" stroke="#16191D" strokeWidth="2.4" />
          {[-4, -2, 0, 2, 4].map((n, i) => (
            <g key={n} transform={`translate(${54 + i * 53}, 98)`}>
              <line y1="-7" y2="7" stroke="#16191D" strokeWidth="2" />
              <text y="24" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill={n === 0 ? '#B84D24' : '#434A54'}>{n}</text>
            </g>
          ))}
          <path d="M 107 90 Q 160 32 213 90" fill="none" stroke="#175676" strokeWidth="2.6" />
          <polygon points="213,90 202,84 209,77" fill="#175676" />
          <rect x="136" y="34" width="48" height="22" rx="6" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="160" y="49" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#175676">+4</text>
        </svg>
      </div>
    );
  }

  if (kind === 'equations-balance') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <polygon points="160,96 142,138 178,138" fill="#16191D" />
          <line x1="68" y1="96" x2="252" y2="96" stroke="#16191D" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="64" y="60" width="60" height="32" rx="7" fill="#175676" />
          <text x="94" y="81" textAnchor="middle" {...LTR_TEXT} fontSize="14" fontWeight="700" fill="#FFFFFF">2x + 3</text>
          <rect x="196" y="60" width="60" height="32" rx="7" fill="#B84D24" />
          <text x="226" y="81" textAnchor="middle" {...LTR_TEXT} fontSize="14" fontWeight="700" fill="#FFFFFF">11</text>
          <text x="160" y="42" textAnchor="middle" {...LTR_TEXT} fontSize="14" fontWeight="800" fill="#236647">x = 4</text>
        </svg>
      </div>
    );
  }

  if (kind === 'linear-graph' || kind === 'linear-systems') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="96" x2="284" y2="96" stroke="#9AA3AD" strokeWidth="1.6" />
          <line x1="126" y1="18" x2="126" y2="152" stroke="#9AA3AD" strokeWidth="1.6" />
          <line x1="56" y1="138" x2="262" y2="30" stroke="#175676" strokeWidth="2.8" />
          {kind === 'linear-systems' && (
            <>
              <line x1="56" y1="42" x2="262" y2="132" stroke="#B84D24" strokeWidth="2.8" />
              <circle cx="177" cy="75" r="6" fill="#236647" stroke="#FFFFFF" strokeWidth="1.5" />
            </>
          )}
          {kind === 'linear-graph' && (
            <circle cx="126" cy="101" r="5" fill="#B84D24" />
          )}
          <rect x="190" y="114" width="84" height="24" rx="7" fill="#FFFFFF" stroke="#D5DFE5" strokeWidth="1.2" />
          <text x="232" y="130" textAnchor="middle" {...LTR_TEXT} fontSize="11.5" fontWeight="700" fill="#175676">y = mx + b</text>
        </svg>
      </div>
    );
  }

  if (kind === 'parabola-graph') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="112" x2="284" y2="112" stroke="#9AA3AD" strokeWidth="1.6" />
          <line x1="160" y1="18" x2="160" y2="152" stroke="#9AA3AD" strokeWidth="1.6" />
          <path d="M 78 30 Q 160 220 242 30" fill="none" stroke="#175676" strokeWidth="3" strokeLinecap="round" />
          <circle cx="160" cy="125" r="5.5" fill="#B84D24" />
          <circle cx="111" cy="112" r="4.5" fill="#236647" />
          <circle cx="209" cy="112" r="4.5" fill="#236647" />
          <text x="242" y="142" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#B84D24">Δ ≥ 0</text>
        </svg>
      </div>
    );
  }

  if (kind === 'linear-prog') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="46" y1="138" x2="282" y2="138" stroke="#16191D" strokeWidth="2" />
          <line x1="46" y1="22" x2="46" y2="138" stroke="#16191D" strokeWidth="2" />
          <polygon points="46,138 46,66 128,46 198,86 198,138" fill="#175676" fillOpacity="0.22" stroke="#175676" strokeWidth="2" />
          <line x1="88" y1="28" x2="254" y2="130" stroke="#B84D24" strokeWidth="2.4" strokeDasharray="6 4" />
          <circle cx="128" cy="46" r="5.5" fill="#B84D24" />
          <text x="160" y="34" {...LTR_TEXT} fontSize="11.5" fontWeight="800" fill="#B84D24">MAX</text>
        </svg>
      </div>
    );
  }

  if (kind === 'conics-locus') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="85" x2="284" y2="85" stroke="#9AA3AD" strokeWidth="1.4" />
          <line x1="160" y1="20" x2="160" y2="150" stroke="#9AA3AD" strokeWidth="1.4" />
          <ellipse cx="160" cy="85" rx="92" ry="48" fill="#EAF1F5" fillOpacity="0.55" stroke="#175676" strokeWidth="2.6" />
          <circle cx="88" cy="85" r="4.5" fill="#B84D24" />
          <circle cx="232" cy="85" r="4.5" fill="#B84D24" />
          <circle cx="204" cy="43" r="4.5" fill="#236647" />
          <line x1="88" y1="85" x2="204" y2="43" stroke="#B84D24" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="232" y1="85" x2="204" y2="43" stroke="#B84D24" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="88" y="103" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#B84D24">F₁</text>
          <text x="232" y="103" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#B84D24">F₂</text>
        </svg>
      </div>
    );
  }

  if (kind === 'complex-gauss') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="56" y1="85" x2="264" y2="85" stroke="#9AA3AD" strokeWidth="1.5" />
          <line x1="160" y1="18" x2="160" y2="152" stroke="#9AA3AD" strokeWidth="1.5" />
          <circle cx="160" cy="85" r="52" fill="none" stroke="#175676" strokeWidth="1.6" strokeDasharray="4 4" />
          <polygon points="212,85 160,33 108,85 160,137" fill="#175676" fillOpacity="0.14" stroke="#175676" strokeWidth="2.2" />
          {[[212, 85], [160, 33], [108, 85], [160, 137]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#B84D24" />
          ))}
          <text x="252" y="76" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#434A54">Re</text>
          <text x="172" y="28" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#434A54">Im</text>
        </svg>
      </div>
    );
  }

  if (kind === 'calculus-tangent') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="114" x2="284" y2="114" stroke="#9AA3AD" strokeWidth="1.5" />
          <path d="M 48 134 C 96 18, 160 18, 186 84 C 210 144, 242 132, 274 34" fill="none" stroke="#175676" strokeWidth="2.8" />
          <line x1="68" y1="54" x2="188" y2="30" stroke="#B84D24" strokeWidth="2.4" />
          <circle cx="128" cy="42" r="5.5" fill="#B84D24" />
          <text x="236" y="42" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#B84D24">f'(x)</text>
        </svg>
      </div>
    );
  }

  if (kind === 'calculus-asymptote') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="90" x2="284" y2="90" stroke="#B84D24" strokeWidth="1.7" strokeDasharray="5 4" />
          <line x1="160" y1="18" x2="160" y2="152" stroke="#B84D24" strokeWidth="1.7" strokeDasharray="5 4" />
          <path d="M 42 104 Q 142 106 148 152" fill="none" stroke="#175676" strokeWidth="2.8" />
          <path d="M 172 18 Q 178 72 278 76" fill="none" stroke="#175676" strokeWidth="2.8" />
          <circle cx="220" cy="68" r="5.5" fill="#FFFFFF" stroke="#B84D24" strokeWidth="2.2" />
          <text x="236" y="54" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#B84D24">hole</text>
        </svg>
      </div>
    );
  }

  if (kind === 'calculus-area') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="34" y1="128" x2="286" y2="128" stroke="#16191D" strokeWidth="2" />
          <path d="M 86 128 L 86 78 C 122 22, 198 22, 234 94 L 234 128 Z" fill="#175676" fillOpacity="0.24" />
          <path d="M 46 138 C 94 26, 198 18, 272 126" fill="none" stroke="#175676" strokeWidth="2.8" />
          <line x1="86" y1="78" x2="86" y2="128" stroke="#B84D24" strokeWidth="2" />
          <line x1="234" y1="94" x2="234" y2="128" stroke="#B84D24" strokeWidth="2" />
          <text x="160" y="96" textAnchor="middle" {...LTR_TEXT} fontSize="16" fontWeight="800" fill="#175676">∫ f(x) dx</text>
        </svg>
      </div>
    );
  }

  if (kind === 'calculus-exp-ln') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="36" y1="124" x2="284" y2="124" stroke="#9AA3AD" strokeWidth="1.5" />
          <line x1="112" y1="20" x2="112" y2="148" stroke="#9AA3AD" strokeWidth="1.5" />
          <path d="M 40 120 C 120 118, 176 106, 238 26" fill="none" stroke="#B84D24" strokeWidth="2.8" />
          <path d="M 122 146 C 128 96, 168 62, 274 44" fill="none" stroke="#175676" strokeWidth="2.6" strokeDasharray="6 4" />
          <text x="252" y="34" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#B84D24">eˣ</text>
          <text x="252" y="72" {...LTR_TEXT} fontSize="12" fontWeight="800" fill="#175676">ln(x)</text>
        </svg>
      </div>
    );
  }

  if (kind === 'calculus-trig') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <line x1="32" y1="86" x2="288" y2="86" stroke="#9AA3AD" strokeWidth="1.5" />
          <path d="M 40 86 Q 76 20 112 86 T 184 86 T 256 86" fill="none" stroke="#175676" strokeWidth="2.8" />
          <circle cx="76" cy="53" r="5" fill="#B84D24" />
          <circle cx="148" cy="119" r="5" fill="#B84D24" />
          <circle cx="220" cy="53" r="5" fill="#B84D24" />
          <text x="266" y="42" textAnchor="middle" {...LTR_TEXT} fontSize="11" fontWeight="700" fill="#175676">sin(x)</text>
        </svg>
      </div>
    );
  }

  if (kind === 'optimization-box') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          <path d="M 46 138 Q 160 -20 274 138" fill="none" stroke="#175676" strokeWidth="2.4" />
          <rect x="108" y="78" width="104" height="60" fill="#B84D24" fillOpacity="0.16" stroke="#B84D24" strokeWidth="2.2" />
          <line x1="36" y1="138" x2="284" y2="138" stroke="#16191D" strokeWidth="2" />
          <text x="160" y="114" textAnchor="middle" {...LTR_TEXT} fontSize="13" fontWeight="800" fill="#B84D24">S max</text>
        </svg>
      </div>
    );
  }

  if (kind === 'sequences-domino') {
    return (
      <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
        <svg viewBox="0 0 320 170" className="plate-svg" direction="ltr">
          {[
            { x: 46, h: 28 },
            { x: 88, h: 46 },
            { x: 130, h: 64 },
            { x: 172, h: 82 },
            { x: 214, h: 100 },
          ].map((b, i) => (
            <rect key={b.x} x={b.x} y={134 - b.h} width="26" height={b.h} rx="5" fill={i === 4 ? '#B84D24' : '#175676'} fillOpacity={0.35 + i * 0.16} stroke="#16191D" strokeWidth="1.2" />
          ))}
          <text x="160" y="156" textAnchor="middle" {...LTR_TEXT} fontSize="12" fontWeight="700" fill="#175676">a₁, a₂, a₃, … , aₙ</text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`${heightClass} ${plateTone}`} aria-hidden="true">
      <svg viewBox="0 0 320 170" className="plate-svg">
        <circle cx="160" cy="85" r="38" fill="none" stroke="#175676" strokeWidth="2.5" />
        <rect x="142" y="67" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#16191D" strokeWidth="2" />
      </svg>
    </div>
  );
}

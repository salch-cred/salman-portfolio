/** Two-ink, scalable coastal print. Decorative only; no client runtime. */
export default function Coast() {
  return (
    <svg className="coast" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ripples" width="128" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 6 Q32 -3 64 6 T128 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </pattern>
        <pattern id="hatch" width="5" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
          <path d="M0 0V6" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        {[0, 1, 2, 3].map(i => (
          <path key={i} transform={`translate(${300+i*49} ${102-(i%3)*24}) scale(${1-i*.13})`}
            d="M-18 -6Q-4 -6 0 4Q4 -7 17 -9" />
        ))}
      </g>
      <path fill="url(#hatch)" d="M0 128Q48 117 95 158T190 184Q246 146 302 174T495 235H0Z M1440 108Q1400 112 1330 165T1190 179Q1140 166 1060 208L925 235H1440Z" />
      <path fill="currentColor" d="M0 164Q50 173 121 206T271 201Q330 190 416 235H0Z M1440 151Q1402 142 1320 194T1120 235H1440Z" />
      <path fill="url(#ripples)" d="M0 235H1440V460H0Z" />
      <path stroke="currentColor" strokeWidth="2" d="M0 235H1440" />
      <g transform="translate(1068 222)" fill="currentColor">
        <path d="M-28 0H27L18 8H-18Z M-2 -54V-4H-25Z M2 -40L21 -4H2Z" />
      </g>
    </svg>
  );
}

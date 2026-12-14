// Хөвж буй өхөөрхөн кофены аяга + уур + кофены үр (өөрөө зурсан SVG)
export default function CoffeeArt() {
  return (
    <svg
      className="coffee-art"
      viewBox="0 0 400 480"
      role="img"
      aria-label="Инээмсэглэсэн кофены аяга, дээрээс нь уур савсаж, хажууд нь цаасан аяга хөвж байна"
    >
      {/* сүүдэр */}
      <ellipse className="art-shadow" cx="200" cy="452" rx="110" ry="12" />

      {/* хөвж буй кофены үрнүүд */}
      <g className="float-bean b1"><Bean x={70} y={110} r={-25} /></g>
      <g className="float-bean b2"><Bean x={345} y={300} r={30} /></g>
      <g className="float-bean b3"><Bean x={60} y={330} r={15} /></g>

      {/* цаасан аяга (баруун дээд) */}
      <g transform="translate(310 110) rotate(14)">
        <g className="float-slow">
          <path d="M-46 -14 Q0 -38 46 -14 Z" fill="#3f3f3f" />
          <rect x="-48" y="-16" width="96" height="14" rx="6" fill="#525252" />
          <path d="M-40 -2 L40 -2 L31 112 Q30 118 24 118 L-24 118 Q-30 118 -31 112 Z" fill="#fafafa" />
          <path d="M22 -2 L40 -2 L31 112 Q30 118 24 118 L18 118 Q26 100 26 80 Z" fill="#e5e5e5" />
          <path d="M-37 32 L37 32 L34 72 L-34 72 Z" fill="#171717" />
          <text x="0" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fafafa" fontFamily="Inter, sans-serif">SWE334</text>
        </g>
      </g>

      {/* гол аяга */}
      <g className="float">
        {/* уур */}
        <g fill="none" stroke="#fafafa" strokeWidth="6" strokeLinecap="round">
          <path className="steam s1" d="M172 220 C160 200 184 188 172 166 C162 148 182 138 172 118" />
          <path className="steam s2" d="M200 214 C188 194 212 182 200 160 C190 142 210 132 200 110" />
          <path className="steam s3" d="M228 220 C216 200 240 188 228 166 C218 148 238 138 228 118" />
        </g>

        {/* таваг */}
        <ellipse cx="200" cy="402" rx="124" ry="24" fill="#d4d4d4" />
        <ellipse cx="200" cy="398" rx="118" ry="20" fill="#fafafa" />
        <ellipse cx="200" cy="398" rx="70" ry="11" fill="#e5e5e5" />

        {/* бариул */}
        <path d="M276 278 C336 270 338 352 268 352" fill="none" stroke="#fafafa" strokeWidth="18" strokeLinecap="round" />
        <path d="M276 278 C336 270 338 352 268 352" fill="none" stroke="#e5e5e5" strokeWidth="6" strokeLinecap="round" opacity=".7" />

        {/* их бие */}
        <path d="M118 252 L282 252 L270 372 Q267 396 244 396 L156 396 Q133 396 130 372 Z" fill="#fafafa" />
        <path d="M250 252 L282 252 L270 372 Q267 396 244 396 L236 396 Q256 380 258 356 Z" fill="#e5e5e5" />

        {/* ирмэг + кофе */}
        <ellipse cx="200" cy="252" rx="82" ry="19" fill="#fafafa" stroke="#e5e5e5" strokeWidth="3" />
        <ellipse cx="200" cy="255" rx="71" ry="13" fill="#5b3418" />
        <ellipse cx="200" cy="255" rx="62" ry="10" fill="#7a4a26" />
        {/* латте зүрх */}
        <path
          d="M200 266 C184 258 180 250 188 246 C194 243 198 247 200 250 C202 247 206 243 212 246 C220 250 216 258 200 266 Z"
          fill="#f1dfc6"
          transform="translate(200 256) scale(1 .55) translate(-200 -256)"
        />

        {/* царай */}
        <ellipse cx="178" cy="318" rx="6" ry="8" fill="#0a0a0a" />
        <ellipse cx="222" cy="318" rx="6" ry="8" fill="#0a0a0a" />
        <circle cx="180" cy="315" r="2" fill="#fff" />
        <circle cx="224" cy="315" r="2" fill="#fff" />
        <path d="M190 336 Q200 346 210 336" fill="none" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="160" cy="336" rx="10" ry="6" fill="#f9b4b4" opacity=".8" />
        <ellipse cx="240" cy="336" rx="10" ry="6" fill="#f9b4b4" opacity=".8" />
      </g>
    </svg>
  );
}

function Bean({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse rx="14" ry="20" fill="#7a4a26" />
      <path d="M0 -17 C-6 -6 6 6 0 17" fill="none" stroke="#3b2210" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

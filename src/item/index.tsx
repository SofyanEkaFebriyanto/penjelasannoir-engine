import React from "react";

/**
 * ITEM / PROP — benda-benda flat-vector digambar pakai kode SVG,
 * style sama dengan karakter dan latar. Kanvas 400x400, benda di tengah.
 * Daftarnya diambil dari kebutuhan naskah inflasi (uang, dompet,
 * keranjang, beras, roti, emas, dll).
 *
 *   <Item id="uang" width={300} />
 */

const hl = (cx: number, cy: number, rx: number, ry: number, o = 0.25) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" opacity={o} />
);
const bayangan = (
  <ellipse cx={200} cy={348} rx={110} ry={16} fill="#000000" opacity={0.1} />
);

const uang = (
  <>
    {bayangan}
    <g transform="rotate(-8 200 200)">
      <rect x={52} y={128} width={296} height={150} rx={14} fill="#D64545" />
      <rect x={52} y={128} width={296} height={34} rx={14} fill="#FFFFFF" opacity={0.18} />
      <rect x={70} y={146} width={260} height={114} rx={10} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.55} />
      <circle cx={200} cy={203} r={44} fill="#F7C8C8" />
      <circle cx={200} cy={192} r={17} fill="#B55F3C" />
      <path d="M 172 238 Q 200 214 228 238 L 228 247 L 172 247 Z" fill="#8A4B3A" />
      <text x={88} y={176} fontFamily="sans-serif" fontWeight="bold" fontSize={30} fill="#FFFFFF">100</text>
      <text x={268} y={252} fontFamily="sans-serif" fontWeight="bold" fontSize={30} fill="#FFFFFF">100</text>
    </g>
  </>
);

const dompet = (
  <>
    {bayangan}
    <rect x={92} y={86} width={216} height={66} rx={12} fill="#D64545" transform="rotate(-6 200 119)" />
    <rect x={64} y={140} width={272} height={176} rx={26} fill="#8A5A3B" />
    <rect x={64} y={140} width={272} height={40} rx={20} fill="#FFFFFF" opacity={0.16} />
    <rect x={64} y={292} width={272} height={24} rx={12} fill="#000000" opacity={0.12} />
    <rect x={228} y={196} width={108} height={64} rx={16} fill="#A96A44" />
    <circle cx={262} cy={228} r={13} fill="#FFD93B" />
    {hl(130, 176, 44, 13, 0.2)}
  </>
);

const keranjang = (
  <>
    {bayangan}
    <path d="M 118 158 Q 200 66 282 158" stroke="#6E767F" strokeWidth={15} fill="none" strokeLinecap="round" />
    <rect x={178} y={92} width={44} height={64} rx={10} fill="#F2C531" transform="rotate(10 200 124)" />
    <circle cx={142} cy={140} r={30} fill="#E05252" />
    <circle cx={262} cy={138} r={28} fill="#7AC74F" />
    <path d="M 84 168 L 316 168 L 292 330 Q 290 348 270 348 L 130 348 Q 110 348 108 330 Z" fill="#5B8DBF" />
    <path d="M 84 168 L 316 168 L 308 224 L 92 224 Z" fill="#FFFFFF" opacity={0.16} />
    {[140, 182, 224, 264].map((x) => (
      <rect key={x} x={x} y={238} width={18} height={86} rx={9} fill="#000000" opacity={0.14} />
    ))}
    <rect x={76} y={152} width={248} height={30} rx={15} fill="#3E6E9E" />
  </>
);

const tasBelanja = (
  <>
    {bayangan}
    <path d="M 148 128 Q 200 62 252 128" stroke="#B55F3C" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M 104 128 L 296 128 L 282 336 Q 280 352 262 352 L 138 352 Q 120 352 118 336 Z" fill="#F2C531" />
    <path d="M 104 128 L 296 128 L 292 196 L 108 196 Z" fill="#FFFFFF" opacity={0.2} />
    <circle cx={200} cy={252} r={42} fill="#FFFFFF" opacity={0.85} />
    <path d="M 176 252 L 194 270 L 228 232" stroke="#7AC74F" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const struk = (
  <>
    {bayangan}
    <path d="M 128 60 L 272 60 L 272 320 L 252 302 L 232 320 L 212 302 L 192 320 L 172 302 L 152 320 L 128 302 Z" fill="#FFFFFF" />
    <path d="M 128 60 L 168 60 L 168 312 L 152 320 L 128 302 Z" fill="#000000" opacity={0.05} />
    {[104, 140, 176].map((y) => (
      <g key={y}>
        <rect x={152} y={y} width={64} height={13} rx={6.5} fill="#C9CDD6" />
        <rect x={232} y={y} width={28} height={13} rx={6.5} fill="#9AA3AD" />
      </g>
    ))}
    <rect x={152} y={216} width={108} height={6} fill="#E3E6EC" />
    <rect x={152} y={238} width={52} height={16} rx={8} fill="#4A4A52" />
    <rect x={216} y={236} width={44} height={20} rx={8} fill="#D64545" />
  </>
);

const beras = (
  <>
    {bayangan}
    <path d="M 118 150 Q 200 118 282 150 L 296 320 Q 298 350 266 350 L 134 350 Q 102 350 104 320 Z" fill="#E8C97E" />
    <path d="M 118 150 Q 200 118 282 150 L 286 206 Q 200 176 114 206 Z" fill="#FFFFFF" opacity={0.22} />
    <ellipse cx={200} cy={146} rx={82} ry={24} fill="#FFF7E0" />
    <ellipse cx={168} cy={140} rx={34} ry={11} fill="#FFFFFF" opacity={0.7} />
    <rect x={150} y={238} width={100} height={58} rx={12} fill="#C96F4A" />
    <path d="M 168 267 L 232 267" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
  </>
);

const sandal = (
  <>
    {bayangan}
    {[-58, 58].map((dx) => (
      <g key={dx} transform={`translate(${200 + dx} 210) rotate(${dx < 0 ? -7 : 7})`}>
        <ellipse cx={0} cy={40} rx={52} ry={104} fill="#5B8DBF" />
        <ellipse cx={0} cy={30} rx={40} ry={92} fill="#7FB3D9" />
        <path d="M 0 -52 L -38 30 M 0 -52 L 38 30" stroke="#2E4A7A" strokeWidth={17} strokeLinecap="round" />
        <circle cx={0} cy={-52} r={13} fill="#2E4A7A" />
      </g>
    ))}
  </>
);

const ayam = (
  <>
    {bayangan}
    <path d="M 116 196 Q 66 150 74 104 Q 108 128 128 162 Q 104 108 138 76 Q 152 128 168 160 Z" fill="#F08A24" />
    <ellipse cx={212} cy={238} rx={102} ry={84} fill="#FFFFFF" />
    <ellipse cx={238} cy={252} rx={56} ry={42} fill="#F0E6D8" transform="rotate(-18 238 252)" />
    <circle cx={296} cy={150} r={46} fill="#FFFFFF" />
    <circle cx={276} cy={108} r={17} fill="#D64545" />
    <circle cx={300} cy={100} r={19} fill="#D64545" />
    <circle cx={322} cy={112} r={15} fill="#D64545" />
    <path d="M 336 146 L 378 160 L 336 176 Z" fill="#F2A03C" />
    <circle cx={306} cy={144} r={8} fill="#2B2B2E" />
    <path d="M 300 184 Q 314 210 300 224 Q 286 208 292 186 Z" fill="#D64545" />
    <path d="M 188 318 L 188 348 M 172 348 L 204 348 M 240 318 L 240 348 M 224 348 L 256 348" stroke="#F2A03C" strokeWidth={10} strokeLinecap="round" />
    {hl(176, 196, 40, 16, 0.5)}
  </>
);

const kerang = (
  <>
    {bayangan}
    <path d="M 200 338 L 84 196 Q 76 96 200 78 Q 324 96 316 196 Z" fill="#F7C8D4" />
    {[-64, -32, 0, 32, 64].map((dx) => (
      <path key={dx} d={`M 200 330 L ${200 + dx * 1.7} 104`} stroke="#E58AA8" strokeWidth={11} strokeLinecap="round" />
    ))}
    <path d="M 84 196 Q 76 96 200 78 Q 150 110 140 200 Q 130 282 200 338 Z" fill="#FFFFFF" opacity={0.28} />
    <rect x={168} y={318} width={64} height={30} rx={13} fill="#E58AA8" />
  </>
);

const garam = (
  <>
    {bayangan}
    <path d="M 128 332 L 200 150 L 272 332 Z" fill="#FFFFFF" />
    <path d="M 200 150 L 272 332 L 200 332 Z" fill="#000000" opacity={0.06} />
    {hl(178, 238, 20, 44, 0.65)}
    <ellipse cx={200} cy={336} rx={118} ry={20} fill="#E8EDF2" />
    {[[120, 318], [282, 322], [248, 306]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={7} fill="#FFFFFF" />
    ))}
  </>
);

const cokelat = (
  <>
    {bayangan}
    <g transform="rotate(-10 200 200)">
      <rect x={104} y={84} width={192} height={250} rx={18} fill="#6B4226" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => (
          <rect key={`${r}-${c}`} x={122 + c * 84} y={102 + r * 58} width={72} height={46} rx={10} fill="#8A5A3B" />
        )),
      )}
      <rect x={104} y={84} width={44} height={250} rx={18} fill="#FFFFFF" opacity={0.14} />
      <path d="M 104 292 L 296 292 L 296 334 L 104 334 Z" fill="#D64545" />
      <circle cx={200} cy={313} r={17} fill="#FFD93B" />
    </g>
  </>
);

const emas = (
  <>
    {bayangan}
    <path d="M 96 300 L 140 210 L 260 210 L 304 300 Z" fill="#F2C531" />
    <path d="M 140 210 L 260 210 L 282 256 L 118 256 Z" fill="#FFD93B" />
    <path d="M 96 300 L 140 210 L 172 210 L 140 300 Z" fill="#FFFFFF" opacity={0.3} />
    <path d="M 128 196 L 160 128 L 240 128 L 272 196 Z" fill="#F7CE46" />
    <path d="M 160 128 L 240 128 L 256 162 L 144 162 Z" fill="#FFE066" />
    {hl(176, 146, 26, 9, 0.55)}
  </>
);

const koin = (
  <>
    {bayangan}
    <ellipse cx={200} cy={316} rx={104} ry={26} fill="#D9A441" />
    <ellipse cx={200} cy={288} rx={104} ry={26} fill="#F2C531" />
    <ellipse cx={200} cy={260} rx={104} ry={26} fill="#D9A441" />
    <circle cx={200} cy={176} r={82} fill="#F2C531" />
    <circle cx={200} cy={176} r={64} fill="none" stroke="#D9A441" strokeWidth={8} />
    <text x={200} y={198} textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" fontSize={62} fill="#B57F1E">Rp</text>
    {hl(162, 128, 30, 15, 0.5)}
  </>
);

const surat = (
  <>
    {bayangan}
    <g transform="rotate(-5 200 200)">
      <rect x={104} y={66} width={192} height={272} rx={12} fill="#FFF7E0" />
      <rect x={104} y={66} width={40} height={272} rx={12} fill="#FFFFFF" opacity={0.55} />
      {[116, 150, 184].map((y) => (
        <rect key={y} x={134} y={y} width={132} height={13} rx={6.5} fill="#D9C9A3" />
      ))}
      <circle cx={242} cy={282} r={34} fill="#D64545" />
      <circle cx={242} cy={282} r={23} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
      <path d="M 134 262 q 22 -26 40 0 q 18 24 38 -4" stroke="#8A5A3B" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  </>
);

const roti = (
  <>
    {bayangan}
    <path d="M 92 238 Q 76 142 200 132 Q 324 142 308 238 L 296 322 Q 294 342 272 342 L 128 342 Q 106 342 104 322 Z" fill="#E8A85C" />
    <path d="M 92 238 Q 76 142 200 132 Q 140 150 132 244 L 126 342 L 128 342 Q 106 342 104 322 Z" fill="#FFFFFF" opacity={0.2} />
    {[-64, 0, 64].map((dx) => (
      <path key={dx} d={`M ${168 + dx} 168 q 32 18 64 4`} stroke="#C97F35" strokeWidth={13} fill="none" strokeLinecap="round" />
    ))}
    {hl(150, 196, 36, 15, 0.3)}
  </>
);

const laptop = (
  <>
    {bayangan}
    <rect x={84} y={92} width={232} height={164} rx={16} fill="#4A4A52" />
    <rect x={100} y={108} width={200} height={132} rx={10} fill="#8FD0F2" />
    <path d="M 100 240 L 196 108 L 248 108 L 152 240 Z" fill="#FFFFFF" opacity={0.28} />
    <path d="M 122 210 L 168 164 L 204 188 L 262 128" stroke="#2E7D5B" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 64 256 L 336 256 L 356 308 Q 358 324 340 324 L 60 324 Q 42 324 44 308 Z" fill="#6E767F" />
    <rect x={164} y={268} width={72} height={20} rx={9} fill="#4A4A52" />
  </>
);

const ponsel = (
  <>
    {bayangan}
    <rect x={132} y={52} width={136} height={288} rx={26} fill="#2B2B2E" />
    <rect x={146} y={76} width={108} height={226} rx={14} fill="#BFE6F5" />
    <path d="M 146 302 L 214 76 L 244 76 L 176 302 Z" fill="#FFFFFF" opacity={0.3} />
    <circle cx={200} cy={150} r={30} fill="#7AC74F" />
    <path d="M 184 150 L 196 162 L 218 136" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x={168} y={206} width={64} height={13} rx={6.5} fill="#FFFFFF" opacity={0.85} />
    <rect x={180} y={232} width={40} height={13} rx={6.5} fill="#FFFFFF" opacity={0.6} />
    <rect x={178} y={316} width={44} height={9} rx={4.5} fill="#6E767F" />
  </>
);

const buku = (
  <>
    {bayangan}
    <path d="M 200 118 Q 140 92 84 104 L 84 320 Q 140 308 200 334 Q 260 308 316 320 L 316 104 Q 260 92 200 118 Z" fill="#FFFFFF" />
    <path d="M 200 118 Q 140 92 84 104 L 84 320 Q 140 308 200 334 Z" fill="#000000" opacity={0.05} />
    <path d="M 200 118 L 200 334" stroke="#D9DEE6" strokeWidth={7} />
    {[150, 184, 218, 252].map((y) => (
      <g key={y}>
        <rect x={106} y={y} width={72} height={11} rx={5.5} fill="#C9CDD6" />
        <rect x={222} y={y} width={72} height={11} rx={5.5} fill="#C9CDD6" />
      </g>
    ))}
    <path d="M 84 104 Q 140 92 200 118 Q 260 92 316 104 L 316 128 Q 260 116 200 142 Q 140 116 84 128 Z" fill="#5B8DBF" />
  </>
);

const celengan = (
  <>
    {bayangan}
    <ellipse cx={204} cy={238} rx={118} ry={92} fill="#F7A8C4" />
    <circle cx={306} cy={216} r={42} fill="#F7A8C4" />
    <ellipse cx={338} cy={228} rx={24} ry={19} fill="#F28BB0" />
    <circle cx={330} cy={228} r={4.5} fill="#C95F8A" />
    <circle cx={346} cy={228} r={4.5} fill="#C95F8A" />
    <path d="M 282 182 L 268 142 L 306 156 Z" fill="#F28BB0" />
    <circle cx={300} cy={206} r={8} fill="#2B2B2E" />
    <path d="M 92 214 q -30 -8 -24 -38" stroke="#F28BB0" strokeWidth={13} fill="none" strokeLinecap="round" />
    <rect x={168} y={140} width={72} height={13} rx={6.5} fill="#C95F8A" />
    <circle cx={204} cy={104} r={34} fill="#F2C531" />
    <text x={204} y={118} textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" fontSize={30} fill="#B57F1E">Rp</text>
    <rect x={128} y={316} width={30} height={34} rx={10} fill="#F28BB0" />
    <rect x={248} y={316} width={30} height={34} rx={10} fill="#F28BB0" />
    {hl(150, 196, 42, 17, 0.35)}
  </>
);

const grafik = (
  <>
    {bayangan}
    <rect x={72} y={76} width={256} height={240} rx={18} fill="#FFFFFF" />
    <rect x={72} y={76} width={256} height={44} rx={18} fill="#2E4A7A" />
    {[112, 160, 208, 256].map((y) => (
      <rect key={y} x={96} y={y + 44} width={208} height={5} fill="#EAF0F7" />
    ))}
    <path d="M 104 282 L 156 226 L 196 248 L 252 168 L 296 132 L 296 300 L 104 300 Z" fill="#7AC74F" opacity={0.28} />
    <path d="M 104 282 L 156 226 L 196 248 L 252 168 L 296 132" stroke="#4CAF6D" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 262 124 L 302 124 L 302 164" stroke="#4CAF6D" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={156} cy={226} r={11} fill="#FFFFFF" stroke="#4CAF6D" strokeWidth={7} />
    <circle cx={252} cy={168} r={11} fill="#FFFFFF" stroke="#4CAF6D" strokeWidth={7} />
  </>
);

const kopi = (
  <>
    {bayangan}
    <path d="M 168 96 q -18 -26 0 -48 M 216 96 q -18 -26 0 -48" stroke="#C9CDD6" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M 132 128 L 268 128 L 254 336 Q 252 352 234 352 L 166 352 Q 148 352 146 336 Z" fill="#FFFFFF" />
    <path d="M 132 128 L 178 128 L 168 352 L 166 352 Q 148 352 146 336 Z" fill="#000000" opacity={0.05} />
    <rect x={122} y={104} width={156} height={34} rx={15} fill="#8A5A3B" />
    <rect x={140} y={196} width={120} height={84} rx={14} fill="#7AC74F" />
    <circle cx={200} cy={238} r={26} fill="#FFFFFF" opacity={0.9} />
    <ellipse cx={200} cy={238} rx={13} ry={17} fill="#8A5A3B" />
    <path d="M 200 222 q 8 16 0 32" stroke="#6B4226" strokeWidth={5} fill="none" />
  </>
);

const bakso = (
  <>
    {bayangan}
    <path d="M 168 108 q -18 -26 0 -48 M 224 108 q -18 -26 0 -48" stroke="#C9CDD6" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d="M 76 196 L 324 196 Q 312 318 200 326 Q 88 318 76 196 Z" fill="#5B8DBF" />
    <path d="M 76 196 L 324 196 Q 320 240 300 272 L 100 272 Q 80 240 76 196 Z" fill="#FFFFFF" opacity={0.16} />
    <ellipse cx={200} cy={196} rx={124} ry={28} fill="#F7DCA8" />
    <circle cx={150} cy={188} r={30} fill="#A96A44" />
    <circle cx={216} cy={180} r={34} fill="#B57A50" />
    <circle cx={268} cy={192} r={26} fill="#A96A44" />
    {hl(202, 166, 18, 9, 0.35)}
    <path d="M 150 330 L 250 330 L 262 352 L 138 352 Z" fill="#3E6E9E" />
    <path d="M 262 128 L 336 76 M 282 146 L 348 102" stroke="#C98B5A" strokeWidth={11} strokeLinecap="round" />
  </>
);

const esBatu = (
  <>
    {bayangan}
    <ellipse cx={200} cy={330} rx={128} ry={24} fill="#BFE6F5" opacity={0.8} />
    <g transform="rotate(-7 200 220)">
      <rect x={118} y={128} width={164} height={164} rx={34} fill="#A8DFF2" />
      <rect x={118} y={128} width={164} height={52} rx={26} fill="#FFFFFF" opacity={0.5} />
      <rect x={118} y={128} width={46} height={164} rx={23} fill="#FFFFFF" opacity={0.35} />
      <circle cx={228} cy={238} r={15} fill="#FFFFFF" opacity={0.65} />
      <circle cx={188} cy={262} r={10} fill="#FFFFFF" opacity={0.65} />
      <circle cx={246} cy={196} r={8} fill="#FFFFFF" opacity={0.65} />
    </g>
    <path d="M 96 318 q 26 -14 52 0 M 258 326 q 26 -14 52 0" stroke="#8FD0F2" strokeWidth={9} fill="none" strokeLinecap="round" />
  </>
);

const gerobak = (
  <>
    {bayangan}
    <rect x={104} y={116} width={170} height={74} rx={10} fill="#D64545" transform="rotate(-5 189 153)" />
    <rect x={126} y={82} width={170} height={74} rx={10} fill="#E05252" transform="rotate(4 211 119)" />
    <circle cx={212} cy={118} r={24} fill="#F7C8C8" />
    <path d="M 84 206 L 300 206 L 278 300 L 106 300 Z" fill="#8A5A3B" />
    <path d="M 84 206 L 300 206 L 292 244 L 92 244 Z" fill="#FFFFFF" opacity={0.16} />
    <path d="M 300 222 L 352 196" stroke="#6B4A2E" strokeWidth={15} strokeLinecap="round" />
    <circle cx={146} cy={322} r={27} fill="#4A4A52" />
    <circle cx={146} cy={322} r={11} fill="#C9CDD6" />
    <circle cx={252} cy={322} r={27} fill="#4A4A52" />
    <circle cx={252} cy={322} r={11} fill="#C9CDD6" />
  </>
);

const mesinCetak = (
  <>
    {bayangan}
    <rect x={150} y={58} width={100} height={84} rx={10} fill="#FFFFFF" />
    <rect x={166} y={80} width={68} height={11} rx={5.5} fill="#C9CDD6" />
    <rect x={166} y={104} width={48} height={11} rx={5.5} fill="#C9CDD6" />
    <rect x={72} y={140} width={256} height={150} rx={24} fill="#4A4A52" />
    <rect x={72} y={140} width={256} height={42} rx={21} fill="#FFFFFF" opacity={0.14} />
    <circle cx={128} cy={226} r={27} fill="#6E767F" />
    <circle cx={272} cy={226} r={27} fill="#6E767F" />
    <circle cx={128} cy={226} r={11} fill="#C9CDD6" />
    <circle cx={272} cy={226} r={11} fill="#C9CDD6" />
    <rect x={120} y={284} width={160} height={62} rx={10} fill="#7AC74F" />
    <circle cx={200} cy={315} r={20} fill="#DFF2D2" />
    <rect x={88} y={300} width={224} height={18} rx={9} fill="#333338" />
  </>
);

const rumahItem = (
  <>
    {bayangan}
    <rect x={104} y={196} width={192} height={140} rx={10} fill="#FFF3D6" />
    <rect x={104} y={196} width={34} height={140} fill="#FFFFFF" opacity={0.4} />
    <path d="M 80 204 L 200 92 L 320 204 Z" fill="#D64545" />
    <path d="M 80 204 L 200 92 L 150 204 Z" fill="#FFFFFF" opacity={0.18} />
    <rect x={176} y={258} width={48} height={78} rx={8} fill="#8A5A3B" />
    <circle cx={214} cy={298} r={5} fill="#FFD93B" />
    <rect x={122} y={226} width={38} height={38} rx={6} fill="#BFE6F5" />
    <rect x={240} y={226} width={38} height={38} rx={6} fill="#BFE6F5" />
  </>
);

const motor = (
  <>
    {bayangan}
    <circle cx={112} cy={298} r={46} fill="#333338" />
    <circle cx={112} cy={298} r={20} fill="#C9CDD6" />
    <circle cx={300} cy={298} r={46} fill="#333338" />
    <circle cx={300} cy={298} r={20} fill="#C9CDD6" />
    <path d="M 112 298 L 176 218 L 238 218 L 300 298 L 262 298 L 224 246 L 182 246 L 148 298 Z" fill="#D64545" />
    <path d="M 148 206 Q 196 184 244 204 L 236 228 L 156 228 Z" fill="#333338" />
    <path d="M 244 204 L 282 148 L 312 160" stroke="#4A4A52" strokeWidth={15} fill="none" strokeLinecap="round" />
    <circle cx={292} cy={186} r={17} fill="#FFE9A3" />
    {hl(196, 232, 34, 10, 0.3)}
  </>
);

const slipGaji = (
  <>
    {bayangan}
    <g transform="rotate(4 200 200)">
      <rect x={96} y={72} width={208} height={262} rx={12} fill="#FFFFFF" />
      <rect x={96} y={72} width={208} height={52} rx={12} fill="#2E7D5B" />
      <rect x={120} y={92} width={96} height={14} rx={7} fill="#FFFFFF" opacity={0.9} />
      {[152, 188, 224].map((y) => (
        <g key={y}>
          <rect x={120} y={y} width={76} height={12} rx={6} fill="#C9CDD6" />
          <rect x={228} y={y} width={52} height={12} rx={6} fill="#9AA3AD" />
        </g>
      ))}
      <rect x={120} y={262} width={160} height={6} fill="#E3E6EC" />
      <rect x={120} y={284} width={64} height={17} rx={8.5} fill="#4A4A52" />
      <rect x={212} y={282} width={68} height={21} rx={9} fill="#7AC74F" />
    </g>
  </>
);

const camilan = (
  <>
    {bayangan}
    <path d="M 122 96 L 278 96 L 292 330 Q 293 350 272 350 L 128 350 Q 107 350 108 330 Z" fill="#F08A24" />
    <path d="M 122 96 L 168 96 L 156 350 L 128 350 Q 107 350 108 330 Z" fill="#FFFFFF" opacity={0.2} />
    <rect x={112} y={76} width={176} height={34} rx={14} fill="#D96F14" />
    <circle cx={200} cy={212} r={56} fill="#FFFFFF" opacity={0.92} />
    <ellipse cx={200} cy={212} rx={36} ry={26} fill="#F7DCA8" transform="rotate(-14 200 212)" />
    <ellipse cx={186} cy={204} rx={12} ry={7} fill="#E8B86B" transform="rotate(-20 186 204)" />
    <rect x={148} y={298} width={104} height={24} rx={12} fill="#FFFFFF" opacity={0.85} />
  </>
);

/** Registry item. Item baru dari script masuk di atas penanda ini. */
export const ITEMS: Record<string, { nama: string; gambar: React.ReactNode }> = {
  uang: { nama: "Uang 100 Ribu", gambar: uang },
  dompet: { nama: "Dompet", gambar: dompet },
  keranjang: { nama: "Keranjang Belanja", gambar: keranjang },
  "tas-belanja": { nama: "Tas Belanja", gambar: tasBelanja },
  struk: { nama: "Struk Kasir", gambar: struk },
  beras: { nama: "Karung Beras", gambar: beras },
  sandal: { nama: "Sandal", gambar: sandal },
  ayam: { nama: "Ayam", gambar: ayam },
  kerang: { nama: "Kerang", gambar: kerang },
  garam: { nama: "Garam", gambar: garam },
  cokelat: { nama: "Cokelat", gambar: cokelat },
  emas: { nama: "Emas Batangan", gambar: emas },
  koin: { nama: "Koin Emas", gambar: koin },
  surat: { nama: "Surat Janji", gambar: surat },
  roti: { nama: "Roti", gambar: roti },
  laptop: { nama: "Laptop", gambar: laptop },
  ponsel: { nama: "Ponsel", gambar: ponsel },
  buku: { nama: "Buku", gambar: buku },
  celengan: { nama: "Celengan", gambar: celengan },
  grafik: { nama: "Grafik Naik", gambar: grafik },
  kopi: { nama: "Kopi", gambar: kopi },
  bakso: { nama: "Bakso", gambar: bakso },
  "es-batu": { nama: "Es Batu", gambar: esBatu },
  gerobak: { nama: "Gerobak Uang", gambar: gerobak },
  "mesin-cetak": { nama: "Mesin Cetak Uang", gambar: mesinCetak },
  rumah: { nama: "Rumah", gambar: rumahItem },
  motor: { nama: "Motor", gambar: motor },
  "slip-gaji": { nama: "Slip Gaji", gambar: slipGaji },
  camilan: { nama: "Camilan", gambar: camilan },
  // __ITEM_BARU__
};

export type ItemId = keyof typeof ITEMS;

export const ITEM_LIST = Object.entries(ITEMS).map(([id, v]) => ({
  id: id as ItemId,
  nama: v.nama,
}));

export const Item: React.FC<{ id: ItemId; width?: number }> = ({ id, width = 400 }) => (
  <svg viewBox="0 0 400 400" width={width} height={width}>
    {ITEMS[id].gambar}
  </svg>
);

export default Item;

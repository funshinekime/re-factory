import { useState } from 'react'
import { DoSaengnimPaths } from '../DoSaengnim/DoSaengnim'

export default function WorkshopScene({ onWorkbench, onShelf, onCharacter, mood = 'welcome' }) {
  const [hover, setHover] = useState(null)

  return (
    <svg
      viewBox="0 0 900 520"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block' }}
    >
      <defs>
        <radialGradient id="wallLight" cx="50%" cy="25%" r="55%">
          <stop offset="0%" stopColor="#FFF8EC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F0E6D0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C4B48C" />
          <stop offset="100%" stopColor="#D6C8A8" />
        </linearGradient>
        <linearGradient id="shelfWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5A3A18" />
          <stop offset="40%" stopColor="#7A5535" />
          <stop offset="100%" stopColor="#5A3A18" />
        </linearGradient>
      </defs>

      {/* ── 벽 ── */}
      <rect x="0" y="0" width="900" height="335" fill="#F2E8D4" />
      <rect x="0" y="0" width="900" height="335" fill="url(#wallLight)" />

      {/* ── 창문 ── */}
      <rect x="368" y="38" width="164" height="125" rx="3" fill="#C8DFF0" opacity="0.75" />
      <rect x="368" y="38" width="164" height="125" rx="3" fill="none" stroke="#B08D57" strokeWidth="6" />
      <line x1="450" y1="38" x2="450" y2="163" stroke="#B08D57" strokeWidth="4" />
      <line x1="368" y1="100" x2="532" y2="100" stroke="#B08D57" strokeWidth="4" />
      <rect x="372" y="42" width="155" height="117" rx="2" fill="rgba(255,255,255,0.12)" />
      {/* 햇살 */}
      <path d="M 370 163 L 300 335" stroke="#FFF5C0" strokeWidth="32" opacity="0.07" />
      <path d="M 450 163 L 450 335" stroke="#FFF5C0" strokeWidth="44" opacity="0.06" />
      <path d="M 530 163 L 600 335" stroke="#FFF5C0" strokeWidth="32" opacity="0.07" />

      {/* ── 걸레받이 ── */}
      <rect x="0" y="322" width="900" height="16" fill="#B08D57" />

      {/* ── 바닥 ── */}
      <rect x="0" y="330" width="900" height="190" fill="url(#floorGrad)" />
      {[348,366,384,402,420,438,456,474,492,510].map(y => (
        <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#B8A47A" strokeWidth="1" opacity="0.45" />
      ))}
      {[180,360,540,720].map(x => (
        <line key={x} x1={x} y1="330" x2={x} y2="520" stroke="#B8A47A" strokeWidth="0.5" opacity="0.3" />
      ))}

      {/* ═══ 선반 구역 (클릭) ═══ */}
      <g
        onClick={onShelf}
        onMouseEnter={() => setHover('shelf')}
        onMouseLeave={() => setHover(null)}
        style={{ cursor: 'pointer' }}
      >
        {/* 호버 하이라이트 */}
        <rect x="18" y="42" width="265" height="300" rx="8"
          fill="#C66B3D" opacity={hover === 'shelf' ? 0.09 : 0}
          style={{ transition: 'opacity 0.2s' }} />

        {/* 선반 뒷판 */}
        <rect x="32" y="55" width="238" height="272" rx="4" fill="#7A5535" />

        {/* 선반 옆판 */}
        <rect x="26" y="48" width="14" height="282" rx="4" fill="url(#shelfWood)" />
        <rect x="260" y="48" width="14" height="282" rx="4" fill="url(#shelfWood)" />

        {/* 상단 캡 */}
        <rect x="22" y="44" width="256" height="14" rx="4" fill="#5A3A18" />

        {/* 선반 판 3개 */}
        <rect x="26" y="134" width="248" height="11" rx="2" fill="#6B4820" />
        <rect x="26" y="212" width="248" height="11" rx="2" fill="#6B4820" />
        <rect x="26" y="290" width="248" height="14" rx="3" fill="#5A3A18" />

        {/* ── 상단 선반 도자기 (y64~134) ── */}
        {/* 긴 항아리 */}
        <rect x="52" y="78" width="22" height="56" rx="9" fill="#C66B3D" />
        <ellipse cx="63" cy="78" rx="13" ry="5.5" fill="#D47A4A" />
        <ellipse cx="63" cy="134" rx="13" ry="5" fill="#B05A2E" />
        <line x1="52" y1="96" x2="74" y2="96" stroke="#A05228" strokeWidth="1.5" opacity="0.5" />
        <line x1="52" y1="112" x2="74" y2="112" stroke="#A05228" strokeWidth="1.5" opacity="0.5" />

        {/* 둥근 항아리 */}
        <circle cx="143" cy="115" r="20" fill="#B08D57" />
        <ellipse cx="143" cy="95" rx="20" ry="7" fill="#C4A060" />
        <ellipse cx="143" cy="135" rx="20" ry="6.5" fill="#9A7040" />
        <rect x="136" y="87" width="14" height="10" rx="5" fill="#C4A060" />

        {/* 녹색 유약 볼 */}
        <path d="M 196 128 Q 196 108 222 108 Q 248 108 248 128 Z" fill="#7C9070" />
        <ellipse cx="222" cy="128" rx="26" ry="7" fill="#8CA880" />
        <ellipse cx="222" cy="108" rx="14" ry="5" fill="#6A8060" />

        {/* ── 중간 선반 도자기 (y145~212) ── */}
        {[70, 143, 216].map((cx, i) => (
          <g key={i}>
            <ellipse cx={cx} cy="196" rx="18" ry="16" fill="#C66B3D" />
            <ellipse cx={cx} cy="180" rx="18" ry="7" fill="#D47A4A" />
            <rect x={cx - 7} y="172" width="14" height="10" rx="4" fill="#C66B3D" />
          </g>
        ))}

        {/* ── 하단 선반 도자기 (y223~290) ── */}
        {/* 가는 병 */}
        <rect x="57" y="243" width="15" height="47" rx="7" fill="#9A7050" />
        <ellipse cx="65" cy="243" rx="9" ry="4" fill="#B08060" />

        {/* 넓은 사발 */}
        <path d="M 98 286 Q 98 258 142 258 Q 186 258 186 286 Z" fill="#7C9070" />
        <ellipse cx="142" cy="286" rx="44" ry="9" fill="#8CA880" />

        {/* 주전자 */}
        <ellipse cx="228" cy="270" rx="24" ry="19" fill="#B08D57" />
        <ellipse cx="228" cy="252" rx="14" ry="5" fill="#C4A060" />
        <rect x="221" y="246" width="14" height="8" rx="4" fill="#C4A060" />
        <path d="M 252 266 Q 268 258 271 264" stroke="#9A7040" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M 204 261 Q 190 272 204 283" stroke="#9A7040" strokeWidth="6" fill="none" strokeLinecap="round" />

        {/* ── 구역 레이블 ── */}
        <rect
          x="50" y="302" width="160" height="30" rx="7"
          fill={hover === 'shelf' ? '#6B4820' : '#7A5535'}
          style={{ transition: 'fill 0.2s' }}
        />
        <text x="130" y="322" textAnchor="middle" fill="#EBE1CF"
          fontSize="13" fontFamily="Noto Sans KR, sans-serif" fontWeight="700">
          선반 →
        </text>
      </g>

      {/* ═══ 작업대 구역 (클릭) ═══ */}
      <g
        onClick={onWorkbench}
        onMouseEnter={() => setHover('workbench')}
        onMouseLeave={() => setHover(null)}
        style={{ cursor: 'pointer' }}
      >
        {/* 호버 하이라이트 */}
        <rect x="572" y="140" width="315" height="200" rx="8"
          fill="#C66B3D" opacity={hover === 'workbench' ? 0.09 : 0}
          style={{ transition: 'opacity 0.2s' }} />

        {/* 작업대 상판 */}
        <rect x="585" y="210" width="285" height="18" rx="5" fill="#8B6040" />
        <rect x="585" y="226" width="285" height="7" rx="3" fill="#6B4820" opacity="0.45" />

        {/* 다리 */}
        <rect x="596" y="232" width="15" height="88" rx="5" fill="#7A5535" />
        <rect x="730" y="232" width="15" height="88" rx="5" fill="#7A5535" />
        <rect x="848" y="232" width="15" height="88" rx="5" fill="#7A5535" />
        {/* 다리 가로대 */}
        <rect x="596" y="282" width="267" height="8" rx="4" fill="#6B4820" opacity="0.6" />

        {/* ── 물레 ── */}
        {/* 물레 본체 */}
        <rect x="658" y="160" width="92" height="52" rx="6" fill="#6B4820" />
        {/* 회전판 */}
        <ellipse cx="704" cy="160" rx="49" ry="13" fill="#4A3020" />
        <ellipse cx="704" cy="157" rx="44" ry="10" fill="#3A2418" />
        {/* 성형 중인 흙 */}
        <ellipse cx="704" cy="152" rx="28" ry="9" fill="#C66B3D" opacity="0.9" />
        <path d="M 681 152 Q 676 128 690 115 Q 704 107 718 115 Q 732 128 727 152 Z" fill="#C66B3D" opacity="0.85" />
        <ellipse cx="704" cy="115" rx="15" ry="5" fill="#B05A2E" />
        {/* 물레 발판 */}
        <ellipse cx="704" cy="213" rx="35" ry="6" fill="#3A2418" opacity="0.5" />

        {/* 완성된 항아리 (탁자 오른쪽) */}
        <ellipse cx="796" cy="206" rx="23" ry="19" fill="#9A7050" />
        <ellipse cx="796" cy="188" rx="23" ry="8" fill="#B08060" />
        <rect x="789" y="181" width="14" height="9" rx="5" fill="#9A7050" />
        <path d="M 775 200 Q 786 196 796 200 Q 806 204 817 200" stroke="#C4A060" strokeWidth="1.5" fill="none" opacity="0.6" />

        {/* 물통 */}
        <rect x="612" y="290" width="36" height="30" rx="4" fill="#485C6E" />
        <ellipse cx="630" cy="290" rx="18" ry="5" fill="#5A7080" />
        <path d="M 612 296 Q 630 280 648 296" stroke="#3A4A58" strokeWidth="3" fill="none" />

        {/* 도구들 */}
        <rect x="842" y="200" width="6" height="18" rx="3" fill="#7A5535" />
        <rect x="854" y="202" width="5" height="15" rx="2.5" fill="#9A7050" />
        <rect x="864" y="204" width="4" height="13" rx="2" fill="#6B4820" />

        {/* ── 구역 레이블 ── */}
        <rect
          x="638" y="238" width="168" height="30" rx="7"
          fill={hover === 'workbench' ? '#6B4820' : '#7A5535'}
          style={{ transition: 'fill 0.2s' }}
        />
        <text x="722" y="258" textAnchor="middle" fill="#EBE1CF"
          fontSize="13" fontFamily="Noto Sans KR, sans-serif" fontWeight="700">
          작업대 →
        </text>
      </g>

      {/* ═══ 도 선생 (클릭) ═══ */}
      <g
        onClick={onCharacter}
        onMouseEnter={() => setHover('character')}
        onMouseLeave={() => setHover(null)}
        style={{ cursor: 'pointer' }}
        transform="translate(362, 50) scale(1.72)"
      >
        {/* 호버 시 글로우 */}
        <circle cx="50" cy="60" r="46"
          fill="#FFF5C0"
          opacity={hover === 'character' ? 0.18 : 0}
          style={{ transition: 'opacity 0.2s' }} />
        <DoSaengnimPaths mood={mood} />
      </g>

      {/* ═══ 바닥 소품 ═══ */}
      {/* 왼쪽 화분 */}
      <rect x="46" y="338" width="26" height="22" rx="4" fill="#9B7050" />
      <ellipse cx="59" cy="338" rx="13" ry="5" fill="#7A5535" />
      <ellipse cx="59" cy="360" rx="16" ry="6" fill="#8B6040" />
      <ellipse cx="50" cy="325" rx="10" ry="17" fill="#7C9070" transform="rotate(-22 50 325)" />
      <ellipse cx="66" cy="320" rx="10" ry="19" fill="#6A8060" transform="rotate(16 66 320)" />
      <ellipse cx="58" cy="316" rx="8" ry="22" fill="#8CA880" />

      {/* 오른쪽 작은 항아리 */}
      <ellipse cx="848" cy="354" rx="19" ry="7" fill="#8B6040" />
      <rect x="833" y="338" width="30" height="19" rx="5" fill="#C66B3D" />
      <ellipse cx="848" cy="338" rx="15" ry="5.5" fill="#D47A4A" />
    </svg>
  )
}

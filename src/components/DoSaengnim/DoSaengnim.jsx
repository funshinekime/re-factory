// 레퍼런스: 둥글고 귀여운 도예 장인 — 흰 머리, ^^ 눈, 도자기 들고 있는 스타일

const MOOD_FACES = {
  // ^^ 눈, 잔잔한 미소
  welcome: {
    leftEye:  <path d="M 34 66 Q 40 61 46 66" stroke="#3A3028" strokeWidth="2.8" fill="none" strokeLinecap="round" />,
    rightEye: <path d="M 54 66 Q 60 61 66 66" stroke="#3A3028" strokeWidth="2.8" fill="none" strokeLinecap="round" />,
    mouth:    <path d="M 41 77 Q 50 84 59 77" stroke="#3A3028" strokeWidth="2.2" fill="none" strokeLinecap="round" />,
  },
  // 살짝 뜬 눈, 집중하는 표정
  listening: {
    leftEye:  <ellipse cx="40" cy="66" rx="5" ry="3.5" fill="#3A3028" />,
    rightEye: <ellipse cx="60" cy="66" rx="5" ry="3.5" fill="#3A3028" />,
    mouth:    <line x1="43" y1="78" x2="57" y2="78" stroke="#3A3028" strokeWidth="2.2" strokeLinecap="round" />,
  },
  // 동그란 눈, 놀란 입
  summon: {
    leftEye:  <circle cx="40" cy="65" r="5.5" fill="#3A3028" />,
    rightEye: <circle cx="60" cy="65" r="5.5" fill="#3A3028" />,
    mouth:    <circle cx="50" cy="78" r="4.5" fill="#3A3028" />,
  },
  // 더 크게 ^^ 눈, 활짝 웃음
  praise: {
    leftEye:  <path d="M 33 67 Q 40 60 47 67" stroke="#3A3028" strokeWidth="3.2" fill="none" strokeLinecap="round" />,
    rightEye: <path d="M 53 67 Q 60 60 67 67" stroke="#3A3028" strokeWidth="3.2" fill="none" strokeLinecap="round" />,
    mouth:    <path d="M 39 75 Q 50 86 61 75" stroke="#3A3028" strokeWidth="2.5" fill="none" strokeLinecap="round" />,
  },
}

export function DoSaengnimPaths({ mood = 'welcome' }) {
  const face = MOOD_FACES[mood] || MOOD_FACES.welcome

  return (
    <>
      {/* 그림자 */}
      <ellipse cx="50" cy="127" rx="28" ry="5" fill="rgba(58,48,40,0.1)" />

      {/* 몸통 (테라코타 색 도포/작업복) */}
      <path
        d="M 18 96 Q 14 128 50 128 Q 86 128 82 96 Q 70 88 50 86 Q 30 88 18 96 Z"
        fill="#A86840"
      />
      {/* 옷깃 */}
      <path d="M 35 93 Q 50 100 65 93" stroke="#C4844C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* 옷 주름 */}
      <path d="M 26 104 Q 28 115 30 120" stroke="#8A5230" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M 74 104 Q 72 115 70 120" stroke="#8A5230" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />

      {/* 팔 (둥글게) */}
      <ellipse cx="22" cy="106" rx="9" ry="15" fill="#A86840" transform="rotate(-12 22 106)" />
      <ellipse cx="78" cy="106" rx="9" ry="15" fill="#A86840" transform="rotate(12 78 106)" />

      {/* 손 */}
      <circle cx="19" cy="118" r="8" fill="#D4956A" />
      <circle cx="81" cy="118" r="8" fill="#D4956A" />

      {/* 들고 있는 도자기 (녹색 유약 작은 도자기) */}
      <ellipse cx="50" cy="105" rx="13" ry="9" fill="#7C9070" />
      <ellipse cx="50" cy="96" rx="9.5" ry="4.5" fill="#8CA880" />
      <rect x="44" y="91" width="12" height="7" rx="3.5" fill="#7C9070" />
      <ellipse cx="50" cy="91" rx="6" ry="2.5" fill="#9ABA90" />

      {/* 머리 (피부) */}
      <circle cx="50" cy="60" r="36" fill="#E8C49A" />

      {/* 볼 터치 */}
      <circle cx="28" cy="70" r="9" fill="#E8907A" opacity="0.32" />
      <circle cx="72" cy="70" r="9" fill="#E8907A" opacity="0.32" />

      {/* 흰 머리 — 둥글고 풍성하게 */}
      <path
        d="M 16 56 Q 18 18 50 15 Q 82 18 84 56 Q 76 30 50 28 Q 24 30 16 56 Z"
        fill="#F4EEE4"
      />
      {/* 옆 머리카락 볼륨 */}
      <ellipse cx="17" cy="50" rx="10" ry="20" fill="#F4EEE4" />
      <ellipse cx="83" cy="50" rx="10" ry="20" fill="#F4EEE4" />
      {/* 앞머리 살짝 */}
      <path d="M 30 30 Q 50 24 70 30" fill="#EAE4DA" stroke="none" />
      {/* 머리 음영 */}
      <path
        d="M 16 56 Q 18 18 50 15 Q 82 18 84 56 Q 76 30 50 28 Q 24 30 16 56 Z"
        fill="rgba(180,160,140,0.12)"
      />

      {/* 귀 */}
      <circle cx="14" cy="60" r="8" fill="#E8C49A" />
      <circle cx="86" cy="60" r="8" fill="#E8C49A" />
      <circle cx="14" cy="60" r="4.5" fill="#E0AA88" opacity="0.4" />
      <circle cx="86" cy="60" r="4.5" fill="#E0AA88" opacity="0.4" />

      {/* 눈썹 */}
      <path d="M 30 55 Q 40 50 48 55" stroke="#8B6A4A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M 52 55 Q 60 50 70 55" stroke="#8B6A4A" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* 눈 (mood별) */}
      {face.leftEye}
      {face.rightEye}

      {/* 코 (아주 작게) */}
      <circle cx="50" cy="72" r="1.8" fill="#C48A60" opacity="0.45" />

      {/* 입 (mood별) */}
      {face.mouth}
    </>
  )
}

export default function DoSaengnim({ mood = 'welcome', size = 120 }) {
  return (
    <svg
      viewBox="0 0 100 132"
      width={size}
      style={{ height: 'auto', display: 'block', overflow: 'visible', filter: 'drop-shadow(0 4px 12px rgba(58,48,40,0.15))' }}
      aria-hidden="true"
    >
      <DoSaengnimPaths mood={mood} />
    </svg>
  )
}

// 클라이밍 운동 데이터 — 출처: 인스타그램 게시물 18개 정리본
// 원본 정리: ~/workspace/climbing-exercises/정리.md
// #6(Ella Mills)은 캡션이 없고 내용을 확인할 수 없어 제외함.

export type Category = "warmup" | "training" | "daily";

export interface Exercise {
  /** 게시물 번호 (#2, #13 …) */
  id: string;
  title: string;
  author: string;
  /** 단련 부위 */
  bodyParts: string[];
  /** 세트·횟수 (영상·캡션에 없을 수 있음) */
  setsReps?: string;
  steps: string[];
  source: string;
  categories: Category[];
  /** 주의사항·비고 */
  notes?: string[];
  needsPartner?: boolean;
  needsWall?: boolean;
  /** 재활 성격의 운동 */
  rehab?: boolean;
  /** 클라이밍 전용이 아닌 일반 피트니스 */
  generalFitness?: boolean;
}

export const exercises: Exercise[] = [
  {
    id: "#1",
    title: "어깨 프리햅 2종 (가중)",
    author: "JENNA LU (@jluphysio)",
    bodyParts: ["어깨", "견갑"],
    setsReps: "영상에 미표기 (덤벨 사용)",
    steps: [
      "모디파이드 아놀드 프레스 — 견갑 벌렸다 모으기 + 손바닥 앞으로 회전",
      "애브덕션 투 로테이션 — 덤벨을 90도까지 들어 올리고 회전, 목 힘 빼고 견갑 하방회전 유지",
    ],
    source: "https://www.instagram.com/p/Df0mxmsPocj/",
    categories: ["training"],
    notes: ["어깨 부상 복귀·프리햅·벽 위 어깨 역량 강화용"],
  },
  {
    id: "#2",
    title: "클라이밍 모빌리티 3종",
    author: "JENNA LU (@jluphysio)",
    bodyParts: ["고관절", "흉추", "어깨"],
    setsReps: "2세트 × 12~15회",
    steps: [
      "피igeon + 스레드 더 니들 — 고관절·흉추",
      "테이블탑 오프너 — 흉추·어깨, 엉덩이를 바닥에서 들어 올리며 상체 열기",
      "90-90 스윙 스루 — 고관절, 90-90 자세에서 좌우로 흔들기",
    ],
    source: "https://www.instagram.com/p/DfnnTR3Pd_L/",
    categories: ["warmup", "daily"],
  },
  {
    id: "#3",
    title: "클라이밍 컨디셔닝 모빌리티·플렉서빌리티",
    author: "Climbing Dubai - Fitness (@dubaiclimbing, 코치 Setayesh)",
    bodyParts: ["고관절", "햄스트링", "흉추", "어깨", "손목"],
    setsReps: "영상에 미표기",
    steps: [
      "앉은 와이드레그 손목·어깨 움직임 → 포워드 폴드 → 피igeon 힙 스트레치",
      "와이드 스모 스쿼트(모빌리티) + 누운 밴드 햄스트링 스트레치(플렉서빌리티)",
      "무릎 꿇은 차일드포즈 흉추 신전 + 엎드린 밴드 풀어파트(어깨 모빌리티)",
      "다이나믹 사이드 런지(모빌리티) + 앉은 나비 스트레치(플렉서빌리티)",
    ],
    source: "https://www.instagram.com/p/DgH8c28DnjU/?img_index=1",
    categories: ["warmup", "daily"],
    notes: ["정적 스트레칭(플렉서빌리티)은 쿨다운·휴식일에 할 것"],
  },
  {
    id: "#4",
    title: "10분 기능성 복근 (코어 서킷)",
    author: "andi (@andi_di_battista)",
    bodyParts: ["코어"],
    setsReps: "10분 루틴, 각 운동 초급/고급 변형 있음",
    steps: [
      "행잉 니 레이즈 → 스트레이트 레그 레이즈",
      "시티드 리버스 크런치 → V-업",
      "니링 숄더 탭 → 플랭크 숄더 탭",
      "라잉 레그 로워 → 할로우 바디 홀드",
    ],
    source: "https://www.instagram.com/p/DgJDHGORpv_/",
    categories: ["training", "daily"],
  },
  {
    id: "#5",
    title: "하이 스텝 (다리 힘·풋워크)",
    author: "ОФП Стамбул (@mila_senturk_)",
    bodyParts: ["하체"],
    setsReps: "영상에 미표기 (케틀벨·플라이오 박스 사용)",
    steps: [
      "하이 니 드라이브 — 발에 케틀벨을 매달고 무릎 높이 들기",
      "박스 스텝업 — 벽 보조 레그 익스텐션·밸런스",
      "싱글레그 밸런스 — 케틀벨을 든 발로 한 발 균형",
    ],
    source: "https://www.instagram.com/p/DeZfVa_I3PK/",
    categories: ["training"],
    notes: ["나쁜 풋홀드를 밀어내는 다리 힘을 벽 밖에서 키우는 목적", "다리 힘이 좋아지면 손가락·어깨 부담이 줄어듦"],
  },
  {
    id: "#7",
    title: "프론 스캐퓰러 컨트롤 (엎드린 견갑 컨트롤)",
    author: "JENNA LU (@jluphysio)",
    bodyParts: ["어깨", "견갑"],
    setsReps: "3세트 × 10회",
    steps: [
      "엎드려서 머리 받치고 팔을 쭉 편 채 견갑을 모았다 벌리기",
      "손바닥 위아래 교대, 천천히 컨트롤하며 수행",
    ],
    source: "https://www.instagram.com/p/DfFIUATxe6j/",
    categories: ["warmup", "daily"],
  },
  {
    id: "#8",
    title: "굿·베터·그레이트 3단계 (힙·코어·어깨)",
    author: "Markus Kneissl (@markus.moves)",
    bodyParts: ["고관절", "딥 코어", "어깨"],
    setsReps: "각 6~8회 천천히, 또는 컨트롤드 홀드",
    steps: [
      "힙 모빌리티: 앉은 스트레치 → 무릎 꿇고 힙 로테이션",
      "딥 코어: 포어암 플랭크 → 할로우 바디 홀드 (무릎 접기 → 펴기)",
      "어깨: 앉아서 팔 서클 → 오버헤드 레이즈",
    ],
    source: "https://www.instagram.com/p/DgK_25hxFdq/",
    categories: ["warmup", "daily"],
    generalFitness: true,
    notes: ["클라이밍 전용이 아닌 일반 피트니스(40+ 대상 자세·근력) 게시물"],
  },
  {
    id: "#9",
    title: "숄더 프리햅 밴드 2종",
    author: "JENNA LU (@jluphysio)",
    bodyParts: ["어깨"],
    setsReps: "2세트 × 8~10회, 주 2~3회",
    steps: [
      "크로스 바디 풀 — 회전·펀치·리셋 (빨간 저항 밴드 사용)",
      "하이 로우 — 같은 큐로 수행",
    ],
    source: "https://www.instagram.com/p/Dfw_cbwvCR9/",
    categories: ["training"],
  },
  {
    id: "#10",
    title: "맨몸운동 4가지 (벽 밖 클라이밍 근력)",
    author: "이진호 | PT | CSCS",
    bodyParts: ["등", "어깨", "코어", "고관절 굴곡근"],
    setsReps: "10초 홀드부터 시작",
    steps: [
      "프론트 레버 — 광배근으로 철봉을 누르고 몸 일자로, 처음엔 무릎 접고 10초부터",
      "벽 물구나무 — 어깨로 바닥을 밀어 팔 귀 옆까지, 10초 버티면 푸시업으로",
      "스킨더캣 — 무릎을 가슴에 붙이고 천천히 몸 넘기기, 어깨 앞쪽이 늘어나는 데까지만",
      "L-sit — 어깨는 내리고 고관절 굴곡근으로 다리 들기",
    ],
    source: "https://www.instagram.com/p/DgHMktwR4GT/",
    categories: ["training"],
  },
  {
    id: "#11",
    title: "모빌리티 6종",
    author: "Pernille Tvedt (@pernilletvedt_climbing)",
    bodyParts: ["고관절", "햄스트링", "어깨", "등"],
    steps: [
      "시티드 스트래들 스트레치 + 레그 리프트 — 6회 × 3세트",
      "스탠딩 싱글레그 밸런스 + 서큘러 레그 무브먼트, 발에 덤벨 — 각 다리 3서클",
      "프론 스wimmer — 8회 × 3세트",
      "사이드라잉 니 투게더 → 레그 스태킹 — 각 쪽 1분 × 3세트",
      "수파인 힙 스트레치, 파트너 힙에 발 올리고 무릎 위아래 — 6회 × 3회 반복, 각 다리 (파트너 필요)",
      "시티드 암즈 비하인드 린백 스트레치 — 2분 × 3세트",
    ],
    source: "https://www.instagram.com/p/DfSFTviIXAT/",
    categories: ["warmup", "daily"],
    needsPartner: true,
    notes: ["5번 수파인 힙 스트레치는 파트너 필요"],
  },
  {
    id: "#12",
    title: "클라이머 근력 TOP 3",
    author: "Leif Gasch (@substr8_climbing, Certified Performance Climbing Coach)",
    bodyParts: ["등", "다리", "어깨"],
    setsReps: "영상에 미표기",
    steps: [
      "TRX 인버티드 로우 — 벽에 당기는 동작과 유사, 난이도 조절 가능",
      "박스 점프 — 폭발적 다리 힘",
      "터키시 겟업 (케틀벨) — 어깨 안정성·전신 긴장, 초급~고급 모두 가능",
    ],
    source: "https://www.instagram.com/p/DfIewwixIem/",
    categories: ["training"],
  },
  {
    id: "#13",
    title: "발목 모빌리티 5종",
    author: "Tania Paris (@tania.paris.official)",
    bodyParts: ["발목", "종아리", "햄스트링"],
    setsReps: "영상에 미표기 (운동 전 2~3개 골라서, 꾸준히)",
    steps: [
      "하프닐링 런지 포워드 록",
      "쿼드러페드 힙 백 투 힐스",
      "닐링 앵클 록",
      "시티드 햄스트링 스트레치",
      "스탠딩 카프 레이즈 — 초급은 패럴렛 사용, 고급은 맨몸",
    ],
    source: "https://www.instagram.com/p/De5TdGKx0g-/",
    categories: ["warmup", "daily"],
  },
  {
    id: "#14",
    title: "다이노 드릴",
    author: "千葉 啓史 / CHIBATORE (@chibatore)",
    bodyParts: ["다리", "어깨", "전신 협응"],
    setsReps: "부드럽게 될 때까지 반복 (횟수 미표기)",
    steps: [
      "낮은 홀드에서 시작해 다리로 밀고 한 팔로 먼 홀드 잡기, 시작 자세로 돌아와 반복",
      "포인트: 허리 너무 굽히지 않기, 팔 힘 최소로, 시선 위로, 빠르게",
    ],
    source: "https://www.instagram.com/p/DgAFPbyR7Nt/",
    categories: ["training"],
    needsWall: true,
    notes: ["볼더링 벽 필요"],
  },
  {
    id: "#15",
    title: "회전근개 밴드 3종",
    author: "Igor System (@igor.system, Mobility)",
    bodyParts: ["어깨 회전근개"],
    setsReps: "주 1~2회, 각 운동 1세트 × 20회",
    steps: [
      "빨간 저항 밴드 + 테니스볼 사용, 소파에 기대어 팔을 여러 자세로 움직이는 회전근개 운동 3종",
    ],
    source: "https://www.instagram.com/p/DfwqRbsRgwi/",
    categories: ["training"],
    notes: ["영상에 개별 동작명 미표기"],
  },
  {
    id: "#16",
    title: "벽 어깨 외회전 재활 (충돌증후군)",
    author: "데스런 박윤열 (@deslun_park, 물리치료사)",
    bodyParts: ["어깨"],
    setsReps: "영상에 미표기 (점진적 부하 훈련이 핵심)",
    steps: [
      "벽에 대고 밀면서 어깨 외회전, 손을 뒤로 유지, 자세 유지 (무릎 들어 균형 잡기도 함)",
    ],
    source: "https://www.instagram.com/p/DcNmcs1N-a4/",
    categories: ["training"],
    rehab: true,
    notes: ["어깨 충돌증후군 재활 운동", "통증이 있으면 무리하지 말고 단계적으로 할 것"],
  },
  {
    id: "#17",
    title: "팔 모빌리티 vs 플렉서빌리티",
    author: "Ella Mills (@radiantsoul__yoga, Yoga for Climbers)",
    bodyParts: ["삼두", "이두", "전완", "손목"],
    setsReps: "영상에 미표기",
    steps: [
      "삼두: 밴드 모빌리티 vs 맨몸 스트레치",
      "이두: 무릎 꿇고 흉추 회전 (모빌리티) vs 앉은 리버스 플랭크 스트레치 (플렉서빌리티)",
      "전완: 무릎 꿇고 손목 굴곡 (모빌리티) vs 네 발로 손바닥 뒤로 (플렉서빌리티)",
      "손목: 네 발로 앞뒤 흔들기 (모빌리티) vs 무릎 꿇고 손바닥 아래 정적 스트레치 (플렉서빌리티)",
    ],
    source: "https://www.instagram.com/p/DgKEe4sDAdP/?img_index=1",
    categories: ["warmup", "daily"],
    notes: ["모빌리티(능동 가동범위)는 워밍업·매일 가능", "플렉서빌리티(수동 스트레칭)는 휴식일·쿨다운용"],
  },
  {
    id: "#18",
    title: "워밍업 사다리",
    author: "이진호 | PT | CSCS",
    bodyParts: ["전신 (손목·손가락·어깨 중심)"],
    setsReps: "단계별 진행 (통증 3/10 이하일 때만 한 칸 위로)",
    steps: [
      "몸 데우기 2분",
      "손목·손가락 (Wrist Circles, Tendon Glide)",
      "발 대고 매달리기, 오픈 → 하프 크림프",
      "저그 문제 → 오픈 그립 → 하프 크림프 → 한계 문제",
    ],
    source: "https://www.instagram.com/p/DgMaVAYE32l/?img_index=1",
    categories: ["warmup"],
    needsWall: true,
    notes: ["3~4단계는 볼더링 벽 필요", "워밍업 중에도 아프면 그날은 강도를 낮출 것"],
  },
];

export const byCategory = (category: Category) =>
  exercises.filter((ex) => ex.categories.includes(category));

/** 매일 루틴 — 약 10분 (코어까지 하면 약 15분), 맨몸 위주 */
export interface RoutineStep {
  /** 루틴 내 순서 */
  order: number;
  exerciseId: string;
  /** 루틴에서의 설명 (원본과 다를 수 있음) */
  label: string;
  minutes: number;
  /** 시간 없으면 생략 가능 */
  optional?: boolean;
}

export const dailyRoutine: RoutineStep[] = [
  {
    order: 1,
    exerciseId: "#2",
    label: "고관절·흉추 모빌리티 3종 — 2세트 × 12~15회",
    minutes: 3,
  },
  {
    order: 2,
    exerciseId: "#13",
    label: "발목 풀기 — 5종 중 2~3개만 골라서",
    minutes: 2,
  },
  {
    order: 3,
    exerciseId: "#7",
    label: "견갑 컨트롤 — 3세트 × 10회, 천천히",
    minutes: 2,
  },
  {
    order: 4,
    exerciseId: "#17",
    label: "팔·손목 모빌리티 — 모빌리티만 (정적 스트레칭 제외)",
    minutes: 2,
  },
  {
    order: 5,
    exerciseId: "#4",
    label: "코어 — 초급 변형으로 가볍게",
    minutes: 5,
    optional: true,
  },
];

export const exerciseById = (id: string) =>
  exercises.find((ex) => ex.id === id);

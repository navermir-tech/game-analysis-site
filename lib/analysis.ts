/**
 * 분석서 목록 — 새 분석서를 추가할 때는 여기 항목 하나와 content/analysis/<slug>.md 파일을 추가합니다.
 * 새 게임이면 games 에 한 줄을 더하고, 항목의 game 에 그 key 를 적습니다.
 */
export type Category = "reverse" | "analysis" | "proposal" | "plan";

export const categories: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "reverse", label: "역기획" },
  { key: "analysis", label: "심층 분석" },
  { key: "proposal", label: "재설계 제안" },
  { key: "plan", label: "신규 기획" },
];

export const categoryLabel: Record<Category, string> = {
  reverse: "역기획",
  analysis: "심층 분석",
  proposal: "재설계 제안",
  plan: "신규 기획",
};

/** 카테고리 배지 색 — 역기획 에메랄드 · 심층 분석 은빛 · 재설계 제안 금빛 · 신규 기획 보라 */
export const categoryBadge: Record<Category, string> = {
  reverse: "bg-accent/15 text-accent border-accent/20",
  analysis: "bg-accent-2/15 text-accent-2 border-accent-2/25",
  proposal: "bg-accent-3/15 text-accent-3 border-accent-3/25",
  plan: "bg-[#b79cf0]/15 text-[#b79cf0] border-[#b79cf0]/25",
};

/** 분석한 게임 — 홈의 게임 필터 탭과 제목의 '게임 | 문서' 표기에 쓰입니다. */
export const games = [
  { key: "hogwarts-legacy", label: "호그와트 레거시", year: 2023 },
  { key: "maplestory", label: "메이플스토리", year: 2003 },
] as const;

export type GameKey = (typeof games)[number]["key"];

export const gameLabel = (key: GameKey) => games.find((g) => g.key === key)?.label ?? key;

export type AnalysisItem = {
  slug: string;
  category: Category;
  game: GameKey;
  /** 문서 이름. 화면에는 '게임 | 문서 이름' 으로 표시됩니다. */
  title: string;
  /** 제목 아래 한 줄 부제 */
  subtitle: string;
  logline: string;
  thumbnail: string;
  /** 상세 페이지 상단 배너 (제목 없는 넓은 그림) */
  hero: string;
  tags: string[];
  /** 본문 맨 위 한 줄 안내 */
  intro: string;
  /** 분석서 카드 아래 '함께 보기' */
  relatedSlugs: string[];
  updated: string;
};

/** 화면 표시용 전체 제목 — '호그와트 레거시 | 메인 퀘스트 역기획' */
export function fullTitle(item: AnalysisItem) {
  return `${gameLabel(item.game)} | ${item.title}`;
}

export const analysisItems: AnalysisItem[] = [
  {
    slug: "maplestory-hp-collab",
    category: "plan",
    game: "maplestory",
    title: "해리 포터 콜라보 이벤트 기획",
    subtitle: "교환 학생이 되어 수업을 듣고, 겨루고, 틈의 비밀을 쫓는다",
    logline:
      "메이플 월드와 호그와트를 잇는 시즌 이벤트 기획. 원작의 장면을 배경이 아니라 규칙으로 옮긴 미니게임 12종과 2부 70개 퀘스트의 오리지널 스토리를 기숙사 점수 하나로 묶었다. 12종 모두 이 사이트에서 바로 플레이할 수 있다.",
    thumbnail: "/images/thumb-maple-hp-collab.svg",
    hero: "/images/hero-maple-hp-collab.svg",
    tags: ["플레이 가능", "이벤트 기획", "점수 경제", "콘텐츠 구성"],
    intro:
      "비공식 개인 포트폴리오입니다. 넥슨이나 해리 포터 권리사와 관계가 없습니다. 수치는 프로토타입 기준이며, 승률과 등급 비율은 모두 AI 시뮬레이션 결과입니다.",
    relatedSlugs: ["maplestory-hp-duel-club", "maplestory-hp-house-games", "maplestory-hp-classes", "maplestory-hp-story"],
    updated: "2026.12",
  },
  {
    slug: "maplestory-hp-duel-club",
    category: "plan",
    game: "maplestory",
    title: "결투 클럽 기획서",
    subtitle: "카드 8장 · 동료 1명 · 기물 1개로 겨루는 2분 결투",
    logline:
      "캐릭터 스펙을 쓰지 않는 1대1 실시간 카드 결투. 해리 포터의 주문과 메이플의 스킬 67장을 한 덱에 섞고, 뒤로 갈수록 빨라지는 3단계 구조로 한 판을 2분 안팎에 끝낸다. 추천 덱 네 개의 승률은 AI 시뮬레이션에서 47.5~52.5%다.",
    thumbnail: "/images/thumb-maple-hp-duel.svg",
    hero: "/images/hero-maple-hp-duel.svg",
    tags: ["플레이 가능", "시스템 설계", "덱 빌딩", "밸런스 시뮬레이션"],
    intro:
      "비공식 개인 포트폴리오입니다. 카드 수치는 아래 프로토타입에 들어 있는 값이고, 승률은 모두 AI끼리 돌린 시뮬레이션 결과입니다.",
    relatedSlugs: ["maplestory-hp-collab", "maplestory-hp-house-games", "maplestory-hp-classes"],
    updated: "2026.12",
  },
  {
    slug: "maplestory-hp-house-games",
    category: "plan",
    game: "maplestory",
    title: "기숙사 대항 미니게임",
    subtitle: "체스 · 곱스톤 · 퀴디치 — 수읽기, 힘 조절, 눈치 싸움",
    logline:
      "기숙사 점수를 걸고 겨루는 1대1 미니게임 세 가지. 20분짜리 체스를 4분으로 줄이고, 원작에 규칙이 거의 없는 곱스톤을 새로 채우고, 7대7 퀴디치를 한 사람이 네 포지션을 맡는 경기로 옮겼다.",
    thumbnail: "/images/thumb-maple-hp-house.svg",
    hero: "/images/hero-maple-hp-house.svg",
    tags: ["플레이 가능", "미니게임", "규칙 설계", "공정성"],
    intro:
      "비공식 개인 포트폴리오입니다. 세 게임 모두 바로 플레이할 수 있습니다. 승률은 모두 AI끼리 돌린 시뮬레이션 결과입니다.",
    relatedSlugs: ["maplestory-hp-collab", "maplestory-hp-duel-club", "maplestory-hp-classes"],
    updated: "2026.12",
  },
  {
    slug: "maplestory-hp-classes",
    category: "plan",
    game: "maplestory",
    title: "호그와트 수업 8종",
    subtitle: "출석 체크를 하루 한 과목의 게임으로",
    logline:
      "요일마다 다른 교수가 다른 게임을 가르치는 출석 콘텐츠. 추리, 협동 방어, 틀린 그림 찾기, 스타포스, 레이싱, 요리 타이쿤, 그림 맞히기, 100인 퀴즈를 하나의 성적표로 묶었다. 여덟 수업 모두 바로 플레이할 수 있다.",
    thumbnail: "/images/thumb-maple-hp-classes.svg",
    hero: "/images/hero-maple-hp-classes.svg",
    tags: ["플레이 가능", "출석 콘텐츠", "난이도 설계", "레벨 디자인"],
    intro:
      "비공식 개인 포트폴리오입니다. 성적 비율과 플레이 시간은 실력을 가정한 봇이 돌린 시뮬레이션 결과이며, 실제 이용자 기록이 아닙니다.",
    relatedSlugs: ["maplestory-hp-collab", "maplestory-hp-duel-club", "maplestory-hp-house-games"],
    updated: "2026.12",
  },
  {
    slug: "maplestory-hp-story",
    category: "plan",
    game: "maplestory",
    title: "오리지널 스토리 1 · 2",
    subtitle: "벽을 부순 사람이 자기 손으로 벽을 고치는 이야기",
    logline:
      "두 원작에 이미 있는 사건을 원인으로 삼아 메이플 월드와 호그와트를 잇는 2부 12챕터, 퀘스트 70개의 시나리오. 1부에서 던진 떡밥 여덟 개를 2부에서 모두 회수하고, 기숙사에 따라 동료와 대사가 갈라지며, 이야기가 진행될수록 사냥터의 디멘터도 함께 바뀐다.",
    thumbnail: "/images/thumb-maple-hp-story.svg",
    hero: "/images/hero-maple-hp-story.svg",
    tags: ["시나리오", "퀘스트 설계", "떡밥 회수", "기숙사 분기"],
    intro:
      "비공식 창작이며 개인 포트폴리오입니다. 사건과 대사는 새로 쓴 것이고, 스토리 1과 2의 결말까지 스포일러를 포함합니다.",
    relatedSlugs: ["maplestory-hp-collab", "maplestory-hp-classes", "maplestory-hp-house-games"],
    updated: "2026.12",
  },
  {
    slug: "hogwarts-legacy-reverse-design",
    category: "reverse",
    game: "hogwarts-legacy",
    title: "메인 퀘스트 역기획",
    subtitle: "수업은 교과서, 시험은 템플릿",
    logline:
      "메인 퀘스트 43개를 시스템·UI/UX·시나리오의 세 층으로 분해했다. 메인은 '무엇을 할 수 있게 되는가'를 통제하고 성장은 오픈월드에 맡기는 교대 리듬, 네 번 반복되는 파수꾼의 시험 템플릿, 그리고 모든 정체 지점이 '보이지 않는 조건'에서 생긴다는 사실을 찾아냈다.",
    thumbnail: "/images/thumb-reverse.svg",
    hero: "/images/hero-reverse.svg",
    tags: ["퀘스트 시스템", "UI·UX", "시나리오", "오픈월드 RPG"],
    intro: "출시작의 메인 퀘스트를 공략·위키·개발자 발표 자료로 재구성한 역기획입니다. 퀘스트·인물명은 나무위키 한글 표기를 따랐습니다.",
    relatedSlugs: ["hogwarts-legacy-deep-dive", "hogwarts-legacy-ending-redesign"],
    updated: "2026.10",
  },
  {
    slug: "hogwarts-legacy-deep-dive",
    category: "analysis",
    game: "hogwarts-legacy",
    title: "탐험 유도와 선택의 무게",
    subtitle: "란록을 잡은 10명 중 4명은 왜 떠났나",
    logline:
      "스팀 업적 퍼널과 선택지 14개 전수조사로 두 가지를 진단했다. 메인은 '도구 지급 → 게이트' 리듬으로 탐험을 유도하지만 에필로그에서 그 리듬이 끊기고, 몰입은 세계·관계·미스터리가 지탱하지만 게임이 스스로 무게를 실은 선택은 결과로 돌아오지 않는다.",
    thumbnail: "/images/thumb-deep-dive.svg",
    hero: "/images/hero-deep-dive.svg",
    tags: ["데이터 분석", "업적 퍼널", "선택과 결과", "서사 몰입"],
    intro:
      "스팀 글로벌 업적 통계, 개발진 발언, 리뷰·커뮤니티 반응을 근거로 한 심층 분석입니다. 업적으로 계산한 이탈률은 상관관계이며 인과를 증명하지 않습니다. 결말까지 스포일러를 포함합니다.",
    relatedSlugs: ["hogwarts-legacy-reverse-design", "hogwarts-legacy-ending-redesign"],
    updated: "2026.10",
  },
  {
    slug: "hogwarts-legacy-ending-redesign",
    category: "proposal",
    game: "hogwarts-legacy",
    title: "엔딩 분기 재설계 제안",
    subtitle: "어둠의 흔적 · 세바스찬 설득 · 세 갈래 선택",
    logline:
      "저주의 실제 사용, 세바스찬 설득, 최종 선택을 하나의 결말 구조로 묶는 제안. 숨은 점수와 속죄 규칙, 네 창구의 설득 판정, 결말별 포스트게임 월드까지 설계하고, 플레이어 유형 7종 검산과 20만 명 몬테카를로 감도 분석으로 수치를 정했다.",
    thumbnail: "/images/thumb-redesign.svg",
    hero: "/images/hero-redesign.svg",
    tags: ["시스템 설계", "내러티브 설계", "분기 구조", "감도 분석"],
    intro:
      "세바스찬 관계 퀘스트와 결말 전체를 다룹니다. 신규 대사와 설정은 제안용 초안이며 원작 대사를 옮긴 것이 아닙니다. 수치는 플레이테스트로 보정하는 가안입니다.",
    relatedSlugs: ["hogwarts-legacy-deep-dive", "hogwarts-legacy-reverse-design"],
    updated: "2026.10",
  },
  {
    slug: "maplestory-market-gap-analysis",
    category: "analysis",
    game: "maplestory",
    title: "KMS·GMS·해외 서버 동향과 빈틈",
    subtitle: "시간을 줄인 KMS, 이유를 더한 해외 — 후보 7개에서 하나를 고르기까지",
    logline:
      "2025~2026년 KMS·GMS 업데이트 13건과 JMS·TMS·CMS·MSEA의 독자 콘텐츠를 서버별 '방향'으로 묶고, 같은 본편을 쓰는 두 서버를 8개 축으로 비교해 어느 쪽도 다루지 않은 자리를 찾았다. 그 자리를 메울 결합 원칙 5개를 세우고, 후보 7개를 다섯 기준으로 걸러 하나를 골랐다. 떨어진 후보에서 무엇을 흡수했는지까지 적었다.",
    thumbnail: "/images/thumb-maple-gap.svg",
    hero: "/images/hero-maple-gap.svg",
    tags: ["업데이트 동향", "경쟁 분석", "문제 정의", "후보 평가"],
    intro:
      "공식 패치 노트·쇼케이스 정리와 2차 보도를 근거로 한 동향 분석입니다. 조사 기준일은 2026-10-08, 사실 재확인은 10-28입니다. 자료의 신뢰도는 문서 끝에 A~D 등급으로 표시했고, '강점과 빈틈'·'결합 원칙'·후보 평가는 자료가 아닌 판단입니다.",
    relatedSlugs: ["maplestory-mentorship-deep-dive", "maplestory-companion-proposal"],
    updated: "2026.10",
  },
  {
    slug: "maplestory-mentorship-deep-dive",
    category: "analysis",
    game: "maplestory",
    title: "사제·멘토링 시스템 심층 분석",
    subtitle: "같은 자리를 세 번 채운 메이플, 사례 6건이 가리키는 한 가지 규칙",
    logline:
      "메이플 패밀리(2008)부터 MSEA 멘토십(2026)까지 사제·멘토링 시스템 6건을 7개 축으로 비교해 반복되는 실패 모드 6개를 찾고, 설계 원칙 7개로 바꿨다. 성패는 보상이 활동량에 걸리느냐 제자의 성장에 걸리느냐로 갈린다. 보스 1인 격파 업적률로 스승 허들을, 시즌 캘린더와 이탈 곡선으로 복귀 기준 84일을 숫자로 정했다.",
    thumbnail: "/images/thumb-maple-mentorship.svg",
    hero: "/images/hero-maple-mentorship.svg",
    tags: ["사례 비교", "시스템 분석", "데이터 분석", "보상 설계"],
    intro:
      "TMS 사제 시스템·홍월의 숲 공식 안내와 MSEA v253 패치 노트는 전문을 읽었고, 패밀리·FFXIV·검은사막은 위키와 보도 기준입니다. 업적 달성률 환산과 이탈 곡선은 커뮤니티 집계와 PC방 점유율 보도를 보간한 추정이며, 넥슨 내부 데이터가 아닙니다.",
    relatedSlugs: ["maplestory-market-gap-analysis", "maplestory-companion-proposal"],
    updated: "2026.10",
  },
  {
    slug: "maplestory-companion-proposal",
    category: "plan",
    game: "maplestory",
    title: "길잡이 동행 콘텐츠 기획서",
    subtitle: "스승 1 · 제자 1 · 주 1회 15분 원정 — 관계로 굴러가는 콘텐츠",
    logline:
      "KMS의 '플레이 타임 압축 · 솔로 기본' 기조와 해외 서버의 사제 시스템을 겹쳐 비어 있는 자리를 찾고, 거기에 숙련 유저와 신규·복귀 유저가 12주 동안 한 쌍으로 도는 15분 2인 던전을 제안한다. 스승 보상의 트리거를 활동량이 아니라 제자의 성장에 걸어 선행 사례 7건의 실패 모드를 피했고, 화면 목업 14장과 코인 경제, 지표 검증 설계까지 한 문서에 담았다.",
    thumbnail: "/images/thumb-maple-companion.svg",
    hero: "/images/hero-maple-companion.svg",
    tags: ["콘텐츠 기획", "관계형 시스템", "매칭 · 보상 설계", "UI 목업", "라이브 운영"],
    intro:
      "KMS·GMS·해외 서버 동향 조사와 사제·멘토링 사례 7건 분석을 바탕으로 쓴 콘텐츠 기획서입니다. 게임 사실은 2026-10-28 기준으로 확인했고, 수치는 출처를 적지 않은 한 가정값입니다. 화면 이미지는 ChatGPT로 만든 목업이며 실제 리소스가 아닙니다.",
    relatedSlugs: ["maplestory-companion-detail", "maplestory-mentorship-deep-dive", "maplestory-market-gap-analysis"],
    updated: "2026.10",
  },
  {
    slug: "maplestory-companion-detail",
    category: "plan",
    game: "maplestory",
    title: "길잡이 동행 상세 설계",
    subtitle: "던전 화면 · 수호자 · 리듬 전투 · 졸업식 대본 · 배움 과제 풀",
    logline:
      "기획서 본문에서 떼어 낸 제작 사양. 세 스테이지에서 제자와 스승이 각자 보는 화면과 알림 흐름, 보스 '수호자'의 캐릭터 디자인과 패턴 상태 시트, 선창–응답 리듬 전투의 키 배치·단계별 노트·판정, 3막 졸업식의 시간별 대본과 연출 시안 6장, 배움 과제 풀 36개를 담았다.",
    thumbnail: "/images/thumb-maple-detail.svg",
    hero: "/images/hero-maple-detail.svg",
    tags: ["레벨 디자인", "보스 설계", "리듬 전투", "연출 대본", "UI 목업"],
    intro:
      "'길잡이 동행 콘텐츠 기획서'의 상세 설계서입니다. 절 번호는 본문과 같은 체계를 쓰며, 여기 없는 번호(6-2 · 6-7 · 7-1 · 7-3 등)는 본문의 절입니다. 화면·컨셉 이미지는 ChatGPT로 만든 목업이며 실제 리소스가 아닙니다.",
    relatedSlugs: ["maplestory-companion-proposal"],
    updated: "2026.10",
  },
];

export function getItem(slug: string) {
  return analysisItems.find((item) => item.slug === slug);
}

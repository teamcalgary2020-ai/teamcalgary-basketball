import { AcademyInfo, Program, Coach, NewsArticle, SiteSettings, Inquiry, CalendarEvent } from '../types';

export const initialAcademyInfo: AcademyInfo = {
  name: "teamcalgary 농구아카데미",
  englishName: "Team Calgary Basketball Academy",
  heroTitle: "CALGARY BASKETBALL",
  heroSubtitle: "농구는 혼자 할 수 없는 '팀 스포츠'입니다.\n팀 캘거리는 코트 위에서 아이들이 서로를 믿고, 양보하며, 서로 응원하는 법을 가장 먼저 가르칩니다. 팀 스포츠에만 존재하는 협동심과 리더십, 그리고 혼자서는 결코 느낄 수 없는 진짜 팀 스포츠의 즐거움을 이제 팀 캘거리에서 경험하게 해주세요.",
  heroImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
  philosophy: "teamcalgary 농구아카데미는 청소년기 학생들에게 농구의 기초 기술과 신체적 능력을 함양하고, 단체 운동을 통해 협동심과 존중, 스포츠맨십을 배울 수 있는 최상의 교육 환경을 지향합니다. 우리는 올바른 농구 기본기를 지도하여 신체 성장을 돕고 평생의 건강한 습관을 길러줍니다.",
  philosophyTitle: "혼자가 아닌 우리, 패스로 나누는 즐거움, 함께 성장하는 코트",
  history: [
    "2021년 03월 - teamcalgary 농구클럽 창단 및 시범 운영",
    "2022년 05월 - 전국 유소년 농구대회 U-12 우승",
    "2023년 02월 - teamcalgary 농구아카데미 강습 정식 시작",
    "2024년 08월 - 경기 남부권 유소년 명문 아카데미 선정 및 선수단 연계",
    "2025년 10월 - 협력 고등학교 및 KBL 유소년 유스 리그 협조 체계 구축"
  ],
  address: "캐나다 캘거리 (체육관 대관 강습 진행)",
  phone: "587-727-1886",
  email: "teamcalgary2020@gamil.com",
  kakaoLink: "teamcalgary",
  instagramLink: "https://www.instagram.com/teamcalgary?igsh=MTZtYmp1NHQxZGFxeA%3D%3D&utm_source=qr",
  youtubeLink: "https://youtube.com/@ckba2024?si=duiXfi_9fjoJ74q-",
  ckbaInstagramLink: "https://www.instagram.com/ckba_basketball?igsh=MWowN2cybThmem9wcw%3D%3D&utm_source=qr",
  mapEmbedUrl: ""
};

export const initialPrograms: Program[] = [
  {
    id: "prog-1",
    title: "봄·가을 유소년 정규반 (취미/기초)",
    level: "Regular",
    target: "G1-G9",
    description: `"잘하고 못하고를 떠나, 처음 접하는 농구를 부담 없이 배우고 즐기다!"\n\n팀 캘거리는 단순히 기술만 가르치는 농구아카데미가 아닙니다. 아이들이 주눅 들지 않고 농구의 본질인 '즐거움(Play)'과 '배움(Learn)'을 경험하며, 다 함께 웃고 성장하는게 목표입니다.`,
    schedule: "토요일반 (JCS High School) / 일요일반 (St. Francis High School)",
    price: "CAD $325 (학기당 10회)",
    image: "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?q=80&w=600&auto=format&fit=crop",
    tag: "🏀 봄·가을 유소년 정규반"
  },
  {
    id: "prog-2",
    title: "여름방학 5주 집중 특강",
    level: "Special",
    target: "Gr. 3 - 5 (키성장) / Gr. 5 - 9 (스킬향상)",
    description: "이번 여름방학, 우리 아이의 키와 운동능력을 일깨우는 특별한 5주 집중 시간!\n\n■ 소수정예 프리미엄 키 성장 특강 (Gr. 3-5):\n아이들 키 성장에 최고인 줄넘기 + 스트레칭 + 멀티스포츠(축구, 농구, 배구, 피구 등) 및 성장 리포트 제공 (주 2회 화/금 6~7pm)\n\n■ 집중 농구 스킬 향상 특강 (Gr. 5-9):\n중급 레벨 학생들을 위한 점프 훈련 + 드리블 + 슈팅 + 패스 고강도 스킬 트레이닝 (주 2회 화/금 7~9pm)",
    schedule: "7월 14일 ~ 8월 14일 | 주 2회 화요일 & 금요일 (Lycée International de Calgary 실내체육관)",
    price: "키성장 $389 (1시간 수업 x 10회) / 스킬향상 $585 (2시간 수업 x 10회) [형제할인 10% OFF]",
    image: "https://images.unsplash.com/photo-1544695310-74ea9d1c8258?q=80&w=600&auto=format&fit=crop",
    tag: "🔥 여름방학 집중특강"
  },
  {
    id: "prog-3",
    title: "팀 캘거리 대표팀 (Elite Team)",
    level: "Elite",
    target: "로컬대회 참가에 관심이 있고 농구에 대한 열정으로 더 큰 무대를 경험해 보고 싶은 팀 캘거리 학생 모두에게 기회가 열려 있습니다.",
    description: "대표팀은 팀 캘거리 정규 수업에 등록한 학생에 한하여 지원 및 참여가 가능합니다.\n\n대표팀에 도전 의사를 밝힌 정규반 학생들을 대상으로 전술 테스트 및 트라이아웃을 진행합니다. 단, 공식 대회 참가 인원 제한으로 인해 대표팀은 최종 10~12명 정예 인원으로만 구성됩니다.\n\n목표 대회: 4월 앨리웁 대회 및 4~6월 CMBA 봄 리그",
    schedule: "기존 정규 수업 정상 이수 + 주 1회 추가 전술 수업 및 훈련 진행",
    price: "CAD $600 (유니폼/티셔츠/후드 제공)",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop",
    tag: "🏆 대표팀 (Elite Team)"
  },
  {
    id: "prog-4",
    title: "프라이빗 레슨",
    level: "Private",
    target: "1:1, 1:2, 1:3 프라이빗 맞춤 코칭",
    description: "오직 김윤성 헤드코치가 직접 전담하여 1:1, 1:2, 1:3 프라이빗 맞춤 코칭을 진행합니다.\n\n개인별 강점 및 약점 집중 분석, 영상 피드백 및 체계적인 전술 트레이닝을 제공하여 학생의 기량을 극대화합니다.",
    schedule: "담당 코치와의 일정 개별 협의 진행",
    price: "상세 교육 비용 문의",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600&auto=format&fit=crop",
    tag: "1:1 밀착 코칭"
  }
];

export const initialCoaches: Coach[] = [
  {
    id: "coach-1",
    name: "김윤성",
    role: "HEAD COACH",
    career: [
      "중앙대 농구선수 출신",
      "단대부중-단대부고-중앙대",
      "전국 소년체전 금메달",
      "전국 추계농구대회 준우승",
      "전국 대통령기 고교농구대회 우승",
      "MBC배 대학농구대회 준우승",
      "농구대잔치 준우승",
      "부산 중앙고 A코치",
      "유소년 강사 경력 15년",
      "현 캘거리 한인농구협회 회장",
      "현 팀캘거리농구아카데미 대표",
      "코치 캐나다 1급 농구 코칭 자격증"
    ],
    specialties: [],
    image: ""
  },
  {
    id: "coach-2",
    name: "김민국",
    role: "MAIN COACH",
    career: [
      "저학년 전담",
      "유소년 강사 경력 5년",
      "현 캘거리 한인농구협회 이사",
      "현 팀캘거리농구아카데미 메인 코치",
      "코치 캐나다 1급 농구 코칭 자격증"
    ],
    specialties: [],
    image: ""
  },
  {
    id: "coach-3",
    name: "한혜영",
    role: "MANAGER",
    career: [
      "외국인 학생 상담 및 수업 통역 전담",
      "경희대 체육학학사 출신",
      "보우밸리컬리지 유아교육",
      "10년 이상의 유아교육 및 아동지도 경력",
      "현 캘거리 한인농구협회 이사",
      "현 팀캘거리농구아카데미 매니져",
      "코치 캐나다 1급 농구 코칭 자격증"
    ],
    specialties: [],
    image: ""
  },
  {
    id: "coach-4",
    name: "김솔재, 차단비, 김진하, 백재윤, 마하람",
    role: "SUB COACH",
    career: [
      "코치 수업 통역 및 수업 보조",
      "현 팀캘거리아카데미 학생",
      "*서브코치를 희망하는 학생은 언제든지 문의주세요."
    ],
    specialties: [],
    image: ""
  }
];

export const initialArticles: NewsArticle[] = [];

export const initialSettings: SiteSettings = {
  primaryColor: "#1D1160", // Suns Purple
  secondaryColor: "#E56020", // Suns Orange
  fontSans: "Inter",
  allowPublicInquiries: true
};

export const initialInquiries: Inquiry[] = [
  {
    id: "inq-1",
    name: "김영희 학부모",
    phone: "010-1234-5678",
    studentName: "김동우",
    studentAge: "초등학교 4학년",
    level: "유소년 기초/취미반 (Youth Basic)",
    message: "농구를 한 번도 안 해봤는데 유소년 기초반에 적응하기 수월할지 궁금합니다. 친구랑 같이 가도 되나요?",
    date: "2026-05-29",
    status: "pending"
  },
  {
    id: "inq-2",
    name: "이철수 학부모",
    phone: "010-9999-8888",
    studentName: "이정우",
    studentAge: "중학교 2학년",
    level: "중고등부 취미반 (Intermediate)",
    message: "현재 학교 대표팀 동아리에서 활동 중입니다. 체력 훈련 수준과 주말 엘리트 훈련 일정 안내 부탁드립니다.",
    date: "2026-05-28",
    status: "completed"
  }
];

export const initialCalendarEvents: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "유소년 주말정규반 토요 강습",
    date: "2026-05-02",
    time: "14:00 - 16:30",
    description: "JCS High School 실내 체육관. 개인 기본기 파트 트레이닝 및 하프코트 5:5 연습 경기 체격 훈련.",
    type: "regular"
  },
  {
    id: "cal-2",
    title: "유소년 주말정규반 일요 강습",
    date: "2026-05-03",
    time: "15:00 - 17:30",
    description: "St. Francis High School 원정 강습. 슛 메커니즘 교정 및 패싱 콤보 집중 전술 지도.",
    type: "regular"
  },
  {
    id: "cal-3",
    title: "대표팀 전술 스킬 클리닉",
    date: "2026-05-09",
    time: "17:00 - 19:30",
    description: "엘리트 대표팀 스파링 경기 분석 및 프레싱 디펜스 완벽 전술 수행 연습.",
    type: "special"
  },
  {
    id: "cal-4",
    title: "유소년 주말정규반 토요 강습",
    date: "2026-05-16",
    time: "14:00 - 16:30",
    description: "JCS High School 실내 체육관. 레이업 레이스 챌린지 및 스피드 드리블 연계 수업.",
    type: "regular"
  },
  {
    id: "cal-5",
    title: "Victoria Day 대체 휴무",
    date: "2026-05-18",
    time: "종일",
    description: "빅토리아 데이 법정 공휴일로 인한 아카데미 행정실 전체 정기 휴무 및 개인강습 휴강.",
    type: "off"
  },
  {
    id: "cal-6",
    title: "유소년 주말정규반 토요 강습",
    date: "2026-05-23",
    time: "14:00 - 16:30",
    description: "JCS High School 강습. 바운스 패스 마스터링 및 돌파 후 킥아웃 패스 디시전 모의 연습.",
    type: "regular"
  },
  {
    id: "cal-7",
    title: "캘거리 Spring 유소년 컵 16강전",
    date: "2026-05-30",
    time: "10:00 - 14:00",
    description: "CMBA 주최 봄 유소년 최강전 토너먼트 16강 대표팀 출전. 학생들은 대표팀 유니폼과 서포터 의상을 지참해주시기 바랍니다.",
    type: "game"
  },
  {
    id: "cal-8",
    title: "유소년 주말정규반 일요 강습",
    date: "2026-05-31",
    time: "15:00 - 17:30",
    description: "St. Francis High School 실내 코트. 아웃오브바운즈 전술 및 인바운드 플레이 반복 슛 게임.",
    type: "regular"
  },
  {
    id: "cal-9",
    title: "여름방학 5주 집중특강 사전 선착순 접수 시작",
    date: "2026-06-01",
    time: "09:00",
    description: "홈페이지 및 카카오톡 상담을 통해 여름방학 5주 집중 프로그램 (Gr. 3-5 유아성장, Gr. 5-9 농구스킬) 얼리버드 선착순 마감 접수가 시작됩니다.",
    type: "special"
  },
  {
    id: "cal-10",
    title: "유소년 주말정규반 토요 강습",
    date: "2026-06-06",
    time: "14:00 - 16:30",
    description: "JCS High School 실내체육관. 파트너 볼핸들링 드릴 및 풀업 점퍼 콤비네이션 훈련.",
    type: "regular"
  },
  {
    id: "cal-11",
    title: "유소년 주말정규반 일요 강습",
    date: "2026-06-07",
    time: "15:00 - 17:30",
    description: "St. Francis High School. 일대일 포스트업 자세 축 다리 활용 및 미들레인지 고학년 실전 훈련.",
    type: "regular"
  },
  {
    id: "cal-12",
    title: "여름방학 정기 코칭스태프 워크숍 교육",
    date: "2026-06-15",
    time: "10:00 - 18:00",
    description: "캘거리 코칭스태프 안전 응급처치 교육 이수 및 캐나다 농구 1급 코칭 심화 전술 공유 세미나 진행.",
    type: "special"
  },
  {
    id: "cal-13",
    title: "대표팀 CMBA 봄 정규리그 마지막 홈경기",
    date: "2026-06-20",
    time: "13:00",
    description: "마지막 홈 클로징 매치. 우리 유소년 선수들을 위해 학부모 응원단 여러분의 많은 격려를 부탁드립니다.",
    type: "game"
  }
];


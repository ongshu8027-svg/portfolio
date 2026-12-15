// 포트폴리오에 들어가는 내용은 전부 이 파일에서 고치면 됩니다.
const PROFILE = {
  name: "조서현",
  role: "Backend Developer",
  headline: "돌아가는 데서 멈추지 않고, 끝까지 확인하는 백엔드 개발자",
  intro:
    "기능이 동작하는 것에서 끝내지 않고, 팀이 정한 기준대로 동작하는지 테스트와 실제 호출로 확인합니다.",
  email: "ongshu8027@gmail.com",
  github: "https://github.com/ongshu8027-svg",
  notion: "https://nice-sale-e10.notion.site/df5097efeaa3839fad56019ca33638b2", // 노션 포트폴리오 공개 링크를 넣으면 연락처에 버튼이 생깁니다.
};

const SKILLS = [
  { group: "Backend", items: [
    { name: "Java", note: "Java 17로 두 팀 프로젝트의 백엔드 구현" },
    { name: "Spring Boot", note: "Controller–Service–Mapper 구조로 REST API와 JSP 화면 구현, Spring Scheduler 배치" },
    { name: "MyBatis", note: "XML 매퍼로 조건부 UPDATE, 행 잠금(FOR UPDATE OF), 동적 쿼리 작성" },
    { name: "Spring Security · JWT", note: "토큰 역할(ROLE_ADMIN)과 DB 활성 상태를 함께 확인하는 권한 처리" },
  ]},
  { group: "Database", items: [
    { name: "Oracle", note: "ERD 작성, UNIQUE 제약으로 중복 방지, MERGE·ROWNUM 활용" },
  ]},
  { group: "Frontend", items: [
    { name: "React", note: "모임 경고·강제 탈퇴 화면 직접 구현, 프론트 팀원 코드 리뷰" },
    { name: "JSP · JavaScript", note: "마이페이지 화면과 데이터 연결, 페이지네이션" },
  ]},
  { group: "Test · Collaboration", items: [
    { name: "JUnit5 · Mockito · MockMvc", note: "담당 기능 테스트 코드 97개 작성" },
    { name: "Git · GitHub · Jira", note: "기능별 브랜치와 PR, Jira로 이슈 관리와 통합 테스트 리드" },
  ]},
  { group: "Data · AI (수업 실습)", items: [
    { name: "Python · NumPy · Pandas", note: "기초 문법, 데이터 정제·결합·집계 실습" },
    { name: "Scikit-learn", note: "분류·회귀 모델 학습과 평가 지표 실습" },
    { name: "FastAPI", note: "기본 API 작성, Iris 분류 모델을 API로 서빙 실습" },
    { name: "Elasticsearch", note: "인덱스·문서 생성과 매핑 설정 실습" },
  ]},
];

const PROJECTS = [
  {
    id: "moava",
    title: "MOAVA",
    subtitle: "AI 기반 지역 계모임 운영 플랫폼",
    period: "2026.10.12 ~ 2026.12.04",
    team: "6인 · 파이널 프로젝트",
    cover: "images/moava-cover.png",
    myRole: "납입 증빙·미납 관리 백엔드 담당, 팀 이슈 관리(Jira, 통합 테스트 리드)",
    summary:
      "사적 계모임의 곗돈 미납과 불투명한 정산을 줄이기 위해, 납입을 증빙으로 확인하고 미납을 자동으로 찾아내는 계모임 관리 웹 서비스입니다.",
    stack: ["Java 17", "Spring Boot 4.1", "Spring Security", "JWT", "MyBatis", "React", "Oracle", "JUnit5", "Mockito"],
    github: "https://github.com/Cinderelllllla/MOAVA",
    features: [
      ["납입 증빙 등록", "매직 넘버로 실제 파일 형식 검증, SHA-256 해시로 같은 파일 재사용 차단, 팀 공통 모듈로 암호화 저장"],
      ["증빙 승인·보완 요청", "상태 조건부 UPDATE로 중복 심사 차단, 모든 조회에 모임 ID를 함께 걸어 다른 모임 데이터 접근 방지"],
      ["거래 참조번호", "관리자 참조번호 지정·정정 API, 토큰 역할과 DB 활성 상태 이중 확인"],
      ["미납 자동 감지", "Spring Scheduler 일일 배치, UNIQUE 제약으로 다시 돌려도 중복 생성 없음"],
      ["관리자 미납 조치", "행 잠금(SELECT … FOR UPDATE OF)으로 증빙 승인과 동시 처리될 때의 불일치 방지"],
      ["모임 경고·강제 탈퇴", "일이 몰린 팀원을 돕기 위해 API와 React 화면 구현, 조건부 UPDATE로 경고 2회 상한 유지"],
      ["테스트", "JUnit5·Mockito·MockMvc로 담당 기능 테스트 97개 작성"],
    ],
    screens: [
      ["images/moava-upload.png", "납입 증빙 등록 — 파일 검증·암호화 저장 API 담당"],
      ["images/moava-review.png", "납입 현황·증빙 심사 — 승인·보완 요청 API 담당"],
      ["images/moava-warning.png", "모임장 경고·강제 탈퇴 — API와 화면 직접 구현"],
    ],
    troubles: [
      {
        title: "단위 테스트는 통과했는데 실제 호출에서 500",
        problem: "관리자 미납 API 전체가 500 오류. 로그는 Invalid bound statement (not found).",
        cause: "기능을 추가하면서 Mapper XML의 관리자 확인 SQL이 실수로 지워졌고, Mapper를 Mockito로 대신한 서비스 테스트는 이를 잡지 못했습니다.",
        solution: "SQL을 복구하고 담당 Mapper 3개의 메서드와 XML id를 하나씩 대조한 뒤, 로컬 DB로 시나리오 6가지를 직접 호출해 다시 확인했습니다.",
        lesson: "목 테스트는 로직만 검증합니다. 기능을 끝내면 실제 DB로 API를 호출해 확인합니다.",
        link: "https://github.com/Cinderelllllla/MOAVA/commit/4f010fd",
      },
      {
        title: "내 구현과 팀 알림 정책이 달랐다",
        problem: "채팅 제한·해제 때 알림을 보내도록 만들었는데, 팀 알림 코드표의 정책은 \"알림 없음\"이었습니다.",
        cause: "코드는 정상 동작했지만 팀이 정한 동작과 달랐습니다.",
        solution: "알림 호출을 빼고, 테스트가 알림을 보내지 않는지(never()) 확인하도록 바꿔 정책을 테스트로 고정했습니다.",
        lesson: "동작하는 코드와 팀이 정한 동작은 다를 수 있습니다.",
        link: "https://github.com/Cinderelllllla/MOAVA/commit/a17994d",
      },
      {
        title: "회원 1번과 관리자 1번은 다른 사람",
        problem: "회원·관리자 ID가 둘 다 1번부터 시작해, 토큰 번호만 보면 회원 1번이 관리자 1번으로 통과할 수 있었습니다.",
        cause: "번호만으로 사용자를 구분하고 있었습니다.",
        solution: "컨트롤러에서 ROLE_ADMIN을 확인하고, 서비스에서 관리자 활성 상태를 DB로 한 번 더 확인했습니다. 회원 토큰이면 403이 나는지 테스트로 검증했습니다.",
        lesson: "보안은 한 곳에만 맡기지 않습니다.",
        link: "https://github.com/Cinderelllllla/MOAVA/commit/16258a2",
      },
    ],
  },
  {
    id: "auctionbay",
    title: "AuctionBay",
    subtitle: "경매 기능을 더한 중고거래 사이트",
    period: "2026.08.10 ~ 2026.09.04",
    team: "6인 · 세미 프로젝트",
    cover: "images/ab-cover.png",
    myRole: "마이페이지 활동 내역 조회·삭제 담당, 팀 DB 관리(ERD, 공용 Oracle 서버 접속 환경)",
    summary:
      "선착순으로 거래되는 중고거래의 한계를 보완해, 판매자가 시작가와 경매 기간을 정하면 구매자들이 입찰로 경쟁하는 중고거래 웹 서비스입니다.",
    stack: ["Java 17", "Spring Boot 4.1", "Spring Security", "MyBatis", "JSP/JSTL", "Oracle"],
    github: "https://github.com/Semi-Project-Team2/AuctionBay",
    features: [
      ["활동 내역 통합", "내 게시글, 댓글, 찜, 최근 본 글을 마이페이지에서 한 번에 조회"],
      ["댓글 관리", "소프트 딜리트 방식 삭제, 작성자 본인만 삭제 가능"],
      ["게시글 관리", "내 게시글 목록, 키워드 검색, 댓글 수 표시, 수정·삭제"],
      ["최근 본 글", "Oracle MERGE로 중복 없이 갱신, 30개 초과 시 오래된 순 자동 정리"],
      ["찜 목록", "찜한 상품을 이미지와 함께 카드 형태로 조회"],
    ],
    screens: [
      ["images/ab-comments.png", "댓글 관리 — 삭제한 댓글은 \"삭제된 댓글입니다.\"로 표시"],
      ["images/ab-recent.png", "최근 본 글 — 최근 30개까지 보관, 개별·전체 삭제"],
      ["images/ab-posts.png", "게시글 관리 — 목록, 댓글 수, 검색, 수정·삭제"],
      ["images/ab-wishlist.png", "찜목록 — 찜한 상품 모아 보기"],
    ],
    screensNote: "화면 디자인은 팀원들과 함께 작업했고, 마이페이지 기능(화면 데이터 연결부터 Controller, Service, Mapper SQL까지)은 직접 구현했습니다.",
    troubles: [
      {
        title: "댓글 삭제 방식을 두 번 바꾼 이유",
        problem: "처음엔 댓글을 DB에서 완전히 지우는 방식이라, 부모 댓글을 지우면 대댓글 연결이 끊기고 지운 댓글을 되살릴 수 없었습니다.",
        cause: "1차로 내용을 \"삭제된 댓글입니다.\"로 덮어썼지만, 원래 내용이 사라지는 문제가 남았습니다.",
        solution: "내용은 그대로 두고 IS_DELETED 플래그만 바꾸는 소프트 딜리트로 바꿨고, 같은 쿼리에서 작성자 번호를 함께 확인해 본인 댓글만 지울 수 있게 했습니다.",
        lesson: "데이터를 어떻게 남길지, 누가 바꿀 수 있는지를 먼저 정하고 기능을 만듭니다.",
        link: "https://github.com/Semi-Project-Team2/AuctionBay/commit/51181e3",
      },
      {
        title: "최근 본 글이 끝없이 쌓이는 문제",
        problem: "상품을 볼 때마다 기록이 쌓여, 사용자가 직접 지우지 않으면 계속 늘어났습니다.",
        cause: "보관 개수에 제한이 없었습니다.",
        solution: "회원마다 최근 30개만 남기고, 넘치면 오래된 순으로 자동 삭제하는 쿼리를 만들었습니다.",
        lesson: "기능을 만들 때 데이터가 계속 쌓였을 때까지 생각해야 합니다.",
        link: "",
      },
    ],
  },
];

const HISTORY = [
  { period: "2026.06 ~ 2026.12", title: "KH정보교육원 Python & Elasticsearch 기반 금융솔루션 개발자 아카데미", desc: "수료 예정" },
  { period: "2026.09", title: "정보처리산업기사 필기 합격", desc: "" },
  { period: "2025.03 ~ 2026.11", title: "아이스크림 매장 아르바이트 (1년 8개월)", desc: "매장 판매, 고객 응대, 마감 정리" },
  { period: "2024.03 ~ 2026.02", title: "한국폴리텍대학 성남캠퍼스 IoT소프트웨어과 졸업", desc: "전문학사" },
];

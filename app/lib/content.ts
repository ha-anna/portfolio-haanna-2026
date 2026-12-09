// All the text on the site, in English and Korean.
// Edit wording here. Components only decide layout.
//
// Plain strings only: this object is passed to client components, so it can't
// hold functions. Where a sentence needs a value, it uses {placeholders}.
// Arrows (↗ ↓) are added by the components, not written here.

export type Lang = "en" | "ko";

export type Content = {
  meta: { title: string; description: string; ogLocale: string };
  header: {
    home: string;
    city: string;
    navLabel: string;
    projects: string;
    cases: string;
    about: string;
    contact: string;
    themeLabel: string;
    switchText: string;
    switchLabel: string;
    switchHref: string;
    switchLang: string;
  };
  hero: {
    cvHref: string;
    eyebrow: [string, string];
    greeting: string;
    headlineBefore: string;
    headlineHighlight: string;
    intro: string;
    cards: { eyebrow: string; title: string; description: string; link?: { label: string; href: string } }[];
    shuffle: string;
    deckLabel: string;
    cardStatus: string;
    cardLabel: string;
    scroll: string;
  };
  projects: {
    label: string;
    headingTop: string;
    headingBottom: string;
    problem: string;
    work: string;
    status: string;
    caseLink: string;
    repoLink: string;
    demoLink: string;
    items: { type: string; title: string; problem: string; work: string; status: string }[];
    visuals: {
      cxr: { alt: string; label: string; headline: [string, string]; captionBefore: string; captionLink: string; captionAfter: string };
      asciiLabel: string;
      aslLabel: string;
      aslPill: string;
    };
  };
  cases: {
    label: string;
    note?: string;
    pdfLink: string;
    deck: {
      pageLabel: string;
      previous: string;
      next: string;
      openPdf: string;
      loading: string;
      failed: string;
      openLink: string;
    };
  };
  about: {
    label: string;
    heading: string;
    intro: string;
    languages: string;
    meetupBefore: string;
    meetupLink: string;
    meetupAfter: string;
    experienceHeading: string;
    experience: { period: string; role: string; text: string }[];
  };
  contact: {
    cvHref: string;
    label: string;
    heading: string;
    text: string;
  };
};

const en: Content = {
  meta: {
    title: "Ha Anna | AI Products & Computer Vision",
    description:
      "Ha Anna is a software engineer in Seoul building AI products and computer vision projects. CS student at Sogang University.",
    ogLocale: "en_US",
  },
  header: {
    home: "Ha Anna — back to top",
    city: "SEOUL, KR",
    navLabel: "Main navigation",
    projects: "Projects",
    cases: "Cases",
    about: "About",
    contact: "Contact",
    themeLabel: "Switch between light and dark theme",
    switchText: "한국어",
    switchLabel: "한국어로 보기",
    switchHref: "/ko",
    switchLang: "ko",
  },
  hero: {
    cvHref: "/ha-anna-cv.pdf",
    eyebrow: ["Product Engineering", "Applied AI & Computer Vision"],
    greeting: "Hi, I’m Anna.",
    headlineBefore: "I make computers",
    headlineHighlight: "look at things.",
    intro:
      "I take AI projects all the way from the model to a live product. I’m a computer science student at Sogang, looking for an internship in product engineering or applied AI.",
    cards: [
      {
        eyebrow: "01 — PATH",
        title: "Words first, then code.",
        description:
          "I studied English, moved from Poland to Seoul, taught myself to code and worked as an engineer before starting computer science at Sogang.",
      },
      {
        eyebrow: "02 — CRAFT",
        title: "Design and code, together.",
        description:
          "I build the backend and the interface, and I care how the whole thing feels to use. Good products need both.",
      },
      {
        eyebrow: "03 — IN SEOUL",
        title: "Sundays, meetups.",
        description:
          "Most Sundays I co-host the freeCodeCamp Seoul meetup. Come say hi.",
        link: { label: "Meetup page", href: "https://www.meetup.com/fccseoul/" },
      },
    ],
    shuffle: "swipe or click",
    deckLabel: "About me, in three cards",
    cardStatus: "Card {n} of {total}: {title}",
    cardLabel: "Show card {n}",
    scroll: "Scroll to explore",
  },
  projects: {
    label: "01 — Selected work",
    headingTop: "Software, vision,",
    headingBottom: "and what’s underneath.",
    problem: "The problem",
    work: "What I did",
    status: "Where it stands",
    caseLink: "Read the case study",
    repoLink: "View repository",
    demoLink: "Try it live",
    items: [
      {
        type: "CAPSTONE · COMPUTER VISION",
        title: "VisionX CXR-CAD",
        problem:
          "Medical AI often gives a score and no reason, so nobody can tell whether it looked at the right place.",
        work:
          "I led a team of five building a tool that scores a chest X-ray for 14 findings and shows where the model looked. I built the dashboard and a faster backend, and ran the whole deployment on a server I set up, with Docker and a CI pipeline with rollback. I also found a bug that made the heatmaps ignore most of the model, and fixed it.",
        status:
          "A scan is scored in under half a second. Research prototype, not for diagnosis.",
      },
      {
        type: "BACKEND · DOCUMENT RETRIEVAL",
        title: "Knowledge Agent",
        problem:
          "A language model knows nothing about your own documents, and it may make something up when you ask.",
        work:
          "I’m building a backend where you upload PDFs and ask about them. It finds the relevant passages, ranks them again and tells a model on my own machine to answer only from those.",
        status:
          "Upload, search and chat work. Source citations and better retrieval come next.",
      },
      {
        type: "C++ · REAL-TIME IMAGE PROCESSING",
        title: "ASCII Art Camera",
        problem:
          "A webcam sends far more pixels than a screen of text can show, and each frame has to be converted before the next one arrives.",
        work:
          "I cut every frame into small blocks and read only the center pixel of each, which is much faster than averaging them. Its brightness picks the character.",
        status:
          "It runs live, with color themes and a Matrix-style rain that reacts to the camera. You can save a frame as a text file.",
      },
      {
        type: "DEEP LEARNING · UNIVERSITY PROJECT",
        title: "ASL Gesture Recognition",
        problem:
          "Sign language is central to communication for many Deaf people. We wanted to see what computer vision could do to bridge that gap.",
        work:
          "As a team of three, we trained a neural network on six letters (A, B, C, I, L and V) and connected it to a webcam.",
        status:
          "It got about 81% of validation images right. Live video was much harder, so I later started experimenting with hand tracking.",
      },
    ],
    visuals: {
      cxr: {
        alt: "Chest X-ray with a colored heatmap over the right lung showing which area influenced the model most",
        label: "VisionX CXR-CAD",
        headline: ["Where the", "model looked."],
        captionBefore: "Red marks the area that influenced the score most. X-ray: ",
        captionLink: "James Heilman, MD",
        captionAfter: ", CC BY-SA 3.0. Cropped, heatmap added.",
      },
      asciiLabel: "ASCII Art Camera demo",
      aslLabel: "Dot illustration of a hand signing the letter L in ASL",
      aslPill: "hand sign → letter L",
    },
  },
  cases: {
    label: "02 — Case studies",
    pdfLink: "Read the case study (PDF)",
    deck: {
      pageLabel: "{title}, page {page} of {total}",
      previous: "Previous page",
      next: "Next page",
      openPdf: "Open PDF",
      loading: "Loading…",
      failed: "The preview could not load. Open the PDF below.",
      openLink: "Open {url}",
    },
  },
  about: {
    label: "02 — About",
    heading: "From building products to understanding the systems behind them.",
    intro:
      "I started out studying English and taught myself to code. That detour turned into professional software work, and eventually sent me back to university to learn what's underneath.",
    languages: "I speak Polish (Native), English (C2) and Korean (C1).",
    meetupBefore: "Most Sundays, I also co-host",
    meetupLink: "freeCodeCamp Seoul",
    meetupAfter: ", so come say hi.",
    experienceHeading: "Experience & education",
    experience: [
      {
        period: "Aug 2024 – Present",
        role: "Computer Science & Engineering, Sogang University",
        text: "Dean’s List, top 1% in Fall 2024. Leading the VisionX capstone team. Expected graduation August 2028.",
      },
      {
        period: "Jan – Aug 2024",
        role: "University preparation and community",
        text: "Prepared my university application and studied math on my own. Learned Korean Sign Language and earned certificates in it. Co-hosted freeCodeCamp Seoul meetups.",
      },
      {
        period: "Jun 2023 – Jan 2024",
        role: "Software Engineer, Learn Korean In Korean",
        text: "Maintained and added features to a Korean learning web service with Vue, Nuxt and Node.js. Helped design and build a new AI conversation app in Flutter, including automated testing and deployment with GitHub Actions.",
      },
    ],
  },
  contact: {
    cvHref: "/ha-anna-cv.pdf",
    label: "03 — Contact",
    heading: "Let’s build something useful.",
    text: "I’m looking for product engineering and applied AI internships in Korea. Building something people should try? I’d love to hear about it.",
  },
};

const ko: Content = {
  meta: {
    title: "하안나 | AI 프로덕트 & 컴퓨터 비전",
    description:
      "하안나는 서울에서 AI 프로덕트와 컴퓨터 비전 프로젝트를 만드는 소프트웨어 엔지니어예요. 서강대학교 컴퓨터공학과에 재학 중이에요.",
    ogLocale: "ko_KR",
  },
  header: {
    home: "Ha Anna — 맨 위로",
    city: "서울",
    navLabel: "메인 메뉴",
    projects: "프로젝트",
    cases: "케이스 스터디",
    about: "소개",
    contact: "연락",
    themeLabel: "라이트 모드와 다크 모드 전환",
    switchText: "EN",
    switchLabel: "View in English",
    switchHref: "/",
    switchLang: "en",
  },
  hero: {
    cvHref: "/ha-anna-cv-ko.pdf",
    eyebrow: ["프로덕트 엔지니어링", "응용 AI & 컴퓨터 비전"],
    greeting: "안녕하세요, 안나예요.",
    headlineBefore: "컴퓨터에",
    headlineHighlight: "눈을 달아줘요.",
    intro:
      "AI 프로젝트를 모델에서 실제 서비스까지 끝까지 끌고 가요. 서강대에서 컴퓨터공학을 공부하고 있고, 프로덕트 엔지니어링이나 응용 AI 인턴십을 찾고 있어요.",
    cards: [
      {
        eyebrow: "01 — 걸어온 길",
        title: "말에서 코드로.",
        description:
          "영어를 전공했고, 폴란드에서 서울로 왔어요. 코딩을 독학해 개발자로 일한 뒤, 서강대에서 컴퓨터공학을 공부하고 있어요.",
      },
      {
        eyebrow: "02 — 만드는 방식",
        title: "디자인도 코드도.",
        description:
          "백엔드와 인터페이스를 모두 만들고, 제품 전체가 쓰는 느낌까지 신경 써요. 좋은 제품에는 둘 다 필요해요.",
      },
      {
        eyebrow: "03 — 서울에서",
        title: "일요일엔 밋업.",
        description:
          "일요일마다 freeCodeCamp Seoul 밋업을 함께 운영해요. 편하게 인사하러 오세요.",
        link: { label: "밋업 페이지 보기", href: "https://www.meetup.com/fccseoul/" },
      },
    ],
    shuffle: "밀거나 눌러서 넘기기",
    deckLabel: "저에 대한 카드 세 장",
    cardStatus: "카드 {total}장 중 {n}번째: {title}",
    cardLabel: "{n}번 카드 보기",
    scroll: "아래로 스크롤",
  },
  projects: {
    label: "01 — 주요 프로젝트",
    headingTop: "소프트웨어, 비전,",
    headingBottom: "그리고 그 속의 원리.",
    problem: "문제",
    work: "제가 한 일",
    status: "현재 상태",
    caseLink: "케이스 스터디 보기",
    repoLink: "저장소 보기",
    demoLink: "직접 써보기",
    items: [
      {
        type: "캡스톤 · 컴퓨터 비전",
        title: "VisionX CXR-CAD",
        problem:
          "의료 AI는 점수만 내놓고 이유는 알려주지 않는 경우가 많아서, 모델이 제대로 된 곳을 봤는지 알기 어려워요.",
        work:
          "5명이 한 팀으로 흉부 X-ray에서 14가지 소견의 점수를 매기고 모델이 어디를 봤는지 보여주는 도구를 만들었고, 저는 팀장을 맡았어요. 대시보드와 더 빠른 백엔드를 만들고, 직접 구성한 서버에 Docker와 롤백이 되는 CI 파이프라인으로 배포까지 맡았어요. 히트맵이 모델이 본 정보의 대부분을 놓치게 만드는 버그도 찾아서 고쳤어요.",
        status:
          "X-ray 한 장은 0.5초 안에 점수가 나와요. 연구용 프로토타입이며 진단용이 아니에요.",
      },
      {
        type: "백엔드 · 문서 검색",
        title: "Knowledge Agent",
        problem:
          "언어 모델은 내 문서를 전혀 모르고, 물어보면 그럴듯하게 지어낼 수도 있어요.",
        work:
          "PDF를 올리고 그 내용에 대해 질문하는 백엔드를 만들고 있어요. 관련 구절을 찾아 다시 순위를 매기고, 제 컴퓨터에서 돌아가는 모델이 그 구절만 근거로 답하게 해요.",
        status:
          "업로드, 검색, 대화는 동작해요. 출처 표시와 검색 품질 개선이 다음 단계예요.",
      },
      {
        type: "C++ · 실시간 이미지 처리",
        title: "ASCII Art Camera",
        problem:
          "웹캠은 텍스트 화면이 표현할 수 있는 것보다 훨씬 많은 픽셀을 보내고, 다음 프레임이 오기 전에 매 프레임을 변환해야 해요.",
        work:
          "프레임을 작은 블록으로 나누고, 블록마다 가운데 픽셀 하나만 읽어요. 평균을 내는 것보다 훨씬 빠르고, 그 픽셀의 밝기가 어떤 문자를 쓸지 결정해요.",
        status:
          "실시간으로 동작하고, 색상 테마와 카메라에 반응하는 매트릭스 스타일 비 효과가 있어요. 프레임을 텍스트 파일로 저장할 수도 있어요.",
      },
      {
        type: "딥러닝 · 대학 프로젝트",
        title: "ASL Gesture Recognition",
        problem:
          "수어는 많은 농인에게 핵심적인 소통 수단이에요. 컴퓨터 비전으로 그 간극을 줄일 수 있을지 알아보고 싶었어요.",
        work:
          "세 명이 한 팀으로, 여섯 글자(A, B, C, I, L, V)로 신경망을 학습시키고 웹캠에 연결했어요.",
        status:
          "검증 이미지의 약 81%를 맞혔어요. 실시간 영상은 훨씬 어려워서, 이후에 손 추적을 실험해 보기 시작했어요.",
      },
    ],
    visuals: {
      cxr: {
        alt: "오른쪽 폐 위에 색깔 히트맵이 겹쳐진 흉부 X-ray. 모델 판단에 가장 큰 영향을 준 부위를 보여줘요",
        label: "VisionX CXR-CAD",
        headline: ["모델이", "본 곳."],
        captionBefore: "빨간색은 점수에 가장 큰 영향을 준 부위예요. X-ray: ",
        captionLink: "James Heilman, MD",
        captionAfter: ", CC BY-SA 3.0. 잘라냈고 히트맵을 추가했어요.",
      },
      asciiLabel: "ASCII Art Camera 데모",
      aslLabel: "ASL 알파벳 L을 표현하는 손을 점으로 그린 일러스트",
      aslPill: "손 모양 → 글자 L",
    },
  },
  cases: {
    label: "02 — 케이스 스터디",
    note: "케이스 스터디는 영어로 작성되어 있어요.",
    pdfLink: "케이스 스터디 읽기 (PDF)",
    deck: {
      pageLabel: "{title}, {total}쪽 중 {page}쪽",
      previous: "이전 페이지",
      next: "다음 페이지",
      openPdf: "PDF 열기",
      loading: "불러오는 중…",
      failed: "미리보기를 불러오지 못했어요. 아래에서 PDF를 열어 주세요.",
      openLink: "{url} 열기",
    },
  },
  about: {
    label: "02 — 소개",
    heading: "제품을 만드는 일에서, 그 밑의 시스템을 이해하는 일로.",
    intro:
      "영어를 전공하다가 혼자 코딩을 배웠어요. 그 우회로가 실무 소프트웨어 개발로 이어졌고, 결국 밑바탕을 제대로 배우려고 다시 대학으로 돌아왔어요.",
    languages: "폴란드어(모국어), 영어(C2), 한국어(C1)를 해요.",
    meetupBefore: "일요일 대부분은",
    meetupLink: "freeCodeCamp Seoul",
    meetupAfter: " 밋업을 함께 운영하고 있으니, 편하게 인사하러 오세요.",
    experienceHeading: "경력 및 학력",
    experience: [
      {
        period: "2024년 8월 – 현재",
        role: "서강대학교 컴퓨터공학과",
        text: "2024년 가을학기 소프트웨어융합대학 상위 1%(Dean’s List). VisionX 캡스톤 팀을 이끌고 있어요. 2028년 8월 졸업 예정이에요.",
      },
      {
        period: "2024년 1월 – 8월",
        role: "대학 입학 준비 및 커뮤니티 활동",
        text: "대학 지원을 준비하면서 수학을 독학했어요. 한국 수어를 배워 자격증도 받았고, freeCodeCamp Seoul 밋업을 함께 운영했어요.",
      },
      {
        period: "2023년 6월 – 2024년 1월",
        role: "소프트웨어 엔지니어, Learn Korean In Korean",
        text: "Vue, Nuxt, Node.js로 한국어 학습 웹 서비스를 유지보수하고 기능을 추가했어요. Flutter로 만든 새 AI 대화 앱의 설계와 개발에 참여했고, GitHub Actions로 자동 테스트와 배포도 구성했어요.",
      },
    ],
  },
  contact: {
    cvHref: "/ha-anna-cv-ko.pdf",
    label: "03 — 연락",
    heading: "쓸모 있는 걸 같이 만들어요.",
    text: "한국에서 프로덕트 엔지니어링과 응용 AI 인턴십을 찾고 있어요. 사람들이 꼭 써봐야 할 무언가를 만들고 계신가요? 이야기를 듣고 싶어요.",
  },
};

export const content: Record<Lang, Content> = { en, ko };


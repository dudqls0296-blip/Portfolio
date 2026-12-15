/* =========================================================================
   KIM YOUNGBIN — PORTFOLIO CONTENT
   -------------------------------------------------------------------------
   사이트의 모든 프로젝트 · 아카이브 · 경력 · 스킬 · 연락처 정보는 이 파일
   하나에서 관리합니다. 텍스트를 고치고 저장하면 바로 반영됩니다.

   이미지 규칙
   - 이미지 경로는 index.html 기준 상대 경로입니다. (예: assets/images/...)
   - image 값을 '' (빈 문자열)로 두면 교체 가능한 플레이스홀더가 표시됩니다.
   - 새 이미지는 assets/images/ 아래에 넣고 경로만 바꾸세요.

   TODO 표시가 붙은 항목은 실제 정보로 교체가 필요한 부분입니다.
   ========================================================================= */

window.PORTFOLIO = {

  /* ---------------------------------------------------------------------
     CONTACT
     --------------------------------------------------------------------- */
  contact: {
    name: 'KIM YOUNGBIN',
    email: '',                       // TODO: 'name@example.com' 형식으로 입력
    socials: [
      { label: 'GITHUB',    url: 'https://github.com/dudqls0296-blip' },
      { label: 'INSTAGRAM', url: '' },   // TODO
      { label: 'YOUTUBE',   url: '' },   // TODO: 트레일러 업로드 채널
      { label: 'LINKEDIN',  url: '' }    // TODO
    ],
    portfolio: { label: 'PORTFOLIO PDF', url: '' } // TODO: assets/files/portfolio.pdf 등
  },

  /* ---------------------------------------------------------------------
     SELECTED WORKS
     - draft: true 인 작품은 사이트에 표시되지 않습니다 (준비 중인 작품용).
     - badges: 카드 위에 보이는 짧은 태그 / stack: 카드에 보이는 주요 도구
     - 새 작품은 아래 배열에 항목을 하나 복사해 추가하면 카드가 자동으로 생깁니다.
     - 모든 카드는 16:9 비율로 통일됩니다. 썸네일은 16:9(예: 1600×900) 이미지를 권장합니다.
     - type 값으로 필터 버튼이 자동 생성됩니다.
     - 카드를 누르면 요약 패널, 패널의 버튼으로 상세 페이지(project.html?id=<id>)
     --------------------------------------------------------------------- */
  projects: [
    {
      id: 'ashen-throne',
      badges: ['졸업작품', '총괄 개발'],   // 카드에 표시되는 짧은 태그
      stack: 'Unity 6 HDRP · C#',                 // 카드에 표시되는 주요 도구
      number: '01',
      type: 'GAME',          // 작업 영역 필터 이름 (GAME / WEB / 3D / DESIGN 등 자유롭게)
      featured: true,
      title: 'ASHEN THRONE',
      titleKr: '잿빛 왕좌',
      category: '3D BOSS ACTION GAME',
      year: '2026',
      summary: 'Unity 기반 다크 판타지 3D 보스 액션 게임.',
      role: 'LEAD GAME DEVELOPER & DESIGNER',
      tags: ['GAME DESIGN', 'WORLD BUILDING', 'CHARACTER & BOSS', '3D ASSET', 'UNITY', 'IN-GAME UI', 'TRAILER'],
      cover: 'assets/images/projects/ashen-throne/thumbnail.jpg',
      coverAlt: 'ASHEN THRONE 썸네일 — 모닥불 앞에 앉은 방랑 기사',
      // 대표 썸네일 (16:9). 더 큰 원본이 있으면 같은 이름으로 덮어쓰세요.
      thumb: 'assets/images/projects/ashen-throne/thumbnail.jpg',
      video: 'assets/video/ashen-throne-trailer.mp4',
      videoPoster: 'assets/images/projects/ashen-throne/thumbnail.jpg',

      // 상세 페이지 맨 위 "한눈에 보기" — 짧게 3~4줄
      facts: [
        { label: '장르', value: '다크 판타지 Soul-like 보스 액션' },
        { label: '역할', value: '총괄 개발 (기획 · 디자인 · 구현)' },
        { label: '엔진', value: 'Unity 6 HDRP · C#' },
        { label: '구분', value: '인덕대학교 2026 졸업작품' }
      ],
      highlights: [
        '12가지 패턴을 조합하는 2페이즈 보스 “심연의 기사”',
        '저스트 패리 · 가드 · 스태미나 · 무적 회피 기반 전투',
        '플레이어블 데모 · 시네마틱 트레일러 · 공식 홈페이지 완성'
      ],

      overview:
        '불멸의 성채 발덴무어가 하룻밤 만에 재로 무너진 세계. 철제 대검 하나를 짊어진 이름 없는 방랑 기사가 심연의 기사가 지키는 왕좌로 향하는 Soul-like 3D 보스 액션 게임입니다. 인덕대학교 게임 & VR 콘텐츠 디자인학과 2026학년도 졸업작품으로 기획부터 구현까지 총괄했습니다.',
      background:
        '정교한 패턴 학습과 한 번의 실수가 승패를 가르는 긴장감 — 다크 판타지 Soul-like 장르의 핵심 재미를 1:1 보스전 하나에 집중시켜, 졸업작품 규모에서도 완성도 높은 전투 경험을 만드는 것을 목표로 했습니다. 대사를 최소화하고 공간과 오브젝트 배치로 세계관을 읽게 하는 환경 서사를 함께 설계했습니다.',
      myRole: [
        { title: '게임 기획', text: '전투 루프, 스태미나·가드·패리 시스템, 보스전 난이도 곡선 설계' },
        { title: '세계관 및 콘텐츠 구성', text: '몰락한 성채 발덴무어와 방랑 기사·심연의 기사 서사 구축' },
        { title: '캐릭터 및 보스 디자인', text: '주인공과 2페이즈 보스 “심연의 기사” 콘셉트 및 패턴 설계' },
        { title: '3D 에셋 활용', text: 'Maya · ZBrush · Substance 3D Painter 기반 캐릭터·무기 에셋 제작 및 적용' },
        { title: 'Unity 구현', text: 'Unity 6 HDRP · C# — 플레이어 컨트롤러, 보스 FSM, 오디오 시스템' },
        { title: '인게임 UI', text: '고딕 골드 톤의 보스전 HUD와 보스 입장 UI 설계' },
        { title: '게임 트레일러', text: '시네마틱 트레일러 및 공식 프로모션 웹사이트 제작' }
      ],
      tools: ['Unity 6 (HDRP)', 'C#', 'Autodesk Maya', 'ZBrush', 'Substance 3D Painter', 'HTML / CSS / JS'],
      process: [
        { step: '01', title: 'CONCEPT', text: '“왕은 사라졌고, 왕좌는 침묵했다.” — 세계관 한 문장과 1:1 보스전 중심의 게임 구조를 먼저 정의했습니다.' },
        { step: '02', title: 'COMBAT DESIGN', text: '0.2초 저스트 패리 윈도우, 스태미나 20% 탈진 임계, 0.44초 무적 회피 등 전투 수치를 설계하고 반복 테스트했습니다.' },
        { step: '03', title: 'BOSS AI', text: '거리·쿨다운·플레이어 입력에 반응하는 FSM이 12가지 패턴을 조합하고, 체력 50% 이하에서 화염 각성 2페이즈로 전환됩니다.' },
        { step: '04', title: 'ASSET & WORLD', text: '캐릭터·무기 3D 에셋을 제작해 HDRP 환경에 배치하고, 모닥불과 유물 문양으로 환경 서사를 구성했습니다.' },
        { step: '05', title: 'FEEDBACK & UI', text: '히트스톱, 좌우 교차 발소리, 페이즈별 BGM 크로스페이드, 고딕 HUD로 타격감과 몰입을 다듬었습니다.' },
        { step: '06', title: 'PRESENTATION', text: '시네마틱 트레일러와 공식 웹사이트를 제작해 졸업작품 예심·최종 발표에 활용했습니다.' }
      ],
      result:
        'Windows PC용 플레이어블 데모와 시네마틱 트레일러, 공식 프로모션 웹사이트로 완성했습니다. 12패턴 2페이즈 보스전, 패리·가드·스태미나 기반의 전투 시스템, 페이즈 연동 오디오를 갖춘 한 편의 완결된 보스 액션 경험입니다.',
      gallery: [
        { src: 'assets/images/projects/ashen-throne/wanderer.jpg', caption: 'THE WANDERER — 주인공 3D 모델' },
        { src: 'assets/images/projects/ashen-throne/boss-knight-of-the-abyss.jpg', caption: 'THE KNIGHT OF THE ABYSS — 보스 3D 모델' },
        { src: 'assets/images/projects/ashen-throne/gameplay-combat.jpg', caption: 'IN-GAME — 보스전 전투와 HUD' },
        { src: 'assets/images/projects/ashen-throne/gameplay-explore.jpg', caption: 'IN-GAME — 성채 회랑 탐험' },
        { src: 'assets/images/projects/ashen-throne/sword-abyss.jpg', caption: 'WEAPON — 심연의 대검' },
        { src: 'assets/images/projects/ashen-throne/gameplay-survive.jpg', caption: 'IN-GAME — 보스 패턴 회피' },
        { src: 'assets/images/projects/ashen-throne/sword-iron-greatsword.jpg', caption: 'WEAPON — 철제 대검' }
      ],
      links: [
        { label: '공식 홈페이지', url: 'https://dudqls0296-blip.github.io/ASHEN-THRONE/', primary: true },
        { label: 'GITHUB', url: 'https://github.com/dudqls0296-blip/ASHEN-THRONE' }
      ]
    },

    {
      id: 'legend-sword-100',
      badges: ['Steam 출시', '팀 프로젝트'],
      stack: '',                                  // TODO: 사용 엔진 (예: Unity)
      number: '02',
      type: 'GAME',
      title: 'LEGEND SWORD 100',
      titleKr: '레전드 소드 100',
      category: 'STEAM GAME · TEAM PROJECT',
      year: '2026',
      summary: '검 한 자루를 +1에서 +100까지 강화하는 로그라이트 강화 시뮬레이션 — Steam 정식 출시.',
      role: '',                                   // TODO: 팀 내 담당 역할 (예: 기획 · 3D · 프로그래밍)
      tags: ['STEAM', 'TEAM PROJECT', 'ROGUELITE', 'SIMULATION'],
      // 이미지: 현재 Steam 스토어 이미지를 연결해 두었습니다.
      // 직접 가진 이미지를 assets/images/projects/legend-sword-100/ 에 넣고 경로를 바꾸면 더 안정적입니다.
      cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4330830/ae9fb2f47efbaedb8b32855f09752581f1deeb97/ss_ae9fb2f47efbaedb8b32855f09752581f1deeb97.1920x1080.jpg',
      coverAlt: 'Legend Sword 100 게임 스크린샷',
      thumb: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4330830/df72aa81565286608ebf00dcee6f8b6488d51acf/capsule_616x353.jpg',
      video: '',

      facts: [
        { label: '장르', value: '로그라이트 강화 시뮬레이션' },
        { label: '플랫폼', value: 'Steam (Windows)' },
        { label: '출시', value: '2026년 3월 5일' },
        { label: '개발', value: 'team swordd (팀 프로젝트)' }
      ],
      highlights: [
        '대장장이가 되어 검 한 자루를 +1 → +100까지 강화하는 100단계 도전',
        '성공할수록 확률이 낮아지고 실패하면 초기화 — 영구 성장으로 다음 도전을 강화',
        'Steam 정식 출시 및 무료 데모 공개'
      ],

      overview:
        '중세 대장간의 대장장이가 되어 검 한 자루를 +1부터 +100까지 강화하는 게임입니다. 강화에 성공할수록 다음 확률은 낮아지고, 실패하면 진행이 초기화됩니다. 얻은 자원으로 이후 확률을 영구히 높이며 어디까지 운을 걸지 선택하는, 로그라이트 선택과 영구 성장을 결합한 강화 시뮬레이션입니다. 팀 프로젝트로 개발해 Steam에 정식 출시했습니다.',
      background:
        '고전 플래시 게임 “검 키우기(Sword Enhancement)”의 중독적인 강화의 재미에서 출발해, 이를 현대적인 3D 연출과 100단계의 도전 구조로 재해석했습니다.',
      myRole: [],                                 // TODO: { title: '담당 분야', text: '구체적으로 한 일' }
      tools: [],                                  // TODO: 예) 'Unity', 'C#', 'Maya'
      process: [],                                // TODO
      result:
        '2026년 3월 Steam에 정식 출시했으며, 무료 데모도 함께 공개되어 있습니다. 한국어 인터페이스를 지원합니다.',
      gallery: [
        { src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4330830/9fa0c408953785eb9e6290a059b6fb941e48550c/header.jpg', caption: 'STEAM — 대표 이미지' },
        { src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4330830/ae9fb2f47efbaedb8b32855f09752581f1deeb97/ss_ae9fb2f47efbaedb8b32855f09752581f1deeb97.1920x1080.jpg', caption: 'IN-GAME — 스크린샷' }
      ],
      links: [
        { label: 'Steam 스토어', url: 'https://store.steampowered.com/app/4330830', primary: true },
        { label: '무료 데모', url: 'https://store.steampowered.com/app/4331080' }
      ]
    },
    {
      id: 'dodo',
      badges: ['AI 웹 서비스', '배포 중'],
      stack: 'React · TypeScript · Gemini API',
      number: '03',
      type: 'WEB DESIGN',
      title: 'DoDo 고민저장소',
      titleKr: '고민저장소',
      category: 'AI INTERACTIVE WEB PROJECT',
      year: '2026',
      summary: '사용자의 고민을 입력받아 내용을 정리하고 응답하며, 음악 추천과 오늘의 한 걸음을 건네는 웹 프로젝트.',
      role: 'WEB PLANNING · UI DESIGN · DEVELOPMENT',
      tags: ['WEB PLANNING', 'UI DESIGN', 'UX', 'AI INTEGRATION', 'WEB DEVELOPMENT'],
      cover: 'assets/images/projects/dodo/dodo-home.jpg',
      coverAlt: '고민저장소 메인 화면 — 바이닐 레코드와 “혼자 품어온 고민을, 조용히 꺼내놓는 곳.” 문구',
      thumb: 'assets/images/projects/dodo/dodo-home.jpg',
      thumbPosition: '0% 50%',   // 카드 이미지에서 보일 위치 (선택)
      video: '',

      facts: [
        { label: '분야', value: 'AI 인터랙티브 웹 서비스' },
        { label: '역할', value: '웹 기획 · UI 디자인 · 구현' },
        { label: '기술', value: 'React · TypeScript · Gemini API' },
        { label: '배포', value: 'GitHub Pages' }
      ],
      highlights: [
        '고민을 쓰면 AI가 읽고 이어지는 질문을 건넴',
        '감정 · 고민 정리와 함께 실제 발매곡 추천',
        '오늘의 작은 한 걸음과 리포트 · 보관함 저장'
      ],

      overview:
        '“혼자 품어온 고민을, 조용히 꺼내놓는 곳.” 밤에 문을 여는 개인 서재 겸 음악 감상실을 콘셉트로 한 한국어 웹사이트입니다. 사용자가 쓴 고민을 읽고 이어지는 질문을 건넨 뒤, 감정·고민 정리와 함께 실제 발매곡 추천과 오늘의 작은 한 걸음을 제안합니다.',
      background:
        '고민을 털어놓을 곳이 마땅치 않은 사람들이 부담 없이 마음을 정리할 수 있도록, 상담처럼 무겁지 않으면서도 내 문장을 실제로 읽고 반응하는 경험을 만들고자 했습니다. 해결책을 강요하기보다 음악과 작은 행동 하나로 마무리하는 흐름을 설계했습니다.',
      myRole: [
        { title: '웹 기획', text: '홈 → 고민 카테고리 → 직접 쓰기 → 이어지는 질문 → 결과 → 음악 → 리포트·보관함으로 이어지는 전체 흐름 설계' },
        { title: 'UI 디자인', text: '바이닐 레코드와 서재 무드의 비주얼 아이덴티티, 결과 리포트·발표 화면 디자인' },
        { title: '사용자 경험 구성', text: '사용자의 답에서 빠진 정보만 1~3문항으로 묻는 질문 로직, 자동재생 없는 음악 경험, 위기 표현 안내' },
        { title: 'AI 기능 연동', text: 'Google Gemini API로 감정 분석·고민 정리·답변·음악 3곡 선택 — 검증된 곡 목록 안에서만 추천하도록 응답 검증' },
        { title: '웹 구현', text: 'React · TypeScript · Vite 프런트엔드, Node 로컬 서버와 Vercel 서버리스 함수, GitHub Pages 배포' }
      ],
      tools: ['React', 'TypeScript', 'Vite', 'Google Gemini API', 'YouTube Embed', 'Vercel Serverless', 'GitHub Pages'],
      process: [
        { step: '01', title: 'FLOW', text: '고민을 꺼내고 → 질문을 주고받고 → 정리된 결과와 음악을 받는 하나의 밤의 흐름으로 사용자 여정을 정의했습니다.' },
        { step: '02', title: 'QUESTION LOGIC', text: '첫 답에서 상황·마음에 걸리는 부분·원하는 도움을 찾아내고, 빠진 것만 이어서 묻는 대화형 질문 구조를 만들었습니다.' },
        { step: '03', title: 'AI & SAFETY', text: 'AI 응답의 인용·곡 ID를 검증하고, 실패 시 가짜 문장 대신 재시도와 기본 정리를 제공했습니다. 위기 표현에는 109·1388 안내를 먼저 띄웁니다.' },
        { step: '04', title: 'MUSIC', text: '공식 채널 영상만 확인한 32곡 목록에서 고민의 맥락과 취향에 맞는 곡을 추천하고, 페이지 이동에도 끊기지 않는 전역 플레이어를 구현했습니다.' },
        { step: '05', title: 'REPORT & PRESENT', text: '결과를 리포트와 보관함으로 저장하고, 서비스를 소개하는 12장 구성의 웹 발표 화면까지 함께 제작했습니다.' }
      ],
      result:
        'GitHub Pages로 배포된 웹 서비스와 로컬 실행 버전, 서비스 소개용 웹 발표 자료로 완성했습니다. AI가 꺼져 있어도 규칙 기반 정리로 끝까지 이용할 수 있도록 설계했습니다.',
      gallery: [
        { src: 'assets/images/projects/dodo/dodo-home.jpg', caption: 'HOME — 메인 화면' },
        { src: 'assets/images/projects/dodo/dodo-write.jpg', caption: 'WRITE — 고민 카테고리 선택' },
        { src: 'assets/images/projects/dodo/dodo-present.jpg', caption: 'PRESENT — 서비스 소개 웹 발표 화면' }
      ],
      links: [
        { label: '사이트 바로가기', url: 'https://dudqls0296-blip.github.io/DoDo/', primary: true },
        { label: 'GITHUB', url: 'https://github.com/dudqls0296-blip/DoDo' }
      ]
    },

    {
      id: 'press-room',
      badges: ['총학생회 언론부', '웹 프레젠테이션'],
      stack: 'Three.js · GSAP',
      number: '04',
      type: 'WEB DESIGN',
      title: '한 권의 기록',
      titleKr: '총학생회 언론부 소개',
      category: '3D WEB PRESENTATION',
      year: '2026',
      summary: '인덕대학교 총학생회 언론부의 연말 잡지를 소개하는 3D 웹 프레젠테이션.',
      role: 'PLANNING · WEB DESIGN · DEVELOPMENT',
      tags: ['WEB DESIGN', 'PRESENTATION', 'EDITORIAL', '3D WEB'],
      cover: 'assets/images/projects/press-room/thumbnail.jpg',   // 사이트 첫 장면(3D 책상) 캡처
      coverAlt: '한 권의 기록 첫 화면 — 나무 책상 위 원고지, 카메라, 사진이 놓인 3D 장면',
      thumb: 'assets/images/projects/press-room/thumbnail.jpg',
      video: '',

      facts: [
        { label: '분야', value: '인터랙티브 3D 웹 프레젠테이션' },
        { label: '소속', value: '인덕대학교 총학생회 언론부' },
        { label: '역할', value: '언론부장 · 기획 · 디자인 · 제작' },
        { label: '구성', value: '6페이지 슬라이드 (← → 넘김)' }
      ],
      highlights: [
        '언론부 연말 잡지 “ANNUAL MAGAZINE · 2026”를 소개하는 발표용 사이트',
        '“한 해를 기록하다” — 한 권의 잡지를 넘기듯 진행되는 6페이지 구성',
        '프리미엄 매거진 브랜드 톤의 에디토리얼 디자인'
      ],

      overview:
        '인덕대학교 총학생회 언론부가 한 해 동안 만든 기록을 연말 잡지로 엮고, 이를 소개하기 위해 제작한 3D 웹 프레젠테이션입니다. “한 해를 기록하다”라는 메시지 아래 6페이지를 좌우로 넘기며 언론부의 활동과 잡지를 보여줍니다.',
      background:
        '언론부 활동과 연말 잡지를 학생들에게 소개하는 발표 자리에서, 일반 슬라이드 대신 잡지 브랜드처럼 보이는 고급스러운 웹 경험으로 전달하고자 기획했습니다.',
      myRole: [
        { title: '기획', text: '언론부 소개와 연말 잡지 발표 흐름을 6페이지 구성으로 설계' },
        { title: '웹 디자인', text: '매거진 브랜드 톤의 레이아웃 · 타이포그래피 설계' },
        { title: '구현', text: '좌우 페이지 넘김 인터랙션과 반응형 웹 구현, GitHub Pages 배포' }
      ],
      tools: ['Three.js', 'GSAP', 'HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      process: [],                                // TODO
      result:
        'GitHub Pages로 배포해 발표 현장과 모바일에서 바로 열어볼 수 있는 웹 프레젠테이션으로 완성했습니다.',
      gallery: [
        { src: 'assets/images/projects/press-room/thumbnail.jpg', caption: 'PAGE 01 — 3D 작업실 책상 위에서 시작하는 첫 장면' },
        { src: 'assets/images/projects/press-room/key-graphic.jpg', caption: '포트폴리오용 키 그래픽' }
      ],
      links: [
        { label: '사이트 바로가기', url: 'https://dudqls0296-blip.github.io/--------/', primary: true },
        { label: 'GITHUB', url: 'https://github.com/dudqls0296-blip/--------' }
      ]
    },

    {
      id: 'bb-project',
      draft: true,          // 내용이 준비되면 false 로 바꾸면 카드가 나타납니다
      badges: [],
      stack: '',
      number: '05',
      type: 'WEB DESIGN',
      title: 'BB PROJECT',
      titleKr: '',
      category: 'DIGITAL PROJECT / WEB EXPERIENCE',
      year: '',                                   // TODO
      summary: '프로젝트의 방향성과 콘텐츠를 웹 환경에서 전달하기 위해 기획하고 제작한 디지털 프로젝트.',
      role: '',                                   // TODO
      tags: ['DIGITAL PROJECT', 'WEB EXPERIENCE'],
      cover: '',                                  // TODO: assets/images/projects/bb-project/cover.jpg
      coverAlt: 'BB PROJECT 대표 이미지',
      thumb: '',
      video: '',
      facts: [],                                  // TODO: { label: '', value: '' }
      highlights: [],                             // TODO
      overview: '프로젝트의 방향성과 콘텐츠를 웹 환경에서 전달하기 위해 기획하고 제작한 디지털 프로젝트입니다.',
      background: '',                             // TODO
      myRole: [],                                 // TODO: { title: '', text: '' }
      tools: [],                                  // TODO
      process: [],                                // TODO
      result: '',                                 // TODO
      gallery: [],
      links: []                                   // TODO
    }
  ],

  /* ---------------------------------------------------------------------
     CREATIVE ARCHIVE
     - category: '3d' | 'uiux' | 'graphic' | 'web'
     - size: 'wide' (가로로 큰 칸) | 'tall' (세로로 긴 칸) | 'std' (기본)
     - image 가 비어 있는 항목은 표시되지 않습니다. 해당 분류에 작품이 없으면 필터 버튼도 숨겨집니다.
     --------------------------------------------------------------------- */
  archive: [
    { title: 'THE WANDERER', category: '3d', size: 'wide', image: 'assets/images/projects/ashen-throne/wanderer.jpg', desc: 'ASHEN THRONE 주인공 방랑 기사 3D 모델 렌더.' },
    { title: 'KNIGHT OF THE ABYSS', category: '3d', size: 'std', image: 'assets/images/projects/ashen-throne/boss-knight-of-the-abyss.jpg', desc: 'ASHEN THRONE 보스 “심연의 기사” 3D 모델 렌더.' },
    { title: 'BOSS FIGHT HUD', category: 'uiux', size: 'tall', image: 'assets/images/projects/ashen-throne/gameplay-combat.jpg', desc: 'ASHEN THRONE 인게임 보스전 HUD — 체력·스태미나 게이지와 보스 바.' },
    { title: 'ABYSS GREATSWORD', category: '3d', size: 'std', image: 'assets/images/projects/ashen-throne/sword-abyss.jpg', desc: '고딕 부조 장식의 보스 대검 3D 에셋.' },
    { title: 'GOMIN ARCHIVE — HOME', category: 'web', size: 'wide', image: 'assets/images/projects/dodo/dodo-home.jpg', desc: 'DoDo 고민저장소 메인 화면. 바이닐과 서재 무드의 웹 아이덴티티.' },
    { title: 'GOMIN ARCHIVE — WRITE', category: 'uiux', size: 'std', image: 'assets/images/projects/dodo/dodo-write.jpg', desc: '고민 카테고리 선택 화면 UI.' },
    { title: 'IRON GREATSWORD', category: '3d', size: 'std', image: 'assets/images/projects/ashen-throne/sword-iron-greatsword.jpg', desc: '주인공의 철제 대검 3D 에셋.' },
    { title: 'WEB PRESENTATION', category: 'web', size: 'std', image: 'assets/images/projects/dodo/dodo-present.jpg', desc: '고민저장소 서비스 소개용 웹 발표 화면.' }
  ],

  /* ---------------------------------------------------------------------
     EXPERIENCE — 연도(year)와 성과(achievements)를 채워주세요.
     --------------------------------------------------------------------- */
  experience: [
    { year: '', title: 'STUDENT LEADERSHIP', org: '인덕대학교 게임 & VR 콘텐츠 디자인학과', desc: '학과 학생자치 활동 및 조직 운영 경험.', achievements: [] },
    { year: '', title: 'PRESS DEPARTMENT', org: '인덕대학교 총학생회', desc: '총학생회 언론부장 활동.', achievements: [] },
    { year: '', title: 'MAGAZINE & CONTENT', org: '', desc: '매거진 기획 및 콘텐츠 제작.', achievements: [] },
    { year: '', title: 'PROJECT MANAGEMENT', org: '', desc: '프로젝트 기획, 일정 관리, 협업 및 커뮤니케이션.', achievements: [] }
  ],

  /* ---------------------------------------------------------------------
     SKILLS — 숙련도 % 대신 실제 활용 분야와 작업 경험으로 표현합니다.
     --------------------------------------------------------------------- */
  skills: [
    {
      group: 'GAME & 3D',
      tools: ['Unity', 'Autodesk Maya'],
      uses: ['3D 보스 액션 게임 구현 (Unity 6 HDRP)', '플레이어 컨트롤러 · 보스 AI(FSM) · 오디오 시스템', '캐릭터 · 무기 3D 에셋 제작 및 적용'],
      projects: ['ashen-throne']
    },
    {
      group: 'DESIGN',
      tools: ['Adobe Photoshop', 'Adobe Illustrator'],
      uses: ['매거진 · 콘텐츠 디자인', '프로젝트 비주얼 · 썸네일', '웹 그래픽 리소스'],   // 실제 작업에 맞게 수정
      projects: []
    },
    {
      group: 'WEB',
      tools: ['HTML', 'CSS', 'JavaScript'],
      uses: ['게임 공식 프로모션 웹사이트', '언론부 소개 3D 웹 프레젠테이션', 'AI 연동 웹 서비스 구현'],
      projects: ['ashen-throne', 'dodo', 'press-room']
    },
    {
      group: 'AI & CREATIVE',
      tools: ['AI 기반 콘텐츠 제작 및 활용 도구'],
      uses: ['Gemini API 기반 감정 분석 · 응답 기능 연동', 'AI 활용 기획 · 리서치 · 제작 워크플로', '콘텐츠 아이디에이션'],
      projects: ['dodo']
    }
  ]
};

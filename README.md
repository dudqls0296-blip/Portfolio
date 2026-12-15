# KIM YOUNGBIN — Digital Portfolio

> CREATIVE THINKER. DIGITAL CREATOR.
> TURNING IDEAS INTO DIGITAL EXPERIENCES.

HTML5 · CSS3 · Vanilla JavaScript로 만든 개인 포트폴리오 사이트입니다. 빌드 과정 없이 GitHub Pages에 바로 배포됩니다.

- 배포 주소 (Pages 활성화 후): https://dudqls0296-blip.github.io/Portfolio/

## 폴더 구조

```
Portfolio/
├── index.html            # 메인 (HERO · ABOUT · WORKS · CREATIVE · EXPERIENCE · SKILLS · CONTACT)
├── project.html          # 프로젝트 상세 (project.html?id=ashen-throne)
├── css/style.css         # 디자인 시스템 + 반응형
├── js/
│   ├── data.js           # ★ 모든 콘텐츠 (프로젝트 · 아카이브 · 경력 · 스킬 · 연락처)
│   ├── common.js         # 내비게이션 · 스크롤 리빌 · 라이트박스 · 맨 위로
│   ├── main.js           # 메인 페이지 렌더링 · 카테고리 필터
│   └── project.js        # 상세 페이지 렌더링
├── assets/
│   ├── images/projects/<프로젝트 id>/   # 프로젝트 이미지
│   ├── images/archive/                 # 아카이브 개별 작업물
│   ├── images/profile/                 # 프로필 사진
│   ├── video/                          # 트레일러 등 영상
│   └── favicon.svg
├── .nojekyll
├── robots.txt · sitemap.xml
└── README.md
```

## 콘텐츠 수정하기

대부분의 내용은 **`js/data.js` 한 파일**에서 고칩니다. `TODO` 주석이 달린 곳이 아직 채워야 할 부분입니다.

| 하고 싶은 일 | 방법 |
| --- | --- |
| 이메일 · SNS 입력 | `contact.email`, `contact.socials[].url` |
| 경력 연도 · 성과 입력 | `experience[].year`, `experience[].achievements` (문자열 배열) |
| BB PROJECT 채우기 | `projects` 의 `bb-project` 항목 + `assets/images/projects/bb-project/cover.jpg` |
| 새 프로젝트 추가 | `projects` 배열에 항목 복사 → `id`·`number` 변경. 상세 페이지는 자동 생성 |
| 아카이브 작업물 추가 | 이미지를 `assets/images/archive/`에 넣고 `archive` 배열에 `{ title, category, size, image, desc }` 추가 |
| 프로필 사진 | `assets/images/profile/profile.jpg` 저장 후 `index.html` ABOUT 섹션의 주석대로 `<img>`로 교체 |

- `image` / `cover` 를 빈 문자열(`''`)로 두면 교체 가능한 플레이스홀더가 표시됩니다.
- 아카이브 `category`: `3d` · `uiux` · `graphic` · `web` / `size`: `wide` · `tall` · `std`
- 이미지 권장: 가로 1600–1920px JPG(품질 80 내외) — 용량이 작을수록 로딩이 빠릅니다.

## 로컬에서 보기

`index.html`을 더블클릭해도 열립니다. (모든 스크립트가 일반 스크립트라 파일로 열어도 동작)

## GitHub Pages 배포

1. 이 폴더를 커밋 후 `main` 브랜치에 push
2. GitHub 저장소 → **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
3. 1~2분 뒤 https://dudqls0296-blip.github.io/Portfolio/ 에서 확인

© 2026 KIM YOUNGBIN. ALL RIGHTS RESERVED.

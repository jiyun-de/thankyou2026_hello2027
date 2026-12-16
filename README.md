# Thank you 2026, Hello 2027 — 우리의 여정

연말 행사 안내 웹앱입니다. 포스터 홈 화면과 주요 안내, 타임테이블, 미션 페이지로 구성돼 있어요.

- `index.html`: 페이지 전체 (HTML, CSS, JS 한 파일)
- `poster.webp`: 홈 배경 포스터
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: 홈 화면에 추가(설치)용 앱 설정

## 수정 포인트
- 패들렛 링크: `index.html`의 `const PADLET='';`에 주소를 넣으면 버튼이 열려요.
- 질문 카드 공개 시각: `OPEN_AT` (기본 2026-12-22 00:00 KST)

정적 파일이라 Netlify, GitHub Pages 등 어디든 그대로 올리면 됩니다.

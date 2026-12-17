# 제이의 포트폴리오 웹사이트

코디세이 M1 미션 "나를 소개하는 웹페이지 처음부터 만들기" 결과물입니다.
외부 라이브러리 없이 순수 HTML / CSS / JavaScript로 만든 반응형 포트폴리오 사이트예요.

## 배포 URL

- 사이트: https://jangbang37.github.io/M1-portfolio/
- 저장소: https://github.com/jangbang37/M1-portfolio

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| HTML | 시맨틱 태그 (header, nav, main, section, article, footer) |
| CSS | CSS 변수, 다크 모드 변수, Flexbox(메뉴), Grid(프로젝트 카드), 모바일 퍼스트 미디어 쿼리 |
| JavaScript | DOM 조작, addEventListener, fetch + async/await, Intersection Observer, localStorage |
| API | GitHub REST API (`https://api.github.com/users/jangbang37/repos`) |
| 배포 | GitHub Pages |

## 폴더 구조

```txt
m1-portfolio/
├── index.html      # 메인 페이지 (뼈대)
├── css/style.css   # 스타일 (옷)
├── js/main.js      # 동작 (두뇌)
├── images/         # 이미지
└── README.md       # 이 설명서
```

## 주요 기능

- 반응형: 모바일 기본, 768px(태블릿), 1024px(데스크톱) 브레이크포인트
- 햄버거 메뉴: 모바일에서 버튼으로 메뉴 열고 닫기 (`classList.toggle('active')`)
- 부드러운 스크롤: 메뉴 클릭 시 섹션으로 부드럽게 이동
- 다크 모드: 버튼으로 전환, localStorage에 저장되어 새로고침 후에도 유지, 처음 방문 시 시스템 설정 감지
- GitHub 프로젝트: API로 저장소를 가져와 카드로 표시, 로딩/성공/에러/빈 상태 UI, 언어별 필터
- 문의 폼: 빈 칸 검사, 이메일 형식 검사, 칸 아래 에러 메시지, 성공 메시지
- 보너스: 언어별 프로젝트 필터, 시스템 다크 모드 감지, Hero 한 줄 소개 타이핑 효과, Formspree로 문의 폼 실제 이메일 전송

## 기준값 (미션에서 README에 적으라고 한 값)

| 항목 | 값 |
| --- | --- |
| 스크롤 탑 버튼이 나타나는 위치 | 300px |
| 네비게이션 배경색이 바뀌는 위치 | 60px |
| 스크롤 애니메이션 threshold | 0.2 (섹션의 20%가 보이면 시작) |

## 상태 → 렌더링 흐름

1. 다크 모드 버튼 클릭 → `currentTheme` 상태 변경 → `applyTheme()`로 전체 색 변경
2. 페이지 열림/재시도 클릭 → `projectState.status` (loading/success/error/empty) 변경 → `renderProjects()`로 Projects 영역 다시 그림
3. 폼 제출/입력 → 칸마다 유효성 검사 → 에러 메시지 표시/숨김
4. 필터 버튼 클릭 → `projectState.filter` 변경 → 카드 목록 다시 그림

## 스크린샷

직접 찍어서 `images/` 폴더에 넣고 아래 경로를 맞춰 주세요.

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

## 참고

- GitHub API는 로그인 없이 시간당 60번까지만 부를 수 있어요. 너무 자주 새로고침하면 403 에러 화면이 나와요.

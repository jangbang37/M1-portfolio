// 이 파일은 웹페이지의 "두뇌"야. 누르면 움직이고, 데이터를 가져와.
// 핵심 흐름: 사용자 행동(이벤트) → 상태(기억) 바꾸기 → 화면 다시 그리기(렌더링)
// 이벤트는 HTML의 onclick이 아니라 전부 이 파일에서 addEventListener로 연결해. 왜?
//  - 역할 분리: HTML은 뼈대(구조), JS는 두뇌(동작). onclick을 쓰면 뼈대에 동작 코드가 섞여
//  - 유지보수: 동작을 고칠 때 이 파일 하나만 보면 돼
//  - 한 요소에 여러 동작을 붙이거나 뗄 수 있어 (onclick은 하나만 가능)

// ===== 0. 설정값 (여기만 바꾸면 돼) =====
// 제이의 GitHub 아이디. 이걸로 저장소 목록을 가져와
const GITHUB_USERNAME = 'jangbang37';
// 스크롤이 이만큼(px) 넘으면 "맨 위로" 버튼이 나타나
const SCROLL_TOP_LIMIT = 300;
// 스크롤이 이만큼(px) 넘으면 메뉴 배경색이 바뀌어
const HEADER_SCROLL_LIMIT = 60;
// 섹션이 20% 이상 화면에 보이면 애니메이션 시작 (0.2 = 20%)
const REVEAL_THRESHOLD = 0.2;
// 로컬스토리지(브라우저 속 작은 메모장)에 저장할 때 쓰는 이름표
const THEME_KEY = 'theme';
// 웹페이지에서 숨길 저장소 이름 목록 (jangbang372446 = 파일이 없는 빈 저장소)
const HIDDEN_REPOS = ['jangbang372446'];
// 문의 폼을 진짜 이메일로 보내 주는 Formspree 폼 아이디 (비어 있으면 보내지 않고 성공 메시지만 보여 줘)
const FORMSPREE_ID = 'xqpbljgp';

// ===== 1. 화면 요소 찾아 두기 (querySelector = "이거 찾아 줘") =====
// html 태그 (다크 모드 표시를 여기에 붙여)
const root = document.documentElement;
// 머리 부분
const header = document.querySelector('#header');
// 햄버거 버튼
const hamburger = document.querySelector('#hamburger');
// 메뉴 목록
const navMenu = document.querySelector('#nav-menu');
// 메뉴 링크들 전부 (querySelectorAll = "이런 거 다 찾아 줘")
const navLinks = document.querySelectorAll('.nav-link');
// 다크 모드 버튼
const themeToggle = document.querySelector('#theme-toggle');
// 맨 위로 버튼
const scrollTopBtn = document.querySelector('#scroll-top');
// 스크롤 애니메이션 대상 섹션들
const revealSections = document.querySelectorAll('.reveal');
// 프로젝트 카드가 그려질 곳
const projectsGrid = document.querySelector('#projects-grid');
// 필터 버튼이 그려질 곳
const filterButtons = document.querySelector('#filter-buttons');
// 문의 폼
const contactForm = document.querySelector('#contact-form');
// 성공 메시지 자리
const successMessage = document.querySelector('#success-message');
// 저작권 연도 자리
const yearEl = document.querySelector('#year');
// Footer의 GitHub 링크
const githubLink = document.querySelector('#github-link');

// ===== 2. 작은 준비 작업 =====
// 저작권 연도를 올해로 바꿔 (textContent = 글자만 바꾸기)
yearEl.textContent = new Date().getFullYear();
// Footer GitHub 링크도 설정한 아이디로 맞춰
githubLink.href = `https://github.com/${GITHUB_USERNAME}`;

// ===== 3. 햄버거 메뉴 =====
// 메뉴를 열고 닫는 함수 (화살표 함수 = function을 짧게 쓰는 방법)
const toggleMenu = () => {
  // 메뉴에 active가 없으면 붙이고, 있으면 떼 (toggle = 스위치)
  const isOpen = navMenu.classList.toggle('active');
  // 햄버거 모양도 X로 바꾸거나 되돌려
  hamburger.classList.toggle('active', isOpen);
  // 화면 읽기 프로그램에게 열림/닫힘 알려 줘
  hamburger.setAttribute('aria-expanded', String(isOpen));
// toggleMenu 끝
};

// 메뉴를 닫는 함수
const closeMenu = () => {
  // 메뉴에서 active 떼기 (remove = 빼기)
  navMenu.classList.remove('active');
  // 햄버거도 원래 모양
  hamburger.classList.remove('active');
  // 닫혔다고 알려 줘
  hamburger.setAttribute('aria-expanded', 'false');
// closeMenu 끝
};

// 햄버거 버튼을 클릭하면 toggleMenu 실행 (addEventListener = "이 일이 생기면 이걸 해")
// HTML에 onclick을 안 쓰고 여기서 연결해서, 버튼 모양(HTML)과 동작(JS)이 따로 관리돼
hamburger.addEventListener('click', toggleMenu);

// ===== 4. 부드러운 스크롤 =====
// 메뉴 링크 하나하나에 (forEach = 하나씩 돌아가며)
navLinks.forEach((link) => {
  // 클릭하면
  link.addEventListener('click', (event) => {
    // 링크의 기본 동작(바로 점프)을 막아 (preventDefault = "원래 하던 거 하지 마")
    event.preventDefault();
    // 링크의 목적지 (예: "#about")
    const targetId = link.getAttribute('href');
    // 그 목적지 섹션을 찾아
    const target = document.querySelector(targetId);
    // 섹션이 있으면 부드럽게 스크롤해서 이동
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // 휴대폰에서는 이동 후 메뉴를 닫아
    closeMenu();
  // 클릭 이벤트 끝
  });
// forEach 끝
});

// ===== 5. 스크롤할 때: 메뉴 배경 + 맨 위로 버튼 =====
// 스크롤 위치를 보고 화면을 바꾸는 함수
const handleScroll = () => {
  // 지금 얼마나 내려왔는지 (px)
  const { scrollY } = window;
  // 60px 넘으면 scrolled 붙이고, 아니면 떼 → 메뉴 배경색 변경
  header.classList.toggle('scrolled', scrollY > HEADER_SCROLL_LIMIT);
  // 300px 넘으면 show 붙이고, 아니면 떼 → 맨 위로 버튼 보이기/숨기기
  scrollTopBtn.classList.toggle('show', scrollY > SCROLL_TOP_LIMIT);
// handleScroll 끝
};

// 스크롤할 때마다 handleScroll 실행
window.addEventListener('scroll', handleScroll);
// 새로고침했을 때 이미 아래에 있을 수도 있으니 한 번 바로 실행
handleScroll();

// 맨 위로 버튼을 클릭하면
scrollTopBtn.addEventListener('click', () => {
  // 맨 위(0)로 부드럽게 이동
  window.scrollTo({ top: 0, behavior: 'smooth' });
// 클릭 끝
});

// ===== 6. 다크 모드 (상태 → 렌더링 흐름 ①) =====
// 테마를 화면에 그리는 함수 (상태를 받아 화면을 바꿔)
const applyTheme = (theme) => {
  // html에 data-theme="dark" 또는 "light"를 붙여 → CSS 변수가 바뀌어 전체 색이 바뀜
  root.setAttribute('data-theme', theme);
  // 버튼 아이콘도 바꿔 (어두우면 해, 밝으면 달)
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
// applyTheme 끝
};

// 처음 시작할 테마를 고르는 함수. 고르는 순서: ① 저장된 값 → ② 컴퓨터 설정 → ③ 라이트
const getInitialTheme = () => {
  // 메모장(로컬스토리지)에 저장된 테마가 있는지 봐
  const saved = localStorage.getItem(THEME_KEY);
  // 저장된 게 있으면 그걸 써
  if (saved) return saved;
  // 없으면 컴퓨터 설정이 다크 모드인지 확인해 (보너스: 시스템 다크 모드 감지)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  // 다크면 'dark', 아니면 'light'
  return prefersDark ? 'dark' : 'light';
// getInitialTheme 끝
};

// 상태: 지금 테마가 뭔지 기억하는 변수 (let = 나중에 바뀔 수 있는 값)
let currentTheme = getInitialTheme();
// 처음 화면에 테마 적용
applyTheme(currentTheme);

// 다크 모드 버튼을 클릭하면 (이벤트)
themeToggle.addEventListener('click', () => {
  // 상태 바꾸기: dark면 light로, light면 dark로
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  // 메모장에 저장 → 새로고침해도 기억해
  localStorage.setItem(THEME_KEY, currentTheme);
  // 화면 다시 그리기
  applyTheme(currentTheme);
// 클릭 끝
});

// ===== 7. 스크롤 애니메이션 (Intersection Observer = "화면에 들어왔는지 지켜보는 관찰자") =====
// 흐름: 섹션은 처음에 .reveal(투명) → 관찰자가 지켜봄 → 20% 보이면 .visible 붙임 → CSS가 스르륵 → 관찰 끝
// 관찰자를 만들어
const observer = new IntersectionObserver((entries) => {
  // 관찰 결과를 하나씩 확인
  entries.forEach(({ isIntersecting, target }) => {
    // 화면에 들어오지 않았으면 아무것도 안 해
    if (!isIntersecting) return;
    // 화면에 들어왔으면 visible 붙여 → CSS가 스르륵 보여 줘
    target.classList.add('visible');
    // 한 번 보였으면 더 지켜볼 필요 없어
    observer.unobserve(target);
  // forEach 끝
  });
// 20% 보이면 실행
}, { threshold: REVEAL_THRESHOLD });

// 애니메이션 섹션 하나하나를 관찰 시작
revealSections.forEach((section) => observer.observe(section));

// ===== 8. GitHub 프로젝트 (상태 → 렌더링 흐름 ②, ④) =====
// 상태: 프로젝트 영역이 지금 어떤 상황인지 기억하는 상자
const projectState = {
  // 'loading'(불러오는 중) / 'success'(성공) / 'error'(실패) / 'empty'(비어 있음)
  status: 'loading',
  // 가져온 저장소 목록
  repos: [],
  // 지금 고른 언어 필터 ('All' = 전부)
  filter: 'All',
  // 에러가 났을 때 이유
  errorMessage: '',
// projectState 끝
};

// 글자 안에 <, > 같은 기호가 있어도 안전하게 바꿔 주는 함수 (나쁜 코드가 실행되지 않게)
const escapeHTML = (text) =>
  // 위험한 기호 5개를 안전한 글자로 바꿔
  String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

// 저장소 하나를 카드 HTML로 바꾸는 함수
const createCard = (repo) => {
  // 구조분해 할당: repo 상자에서 필요한 값만 꺼내 (이름, 설명, 링크, 별, 언어)
  const { name, description, html_url: url, stargazers_count: stars, language } = repo;
  // article = 카드 하나만 떼어 내도 뜻이 통하는 독립 내용이라 article로 감쌌어
  // 템플릿 리터럴(` `): 글자 안에 ${값}을 끼워 넣어 HTML을 만들어
  return `
    <article class="project-card">
      <h3>${escapeHTML(name)}</h3>
      <p class="project-desc">${escapeHTML(description || '설명이 없습니다.')}</p>
      <div class="project-meta">
        <span>💻 ${escapeHTML(language || '기타')}</span>
        <span>⭐ ${stars}</span>
      </div>
      <a href="${escapeHTML(url)}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
// createCard 끝
};

// 언어 필터 버튼을 그리는 함수
const renderFilters = () => {
  // 성공 상태가 아니면 필터 버튼을 비워
  if (projectState.status !== 'success') {
    // 비우기
    filterButtons.innerHTML = '';
    // 함수 끝내기
    return;
  // if 끝
  }
  // 저장소들의 언어만 뽑아(map) → 중복 없애기(Set) → 배열로
  const languages = [...new Set(projectState.repos.map((repo) => repo.language || '기타'))];
  // 맨 앞에 'All' 붙이고, 언어마다 버튼 HTML 만들어서(map) 이어 붙여(join)
  filterButtons.innerHTML = ['All', ...languages]
    // 버튼 하나씩 만들기. 지금 고른 필터면 active 붙여
    .map((lang) => `<button type="button" class="filter-btn ${lang === projectState.filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">${escapeHTML(lang)}</button>`)
    // 배열을 한 덩어리 글자로
    .join('');
// renderFilters 끝
};

// 상태를 보고 프로젝트 영역을 그리는 함수 (렌더링)
const renderProjects = () => {
  // 구조분해 할당으로 상태 값 꺼내기
  const { status, repos, filter, errorMessage } = projectState;

  // 1) 로딩 상태: 스피너 + "로딩 중..."
  if (status === 'loading') {
    // 스피너 그리기
    projectsGrid.innerHTML = '<div class="status-box"><div class="spinner"></div><p>로딩 중...</p></div>';
  // 2) 에러 상태: 메시지 + 재시도 버튼
  } else if (status === 'error') {
    // 에러 화면 그리기
    projectsGrid.innerHTML = `
      <div class="status-box error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn-primary" id="retry-btn">다시 시도</button>
      </div>
    `;
  // 3) 빈 상태: 저장소가 하나도 없을 때
  } else if (status === 'empty') {
    // 빈 화면 그리기
    projectsGrid.innerHTML = '<div class="status-box"><p>표시할 프로젝트가 없습니다.</p></div>';
  // 4) 성공 상태: 카드 목록
  } else {
    // filter: 'All'이면 전부, 아니면 고른 언어만 남겨 (전: 내 저장소 전체 → 후: 고른 언어 저장소만)
    const visibleRepos = repos.filter((repo) => filter === 'All' || (repo.language || '기타') === filter);
    // map: 저장소 하나하나를 카드 HTML로 바꾸고 join으로 이어 붙여 (전: 저장소 데이터 배열 → 후: 카드 HTML 글자 한 덩어리)
    projectsGrid.innerHTML = visibleRepos.map(createCard).join('');
  // if 끝
  }

  // 필터 버튼도 상태에 맞게 다시 그려
  renderFilters();
// renderProjects 끝
};

// 상태를 바꾸고 바로 다시 그리는 함수 (상태 변경 → 렌더링을 한 번에)
// 역할: "상태가 바뀌면 화면도 꼭 다시 그린다"를 약속하는 함수. 다시 그리는 범위는 Projects 카드와 필터 버튼뿐이야
const setProjectState = (changes) => {
  // 기존 상태에 바뀐 것만 덮어써 (Object.assign = 상자에 새 값 넣기)
  Object.assign(projectState, changes);
  // 화면 다시 그리기
  renderProjects();
// setProjectState 끝
};

// GitHub에서 저장소 목록을 가져오는 함수 (async = 기다려야 하는 일이 있는 함수)
const fetchRepos = async () => {
  // 먼저 상태를 '로딩'으로 → 스피너가 보여
  setProjectState({ status: 'loading', filter: 'All' });
  // try = 일단 해 봐
  try {
    // GitHub에 요청을 보내고 답이 올 때까지 기다려 (await = 기다려)
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    // 403 = 너무 자주 물어봐서 막힘(시간당 60회 제한)
    if (response.status === 403) throw new Error('GitHub 요청 한도를 넘었어요. 잠시 후 다시 시도해 주세요.');
    // 404 = 그런 아이디가 없음
    if (response.status === 404) throw new Error('GitHub 아이디를 찾을 수 없어요.');
    // 그 밖의 실패
    if (!response.ok) throw new Error(`요청 실패 (상태 코드: ${response.status})`);
    // 답장을 자바스크립트가 읽을 수 있는 모양(JSON)으로 바꿔
    const data = await response.json();
    // 남의 저장소를 복사(fork)한 것과 숨기기 목록에 있는 저장소는 빼고 내 것만 남겨
    const myRepos = data.filter((repo) => !repo.fork && !HIDDEN_REPOS.includes(repo.name));
    // [성공 분기] 여기까지 왔으면 요청 성공! 하나도 없으면 '빈 상태', 있으면 '성공 상태'로
    setProjectState(myRepos.length === 0 ? { status: 'empty', repos: [] } : { status: 'success', repos: myRepos });
  // catch = 실패하면 여기로 와
  } catch (error) {
    // [실패 분기] 상태를 '에러'로 → 에러 메시지 + 재시도 버튼이 보여
    setProjectState({ status: 'error', errorMessage: error.message });
  // try/catch 끝
  }
// fetchRepos 끝
};

// 프로젝트 영역 안에서 클릭이 생기면 (재시도 버튼은 나중에 생기니까 부모에서 지켜봐)
// 이벤트 위임: 나중에 JS가 새로 만드는 버튼마다 리스너를 달지 않고, 항상 있는 부모에 한 번만 달아. 다시 그려져도 리스너를 또 달 필요가 없어
projectsGrid.addEventListener('click', (event) => {
  // 누른 게 재시도 버튼이면 다시 가져와
  if (event.target.id === 'retry-btn') fetchRepos();
// 클릭 끝
});

// 필터 버튼 묶음에서 클릭이 생기면 (이벤트) → 이것도 이벤트 위임: 필터 버튼들은 JS가 그때그때 새로 그리니까 부모에서 한 번만 지켜봐
filterButtons.addEventListener('click', (event) => {
  // 누른 곳에서 가장 가까운 필터 버튼을 찾아
  const button = event.target.closest('.filter-btn');
  // 버튼이 아니면 무시
  if (!button) return;
  // 상태 바꾸기: 고른 언어로 → 화면 다시 그리기
  setProjectState({ filter: button.dataset.lang });
// 클릭 끝
});

// 페이지가 열리면 바로 GitHub 저장소를 가져와
fetchRepos();

// ===== 9. 타이핑 효과 (보너스) =====
// 한 줄 소개 글자를 찾아
const typingEl = document.querySelector('#typing-text');
// HTML에 적어 둔 원래 문장을 기억해 둬
const typingMessage = typingEl.textContent;
// 한 글자 치는 데 걸리는 시간 (밀리초, 1000 = 1초)
const TYPING_SPEED = 80;
// 지금까지 몇 글자 쳤는지 세는 숫자 (상태)
let typedCount = 0;

// 한 글자씩 화면에 쓰는 함수
const typeNextLetter = () => {
  // 상태 바꾸기: 한 글자 더
  typedCount += 1;
  // 화면 다시 그리기: 앞에서부터 typedCount 글자만 보여 줘 (slice = 잘라 오기)
  typingEl.textContent = typingMessage.slice(0, typedCount);
  // 아직 다 안 쳤으면 잠깐 뒤에 다음 글자 (setTimeout = 타이머)
  if (typedCount < typingMessage.length) setTimeout(typeNextLetter, TYPING_SPEED);
  // 다 쳤으면 깜빡이는 커서를 멈춰
  else typingEl.classList.add('done');
// typeNextLetter 끝
};

// 움직임 줄이기를 켠 사람에게는 타이핑 효과 없이 바로 보여 줘
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// 움직임이 괜찮은 사람이면
if (!reduceMotion) {
  // 글자를 먼저 비우고
  typingEl.textContent = '';
  // 커서 보이게 typing 클래스 붙이고
  typingEl.classList.add('typing');
  // 0.5초 뒤 타이핑 시작
  setTimeout(typeNextLetter, 500);
// if 끝
}

// ===== 10. 문의 폼 검사 (상태 → 렌더링 흐름 ③) =====
// 이메일 모양 검사 규칙 (정규식: 글자@글자.글자 모양인지)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 칸마다 검사 규칙 목록 (id: 칸 이름, check: 검사 함수)
const fields = [
  // 이름: 비어 있으면 안 돼
  { id: 'name', check: (value) => (value ? '' : '이름을 입력해 주세요.') },
  // 이메일: 비어 있으면 안 되고, 이메일 모양이어야 해
  { id: 'email', check: (value) => (!value ? '이메일을 입력해 주세요.' : EMAIL_PATTERN.test(value) ? '' : '이메일을 정확하게 입력해 주세요. (예: name@email.com)') },
  // 메시지: 비어 있으면 안 돼
  { id: 'message', check: (value) => (value ? '' : '메시지를 입력해 주세요.') },
// 목록 끝
];

// 칸 하나를 검사하고 에러 메시지를 그리는 함수. 통과하면 true
const validateField = ({ id, check }) => {
  // 입력 칸 찾기
  const input = document.querySelector(`#${id}`);
  // 에러 메시지 자리 찾기
  const errorEl = document.querySelector(`#${id}-error`);
  // 앞뒤 공백 빼고 검사 → 에러 글자 (없으면 빈 글자)
  const error = check(input.value.trim());
  // 에러 메시지 그리기 (없으면 지워져)
  errorEl.textContent = error;
  // 에러가 있으면 빨간 테두리(invalid) 붙이고, 없으면 떼
  input.classList.toggle('invalid', Boolean(error));
  // 에러가 없으면 통과(true)
  return !error;
// validateField 끝
};

// 칸마다 입력(input) 이벤트를 연결 → 에러가 난 칸은 글자를 고치는 즉시 다시 검사해서, 맞으면 에러가 바로 사라져
fields.forEach((field) => {
  // 입력 칸 찾기
  const input = document.querySelector(`#${field.id}`);
  // 칸을 다 쓰고 다른 곳을 누르면(blur = 칸에서 빠져나감) 바로 검사해서, 보내기 전에도 틀린 걸 알려 줘
  input.addEventListener('blur', () => validateField(field));
  // 글자를 칠 때마다
  input.addEventListener('input', () => {
    // 공백(스페이스)만 친 경우인지 확인 (글자는 있는데 앞뒤 공백을 빼면 아무것도 없음)
    const onlySpaces = input.value.length > 0 && input.value.trim() === '';
    // 이미 에러가 떠 있는 칸이거나 공백만 친 칸이면 바로 다시 검사 (그 외에는 처음부터 빨간 글씨로 혼내지 않게)
    if (input.classList.contains('invalid') || onlySpaces) validateField(field);
    // 새로 입력하면 이전 성공 메시지는 지워
    successMessage.textContent = '';
  // input 끝
  });
// forEach 끝
});

// 폼을 제출(submit)하면 (async = 메시지를 보내고 답을 기다려야 해서)
contactForm.addEventListener('submit', async (event) => {
  // 기본 동작(페이지 새로고침)을 막아
  event.preventDefault();
  // 모든 칸을 검사(map)해서, 전부 통과했는지(every) 확인
  const isValid = fields.map(validateField).every(Boolean);
  // 하나라도 틀리면 성공 메시지 지우고 멈춰
  if (!isValid) {
    // 성공 메시지 지우기
    successMessage.textContent = '';
    // 함수 끝내기
    return;
  // if 끝
  }
  // 모두 통과! 입력 칸 세 개의 값을 꺼내 상자(객체)로 묶어
  const formData = {
    // 이름
    name: document.querySelector('#name').value.trim(),
    // 이메일
    email: document.querySelector('#email').value.trim(),
    // 메시지
    message: document.querySelector('#message').value.trim(),
  // 상자 끝
  };

  // Formspree 주소가 아직 없으면 보내지 않고 성공 메시지만 보여 줘 (연습용)
  if (!FORMSPREE_ID) {
    // 성공 메시지
    successMessage.textContent = `${formData.name}님, 메시지가 잘 전송되었습니다! 감사합니다 😊`;
    // 입력 칸 비우기
    contactForm.reset();
    // 함수 끝내기
    return;
  // if 끝
  }

  // 보내기 버튼 찾기
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  // 두 번 누르지 못하게 버튼 잠그기
  submitBtn.disabled = true;
  // 상태 표시: 보내는 중
  successMessage.textContent = '보내는 중...';
  // try = 일단 보내 봐
  try {
    // Formspree에 메시지를 택배처럼 보내 (method: 'POST' = "이거 받아 줘")
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      // 보내기 방식
      method: 'POST',
      // 내용이 JSON 모양이고, 답도 JSON으로 달라고 알려 줘
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      // 상자를 JSON 글자로 바꿔서 실어 보내
      body: JSON.stringify(formData),
    // fetch 설정 끝
    });
    // 실패 답장이면 catch로 보내
    if (!response.ok) throw new Error(`전송 실패 (상태 코드: ${response.status})`);
    // 성공 메시지
    successMessage.textContent = `${formData.name}님, 메시지가 잘 전송되었습니다! 감사합니다 😊`;
    // 입력 칸 비우기
    contactForm.reset();
  // catch = 실패하면 여기로 와
  } catch (error) {
    // 실패 메시지 보여 주기
    successMessage.textContent = `메시지를 보내지 못했어요. 잠시 후 다시 시도해 주세요. (${error.message})`;
  // finally = 성공이든 실패든 마지막에 꼭 해
  } finally {
    // 버튼 다시 풀기
    submitBtn.disabled = false;
  // try 끝
  }
// submit 끝
});

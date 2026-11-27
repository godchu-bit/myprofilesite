(() => {
  const root = document.documentElement;

  // 연도 표시
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- 테마 (다크/라이트) ----------
  const THEME_KEY = 'theme';
  const applyTheme = (mode) => root.classList.toggle('dark', mode === 'dark');

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (_) { /* 저장소 사용 불가 시 무시 */ }
  applyTheme(savedTheme || 'dark');

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* 무시 */ }
  });

  // ---------- 모바일 메뉴 ----------
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const ICON_OPEN = '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />';
  const ICON_CLOSE = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M6 18L18 6" />';

  const setMenu = (open) => {
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    menuIcon.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
  };

  menuBtn?.addEventListener('click', () => {
    setMenu(mobileMenu.classList.contains('hidden'));
  });
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // ---------- 스크롤 시 네비 배경 & 현재 섹션 하이라이트 ----------
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = document.querySelectorAll('a.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => sectionObserver.observe(s));

  // ---------- 스크롤 등장 애니메이션 & 스킬 바 ----------
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');

      // 스킬 바 채우기
      entry.target.querySelectorAll('.skill-bar').forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      if (entry.target.classList.contains('skill-bar')) {
        entry.target.style.width = `${entry.target.dataset.level}%`;
      }

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ---------- 포트폴리오 필터 ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#portfolio-grid [data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ---------- 비밀 연락처 카드 ----------
  const secretCard = document.getElementById('secret-card');
  const secretMsg = document.getElementById('secret-msg');
  secretCard?.addEventListener('click', () => {
    secretMsg.textContent = '궁금하시죠? 🔥 특별한 연락은 은밀하게 따로 안내드릴게요.';
    secretMsg.classList.remove('text-slate-500');
    secretMsg.classList.add('text-brand-500', 'font-medium');

    secretCard.classList.remove('shake');
    // reflow로 애니메이션 재시작
    void secretCard.offsetWidth;
    secretCard.classList.add('shake');
  });
})();

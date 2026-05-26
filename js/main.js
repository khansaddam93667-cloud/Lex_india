document.addEventListener('DOMContentLoaded', () => {
  // --- Dark Mode Toggle ---
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.documentElement;

  // Check local storage for theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.setAttribute('data-theme', 'dark');
    updateThemeIcon('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  }

  // --- Disclaimer Modal ---
  const modal = document.getElementById('disclaimer-modal');
  const acceptBtn = document.getElementById('accept-disclaimer');

  if (modal && acceptBtn) {
    if (!sessionStorage.getItem('disclaimerAccepted')) {
      modal.classList.add('show');
    }

    acceptBtn.addEventListener('click', () => {
      modal.classList.remove('show');
      sessionStorage.setItem('disclaimerAccepted', 'true');
    });
  }

  // --- Back to Top Button ---
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Supreme Court Cases Filter ---
  const caseSearch = document.getElementById('case-search');
  const yearFilter = document.getElementById('year-filter');
  const subjectFilter = document.getElementById('subject-filter');
  const caseCards = document.querySelectorAll('.case-card');

  function filterCases() {
    const searchTerm = caseSearch ? caseSearch.value.toLowerCase() : '';
    const selectedYear = yearFilter ? yearFilter.value : 'all';
    const selectedSubject = subjectFilter ? subjectFilter.value : 'all';

    caseCards.forEach(card => {
      const title = card.querySelector('.case-title').textContent.toLowerCase();
      const summary = card.querySelector('.case-summary').textContent.toLowerCase();
      const year = card.getAttribute('data-year');
      const subject = card.getAttribute('data-subject');

      const matchesSearch = title.includes(searchTerm) || summary.includes(searchTerm);
      const matchesYear = selectedYear === 'all' || year === selectedYear;
      const matchesSubject = selectedSubject === 'all' || subject === selectedSubject;

      if (matchesSearch && matchesYear && matchesSubject) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  if (caseSearch) caseSearch.addEventListener('input', filterCases);
  if (yearFilter) yearFilter.addEventListener('change', filterCases);
  if (subjectFilter) subjectFilter.addEventListener('change', filterCases);

  // --- Global Search (Home Page) ---
  const globalSearchBtn = document.getElementById('global-search-btn');
  const globalSearchInput = document.getElementById('global-search');

  if (globalSearchBtn && globalSearchInput) {
    globalSearchBtn.addEventListener('click', () => {
      const term = globalSearchInput.value.toLowerCase();
      if (term) {
        // Redirect to supreme court page with search param
        window.location.href = `pages/supreme-court.html?search=${encodeURIComponent(term)}`;
      }
    });

    globalSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        globalSearchBtn.click();
      }
    });
  }

  // Handle URL params for search on supreme court page
  if (window.location.pathname.includes('supreme-court.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    if (searchParam && caseSearch) {
      caseSearch.value = searchParam;
      filterCases();
    }
  }

  // --- Accordion Logic ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      // Close all others
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      // Toggle current
      item.classList.toggle('active');
    });
  });

  // --- Tabs Logic ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // --- Traffic Fine Calculator ---
  const calcBtn = document.getElementById('calc-btn');
  const violationSelect = document.getElementById('violation-select');
  const vehicleSelect = document.getElementById('vehicle-select');
  const calcResult = document.getElementById('calc-result');

  if (calcBtn && violationSelect && calcResult) {
    const fines = {
      'drunk': '₹10,000 and/or 6 months imprisonment',
      'helmet': '₹1,000 + License disqualification for 3 months',
      'seatbelt': '₹1,000',
      'speeding_lmv': '₹1,000 to ₹2,000',
      'speeding_hmv': '₹2,000 to ₹4,000',
      'signal': '₹1,000 to ₹5,000',
      'phone': '₹1,000 to ₹5,000',
      'nolicense': '₹5,000'
    };

    calcBtn.addEventListener('click', () => {
      const violation = violationSelect.value;
      const vehicle = vehicleSelect ? vehicleSelect.value : 'lmv';

      if (!violation) {
        calcResult.textContent = 'Please select a violation.';
        return;
      }

      let key = violation;
      if (violation === 'speeding') {
        key = `speeding_${vehicle}`;
      }

      const fineAmount = fines[key] || 'Fine amount not found.';
      calcResult.innerHTML = `Estimated Penalty:<br><span style="color:var(--secondary-color); font-size:2rem;">${fineAmount}</span>`;
    });

    // Toggle vehicle select based on violation
    violationSelect.addEventListener('change', () => {
      if (violationSelect.value === 'speeding' && vehicleSelect) {
        vehicleSelect.parentElement.classList.remove('hidden');
      } else if (vehicleSelect) {
        vehicleSelect.parentElement.classList.add('hidden');
      }
    });
    // Trigger initial state
    if(violationSelect.value !== 'speeding' && vehicleSelect) {
      vehicleSelect.parentElement.classList.add('hidden');
    }
  }
});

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
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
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
        vehicleSelect.parentElement.style.display = 'block';
      } else if (vehicleSelect) {
        vehicleSelect.parentElement.style.display = 'none';
      }
    });
    // Trigger initial state
    if(violationSelect.value !== 'speeding' && vehicleSelect) {
      vehicleSelect.parentElement.style.display = 'none';
    }
  }
});

  // --- AI Chatbot Logic ---
  const chatbotHeader = document.querySelector('.chatbot-header');
  const chatbotBody = document.getElementById('chatbot-body');
  const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const chatMessages = document.getElementById('chat-messages');

  if (chatbotHeader && chatbotBody) {
    chatbotHeader.addEventListener('click', () => {
      chatbotBody.classList.toggle('collapsed');
      chatbotToggleBtn.textContent = chatbotBody.classList.contains('collapsed') ? '▲' : '▼';
    });

    const addMessage = (text, sender) => {
      const msgDiv = document.createElement('div');
      msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
      msgDiv.textContent = text;
      chatMessages.appendChild(msgDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleChatSubmit = async () => {
      const text = chatInput.value.trim();
      if (!text) return;

      addMessage(text, 'user');
      chatInput.value = '';

      // Placeholder for AI API Call (OpenAI/Claude)
      // In a real application, you would make a fetch() call to your backend
      // which then calls the OpenAI/Claude API, determining the language (English/Hindi).

      addMessage('Thinking... (AI API Placeholder)', 'bot');

      setTimeout(() => {
        // Remove the "Thinking..." message
        chatMessages.removeChild(chatMessages.lastChild);

        let response = "I am an AI assistant. I have received your query. In a production environment, this response would come from the Claude/OpenAI API.";

        // Simple mock detection for Hindi characters
        const hindiRegex = /[\u0900-\u097F]/;
        if (hindiRegex.test(text)) {
          response = "मैं एक एआई सहायक हूँ। मुझे आपका प्रश्न मिल गया है। उत्पादन परिवेश में, यह उत्तर क्लॉड/ओपनएआई एपीआई से आएगा।";
        }

        addMessage(response, 'bot');
      }, 1000);
    };

    if (chatSendBtn) {
      chatSendBtn.addEventListener('click', handleChatSubmit);
    }

    if (chatInput) {
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          handleChatSubmit();
        }
      });
    }
  }

  // --- Supreme Court Offline Data Loading ---
  const casesGrid = document.querySelector('.cases-grid');
  if (casesGrid && window.location.pathname.includes('supreme-court.html')) {
    // Clear static HTML cases to load from JSON
    casesGrid.innerHTML = '';

    fetch('../data/cases.json')
      .then(response => response.json())
      .then(cases => {
        cases.forEach(caseData => {
          const caseEl = document.createElement('div');
          caseEl.className = 'case-card landmark';
          caseEl.setAttribute('data-year', caseData.year);
          caseEl.setAttribute('data-subject', caseData.subject);

          caseEl.innerHTML = `
            <h3 class="case-title">${caseData.title}</h3>
            <div class="case-meta">Citation: ${caseData.citation} | ${caseData.bench}</div>
            <p class="case-summary"><strong>Summary:</strong> ${caseData.summary}</p>
            <p><strong>Why It Matters:</strong> ${caseData.whyItMatters}</p>
            <span class="tag">${caseData.tag}</span>
          `;
          casesGrid.appendChild(caseEl);
        });

        // Re-run filter logic to initialize display properly if there was a URL search param
        filterCases();
      })
      .catch(err => {
        console.error('Error loading offline cases:', err);
        casesGrid.innerHTML = '<p>Error loading offline cases. Please ensure data/cases.json exists and you are running a local server.</p>';
      });
  }

  // --- Indian Kanoon API Integration ---
  const kanoonSearchBtn = document.getElementById('kanoon-search-btn');
  const kanoonSearchInput = document.getElementById('kanoon-search-input');
  const kanoonResults = document.getElementById('kanoon-results');

  if (kanoonSearchBtn && kanoonSearchInput && kanoonResults) {
    kanoonSearchBtn.addEventListener('click', async () => {
      const query = kanoonSearchInput.value.trim();
      if (!query) return;

      kanoonResults.innerHTML = '<p>Searching Indian Kanoon...</p>';

      try {
        // Construct the API URL. Note: A valid authorization token is normally required.
        // We use the open endpoint structure as requested, handling potential CORS or auth errors gracefully.
        const url = `https://api.indiankanoon.org/search/?formInput=${encodeURIComponent(query)}`;

        const response = await fetch(url, {
          method: 'GET',
          // headers: { 'Authorization': 'Token YOUR_API_TOKEN' } // Requires actual token for prod
        });

        if (!response.ok) {
          throw new Error(`API Error: ${response.status} (Note: Indian Kanoon API requires an Authorization token. This is a frontend placeholder.)`);
        }

        const data = await response.json();

        if (data.docs && data.docs.length > 0) {
          kanoonResults.innerHTML = '';
          data.docs.forEach(doc => {
            const div = document.createElement('div');
            div.style.borderBottom = '1px solid var(--border-color)';
            div.style.padding = '10px 0';
            div.innerHTML = `
              <h4 style="color:var(--primary-color);"><a href="https://indiankanoon.org/doc/${doc.tid}/" target="_blank" style="text-decoration:none; color:inherit;">${doc.title}</a></h4>
              <p style="font-size:0.85rem; color:#666;">Document ID: ${doc.tid}</p>
              <div style="font-size:0.9rem;">${doc.headline || 'No summary available.'}</div>
            `;
            kanoonResults.appendChild(div);
          });
        } else {
          kanoonResults.innerHTML = '<p>No results found on Indian Kanoon.</p>';
        }
      } catch (error) {
        kanoonResults.innerHTML = `<p style="color:red;">Error: ${error.message}</p>
          <p style="font-size:0.8rem;">(In a production app, the fetch call to https://api.indiankanoon.org/ requires a valid server-side proxy or authorized token).</p>`;
      }
    });

    kanoonSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') kanoonSearchBtn.click();
    });
  }

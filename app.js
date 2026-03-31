/* ═══════════════════════════════════════════════════════
   app.js — ਕਹਾਣੀਆਂ  Main Application Logic
   ═══════════════════════════════════════════════════════ */

'use strict';

const App = (() => {

  /* ─── State ─────────────────────────────────────────── */
  let currentStory   = null;   // full story object
  let currentIsGuru  = false;  // guru or general story?
  let quizAnswers    = [];     // [true/false, true/false]
  let activeCategory = 'all';  // current filter tab

  /* ─── All general stories (combined) ────────────────── */
  const allStories = () => [
    ...(typeof animalStories      !== 'undefined' ? animalStories      : []),
    ...(typeof panchtantraStories !== 'undefined' ? panchtantraStories : []),
    ...(typeof familyStories      !== 'undefined' ? familyStories      : []),
  ];

  /* ─── Guru stories ───────────────────────────────────── */
  const allGuruStories = () =>
    typeof guruStories !== 'undefined' ? guruStories : [];

  /* ═══════════════════════════════════════════════════════
     INIT — splash then home
  ═══════════════════════════════════════════════════════ */
  function init() {
    setTimeout(() => {
      showScreen('home');
      renderGuruScroll();
      renderGrid('all');
      wireSearch();
      wireCategoryTabs();
      wireBackButton();
      wirePopupClose();
    }, 1800);
  }

  /* ═══════════════════════════════════════════════════════
     SCREEN NAVIGATION
  ═══════════════════════════════════════════════════════ */
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('screen-' + name);
    if (el) {
      el.classList.add('active');
      el.scrollTop = 0;
    }
  }

  function goHome() {
    currentStory  = null;
    currentIsGuru = false;
    quizAnswers   = [];
    updateProgressBar(0);
    showScreen('home');
  }

  /* ═══════════════════════════════════════════════════════
     RENDER GURU HORIZONTAL SCROLL
  ═══════════════════════════════════════════════════════ */
  function renderGuruScroll() {
    const container = document.getElementById('guru-scroll');
    if (!container) return;
    container.innerHTML = allGuruStories().map(s => `
      <div class="guru-card" role="listitem" tabindex="0"
           onclick="App.openStory('${s.id}', true)"
           onkeydown="if(event.key==='Enter')App.openStory('${s.id}',true)"
           aria-label="${s.titlePa} — ${s.titleEn}">
        <span class="guru-card-emoji">${s.emoji}</span>
        <div class="guru-card-title-pa">${s.titlePa}</div>
        <div class="guru-card-title-en">${s.titleEn}</div>
        <div class="guru-card-guru">${s.guru}</div>
        <div class="guru-card-meta">
          <span class="guru-chip">${s.age}</span>
          <span class="guru-chip">${s.duration}</span>
        </div>
      </div>
    `).join('');

    // Add scroll buttons for desktop
    const section = container.closest('.guru-section');
    if (section) {
      const prevBtn = document.createElement('button');
      const nextBtn = document.createElement('button');
      prevBtn.textContent = '◀';
      nextBtn.textContent = '▶';
      const btnStyle = 'position:absolute;top:50%;transform:translateY(-50%);z-index:99;background:#C9A227;border:none;border-radius:50%;width:38px;height:38px;font-size:16px;cursor:pointer;color:#0A2558;font-weight:bold;box-shadow:0 2px 8px rgba(0,0,0,0.3);';
      prevBtn.style.cssText = btnStyle + 'left:8px;';
      nextBtn.style.cssText = btnStyle + 'right:8px;';
      prevBtn.setAttribute('aria-label', 'Scroll left');
      nextBtn.setAttribute('aria-label', 'Scroll right');
      prevBtn.onclick = () => container.scrollBy({ left: -320, behavior: 'smooth' });
      nextBtn.onclick = () => container.scrollBy({ left: 320, behavior: 'smooth' });
      section.style.position = 'relative';
      section.appendChild(prevBtn);
      section.appendChild(nextBtn);
    }
  }

  /* ═══════════════════════════════════════════════════════
     RENDER GENERAL STORY GRID
  ═══════════════════════════════════════════════════════ */
  function renderGrid(cat, query = '') {
    const grid   = document.getElementById('stories-grid');
    const empty  = document.getElementById('empty-state');
    if (!grid) return;

    query = query.toLowerCase().trim();

    let stories = allStories().filter(s => {
      const catMatch   = cat === 'all' || s.cat === cat;
      const queryMatch = !query ||
        s.titlePa.toLowerCase().includes(query) ||
        s.titleEn.toLowerCase().includes(query);
      return catMatch && queryMatch;
    });

    if (!stories.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = stories.map((s, i) => `
      <div class="story-card delay-${Math.min(i % 8 + 1, 8)}"
           role="listitem" tabindex="0"
           style="--card-accent: ${s.accent || '#FF6B35'}"
           onclick="App.openStory('${s.id}', false)"
           onkeydown="if(event.key==='Enter')App.openStory('${s.id}',false)"
           aria-label="${s.titlePa} — ${s.titleEn}">
        <span class="story-card-emoji">${s.emoji}</span>
        <div class="story-card-title-pa">${s.titlePa}</div>
        <div class="story-card-title-en">${s.titleEn}</div>
        <div class="story-card-meta">
          <span class="chip chip--age">⏳ ${s.age}</span>
          <span class="chip chip--time">🕐 ${s.duration}</span>
        </div>
      </div>
    `).join('');
  }

  /* ═══════════════════════════════════════════════════════
     OPEN STORY READER
  ═══════════════════════════════════════════════════════ */
  function openStory(id, isGuru) {
    const pool = isGuru ? allGuruStories() : allStories();
    const story = pool.find(s => s.id === id);
    if (!story) return;

    currentStory  = story;
    currentIsGuru = isGuru;
    quizAnswers   = [];

    buildReaderHeader(story, isGuru);
    buildReaderBody(story, isGuru);
    showScreen('reader');

    /* attach scroll progress */
    const body = document.getElementById('reader-body');
    if (body) {
      body.addEventListener('scroll', onReaderScroll, { passive: true });
    }
  }

  /* ─── Reader header ─────────────────────────────────── */
  function buildReaderHeader(story, isGuru) {
    const header = document.getElementById('reader-header');
    const titlePa = document.getElementById('reader-title-pa');
    const titleEn = document.getElementById('reader-title-en');
    const emoji   = document.getElementById('reader-header-emoji');

    header.className = 'reader-header ' + (isGuru ? 'reader-header--guru' : 'reader-header--light');
    if (titlePa) titlePa.textContent = story.titlePa;
    if (titleEn) titleEn.textContent = story.titleEn;
    if (emoji)   emoji.textContent   = story.emoji;

    const bar = document.getElementById('progress-bar');
    if (bar) bar.className = 'progress-bar' + (isGuru ? ' progress-bar--guru' : '');
  }

  /* ─── Reader body ───────────────────────────────────── */
  function buildReaderBody(story, isGuru) {
    const body = document.getElementById('reader-body');
    if (!body) return;
    quizAnswers = new Array(story.quiz.length).fill(null);

    const paraClass   = isGuru ? 'story-paragraph--guru' : '';
    const moralClass  = isGuru ? 'moral-section--guru'   : 'moral-section--general';
    const vocabClass  = isGuru ? 'vocab-item--guru'      : '';
    const paraAccents = isGuru
      ? ['var(--guru-gold)', 'var(--guru-gold)', 'var(--guru-gold)']
      : ['var(--clr-orange)', 'var(--clr-purple)', 'var(--clr-blue-light)',
         'var(--clr-green)', 'var(--clr-pink)', 'var(--clr-teal)'];

    /* Paragraphs */
    const parasHTML = story.paragraphs.map((p, i) => `
      <div class="story-paragraph ${paraClass}"
           style="--para-accent:${paraAccents[i % paraAccents.length]}">
        <div class="para-number">ਪੈਰਾ ${i + 1} · Paragraph ${i + 1}</div>
        <div class="para-text-pa">${parseHighlights(p.pa)}</div>
        <div class="para-text-en">${p.en}</div>
      </div>
    `).join('');

    /* Vocabulary */
    const vocabHTML = story.vocab && story.vocab.length ? `
      <div class="vocab-section">
        <div class="vocab-section-title">📖 ਸ਼ਬਦ-ਭੰਡਾਰ · Vocabulary</div>
        <div class="vocab-grid">
          ${story.vocab.map(v => `
            <div class="vocab-item ${vocabClass}"
                 onclick="App.showWord('${esc(v.word)}','${esc(v.wordEn)}','${esc(v.meaning)}')"
                 tabindex="0" role="button"
                 aria-label="${v.word} means ${v.wordEn}">
              <div class="vocab-word">${v.word}</div>
              <div class="vocab-meaning">${v.wordEn}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    /* Moral */
    const moralHTML = `
      <div class="moral-section ${moralClass}">
        <div class="moral-icon">${isGuru ? '🪯' : '💡'}</div>
        <div class="moral-label">${isGuru ? 'ਸਿੱਖਿਆ · SIKSHA' : 'ਸਿੱਖਿਆ · MORAL'}</div>
        <div class="moral-text-pa">${story.moralPa}</div>
        <div class="moral-text-en">${story.moralEn}</div>
      </div>
    `;

    /* Quiz */
    const quizHTML = story.quiz && story.quiz.length ? `
      <div class="quiz-section">
        <div class="quiz-section-title">🧠 ਪ੍ਰਸ਼ਨ-ਉੱਤਰ · Quick Quiz</div>
        ${story.quiz.map((q, qi) => buildQuizQuestion(q, qi, isGuru)).join('')}
      </div>
    ` : '';

    /* Completion (hidden until all answered) */
    const completionHTML = `
      <div class="completion-block" id="completion-block" hidden>
        <div class="completion-emoji">🎉</div>
        <div class="completion-title-pa" id="completion-title-pa">ਸ਼ਾਬਾਸ਼!</div>
        <div class="completion-title-en" id="completion-title-en">Well done!</div>
        <span class="completion-stars" id="completion-stars">⭐⭐⭐</span>
        <div class="completion-score" id="completion-score"></div>
        <button class="btn ${isGuru ? 'btn--guru' : 'btn--primary'}" onclick="App.goHome()">
          🏠 ਘਰ ਵਾਪਸ · Go Home
        </button>
        <button class="btn btn--secondary" onclick="App.replayStory()">
          🔄 ਦੁਬਾਰਾ ਪੜ੍ਹੋ · Read Again
        </button>
      </div>
    `;

    /* Collect full Punjabi text for audio */
    const fullTextPa = story.paragraphs.map(p => p.pa.replace(/\[\[|\]\]/g, '')).join(' । ');

    body.innerHTML = `
      <div class="story-illustration" aria-hidden="true">${story.emoji}</div>
      <div style="text-align:center;margin-bottom:12px;">
        <button id="audio-btn"
          onclick="App.toggleAudio()"
          style="background:${isGuru ? '#C9A227' : '#FF6B35'};color:#fff;border:none;border-radius:24px;padding:10px 24px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.2);">
          🔊 ਸੁਣੋ · Listen
        </button>
      </div>
      ${parasHTML}
      ${vocabHTML}
      ${moralHTML}
      ${quizHTML}
      ${completionHTML}
    `;

    /* Store text for speech */
    body.dataset.audioPa = fullTextPa;
  }

  /* ─── Build one quiz question ───────────────────────── */
  function buildQuizQuestion(q, qi, isGuru) {
    const letters = ['A', 'B', 'C', 'D'];
    const optionsHTML = q.options.map((opt, oi) => `
      <button class="quiz-option-btn"
              id="opt-${qi}-${oi}"
              onclick="App.handleQuizAnswer(${qi}, ${oi})"
              aria-label="Option ${letters[oi]}: ${opt.pa}">
        <span class="option-letter">${letters[oi]}</span>
        <span class="option-text-pa">
          ${opt.pa}
          <span class="option-text-en">${opt.en}</span>
        </span>
      </button>
    `).join('');

    return `
      <div class="quiz-question" id="quiz-q-${qi}">
        <div class="question-num">ਸਵਾਲ ${qi + 1} · Question ${qi + 1}</div>
        <div class="question-text-pa">${q.qPa}</div>
        <div class="question-text-en">${q.qEn}</div>
        <div class="quiz-options" id="quiz-opts-${qi}">${optionsHTML}</div>
        <div class="quiz-feedback" id="quiz-fb-${qi}"></div>
      </div>
    `;
  }

  /* ═══════════════════════════════════════════════════════
     QUIZ ANSWER HANDLER
  ═══════════════════════════════════════════════════════ */
  function handleQuizAnswer(qi, oi) {
    if (!currentStory) return;
    const q = currentStory.quiz[qi];
    if (quizAnswers[qi] !== null) return; /* already answered */

    const isCorrect = oi === q.correct;
    quizAnswers[qi] = isCorrect;

    /* Style buttons */
    const optsEl = document.getElementById('quiz-opts-' + qi);
    if (optsEl) {
      optsEl.querySelectorAll('.quiz-option-btn').forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) btn.classList.add('correct');
        else if (idx === oi && !isCorrect) btn.classList.add('wrong');
      });
    }

    /* Feedback message */
    const fb = document.getElementById('quiz-fb-' + qi);
    if (fb) {
      fb.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
      fb.innerHTML = isCorrect
        ? '✅ ਸ਼ਾਬਾਸ਼! ਬਿਲਕੁਲ ਸਹੀ! · Excellent! Correct!'
        : `❌ ਗ਼ਲਤ — ਸਹੀ ਜਵਾਬ ਹੈ: "${q.options[q.correct].pa}" · Correct answer: "${q.options[q.correct].en}"`;
    }

    /* Check if all answered */
    const allDone = quizAnswers.every(a => a !== null);
    if (allDone) {
      setTimeout(() => showCompletion(), 600);
    }
  }

  /* ═══════════════════════════════════════════════════════
     COMPLETION SCREEN
  ═══════════════════════════════════════════════════════ */
  function showCompletion() {
    const block = document.getElementById('completion-block');
    if (!block) return;

    const score = quizAnswers.filter(Boolean).length;
    const total = quizAnswers.length;

    const stars = score === total ? '⭐⭐⭐'
                : score >= total / 2 ? '⭐⭐'
                : '⭐';

    const [titlePa, titleEn] = score === total
      ? ['ਸ਼ਾਬਾਸ਼! ਪੂਰੇ ਨੰਬਰ!', 'Excellent! Full marks!']
      : score > 0
      ? ['ਵਧੀਆ ਕੋਸ਼ਿਸ਼!', 'Good effort! Keep trying!']
      : ['ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ!', 'Try reading again!'];

    document.getElementById('completion-title-pa').textContent = titlePa;
    document.getElementById('completion-title-en').textContent = titleEn;
    document.getElementById('completion-stars').textContent    = stars;
    document.getElementById('completion-score').innerHTML =
      `ਸਕੋਰ · Score: <strong>${score}/${total}</strong>`;

    block.hidden = false;
    block.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function replayStory() {
    if (currentStory) openStory(currentStory.id, currentIsGuru);
  }

  /* ═══════════════════════════════════════════════════════
     WORD POPUP
  ═══════════════════════════════════════════════════════ */
  function showWord(word, wordEn, meaning) {
    document.getElementById('popup-word-pa').textContent = word;
    document.getElementById('popup-word-en').textContent = wordEn;
    document.getElementById('popup-meaning').textContent = meaning;
    document.getElementById('popup-example').textContent = '';
    document.getElementById('word-popup').classList.add('active');
    document.getElementById('popup-overlay').classList.add('active');
  }

  function closeWordPopup() {
    document.getElementById('word-popup').classList.remove('active');
    document.getElementById('popup-overlay').classList.remove('active');
  }

  /* ═══════════════════════════════════════════════════════
     PARSE [[word|meaning]] → highlighted spans
  ═══════════════════════════════════════════════════════ */
  function parseHighlights(text) {
    return text.replace(/\[\[([^\|]+)\|([^\]]+)\]\]/g, (_, word, meaning) => {
      const w = esc(word);
      const m = esc(meaning);
      return `<span class="hw" tabindex="0" role="button"
                    onclick="App.showWord('${w}','${w}','${m}')"
                    onkeydown="if(event.key==='Enter')App.showWord('${w}','${w}','${m}')"
                    aria-label="${word}: ${meaning}">${word}</span>`;
    });
  }

  /* ═══════════════════════════════════════════════════════
     PROGRESS BAR (reader scroll)
  ═══════════════════════════════════════════════════════ */
  function onReaderScroll(e) {
    const el = e.target;
    const pct = el.scrollTop / (el.scrollHeight - el.clientHeight) * 100;
    updateProgressBar(Math.min(pct, 100));
  }

  function updateProgressBar(pct) {
    const bar = document.getElementById('progress-bar');
    if (bar) bar.style.width = pct + '%';
  }

  /* ═══════════════════════════════════════════════════════
     SEARCH
  ═══════════════════════════════════════════════════════ */
  function wireSearch() {
    const input = document.getElementById('search-input');
    const clear = document.getElementById('search-clear');
    if (!input) return;

    input.addEventListener('input', () => {
      const q = input.value.trim();
      if (clear) clear.hidden = !q;
      renderGrid(activeCategory, q);
    });

    if (clear) {
      clear.addEventListener('click', () => {
        input.value = '';
        clear.hidden = true;
        renderGrid(activeCategory, '');
        input.focus();
      });
    }
  }

  /* ═══════════════════════════════════════════════════════
     CATEGORY TABS
  ═══════════════════════════════════════════════════════ */
  function wireCategoryTabs() {
    const tabs = document.querySelectorAll('.cat-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        activeCategory = tab.dataset.cat;
        const q = (document.getElementById('search-input') || {}).value || '';
        renderGrid(activeCategory, q);
      });
    });
  }

  /* ═══════════════════════════════════════════════════════
     BACK BUTTON
  ═══════════════════════════════════════════════════════ */
  function wireBackButton() {
    const btn = document.getElementById('reader-back');
    if (btn) btn.addEventListener('click', goHome);
  }

  function wirePopupClose() {
    const btn = document.getElementById('popup-close');
    if (btn) btn.addEventListener('click', closeWordPopup);
    const overlay = document.getElementById('popup-overlay');
    if (overlay) overlay.addEventListener('click', closeWordPopup);
  }

  /* ─── Escape helper for inline event attributes ─────── */
  function esc(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;');
  }

  /* ═══════════════════════════════════════════════════════
     AUDIO — Web Speech API
  ═══════════════════════════════════════════════════════ */
  let speechUtterance = null;
  let isSpeaking = false;

  function toggleAudio() {
    const btn = document.getElementById('audio-btn');
    const body = document.getElementById('reader-body');
    if (!body) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      isSpeaking = false;
      if (btn) btn.innerHTML = '🔊 ਸੁਣੋ · Listen';
      return;
    }

    const text = body.dataset.audioPa || '';
    if (!text) return;

    speechUtterance = new SpeechSynthesisUtterance(text);

    /* Try to find a Punjabi or Hindi voice */
    const voices = window.speechSynthesis.getVoices();
    const paVoice = voices.find(v => v.lang === 'pa-IN' || v.lang === 'pa' || v.lang.startsWith('pa'));
    const hiVoice = voices.find(v => v.lang === 'hi-IN' || v.lang.startsWith('hi'));
    speechUtterance.voice = paVoice || hiVoice || null;
    speechUtterance.lang  = paVoice ? 'pa-IN' : (hiVoice ? 'hi-IN' : 'pa-IN');
    speechUtterance.rate  = 0.85;
    speechUtterance.pitch = 1;

    speechUtterance.onend = () => {
      isSpeaking = false;
      if (btn) btn.innerHTML = '🔊 ਸੁਣੋ · Listen';
    };
    speechUtterance.onerror = () => {
      isSpeaking = false;
      if (btn) btn.innerHTML = '🔊 ਸੁਣੋ · Listen';
    };

    window.speechSynthesis.speak(speechUtterance);
    isSpeaking = true;
    if (btn) btn.innerHTML = '⏹ ਰੋਕੋ · Stop';
  }

  /* ─── Public API ─────────────────────────────────────── */
  return { init, openStory, goHome, replayStory, handleQuizAnswer, showWord, closeWordPopup, toggleAudio };

})();

/* ─── Bootstrap ─────────────────────────────────────── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', App.init);
} else {
  App.init();
}

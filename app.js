// CareerFinder — Presentation Deck & Unified Scoring Engine (app.js)

let selectedHobbies = new Set();
let slides = [];
let currentSlideIndex = 0;
let answers = {};

// Fisher-Yates unbiased shuffle
function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}

function buildDeck() {
  const chosen = hobbyCatalog.filter(h => selectedHobbies.has(h.id));
  const deck = [];

  // Step 1: Multi-select Hobbies
  deck.push({
    id: 'hobbies-select',
    stepIndex: 0,
    type: 'hobbies'
  });

  // Step 2: Randomized Action Likeliness cards
  const actionCards = [];
  chosen.forEach((hobby) => {
    hobby.actions.forEach((actionText, aIdx) => {
      actionCards.push({
        id: `likert-${hobby.id}-${aIdx}`,
        stepIndex: 1,
        type: 'likert',
        hobbyName: hobby.name,
        hobbyIcon: hobby.icon,
        careerKey: hobby.careerKey,
        prompt: actionText
      });
    });
  });
  deck.push(...shuffleArray(actionCards));

  // Step 3: Randomized Scenario & Math Problem cards with shuffled options
  const problemCards = [];
  chosen.forEach((hobby) => {
    hobby.problems.forEach((prob, pIdx) => {
      problemCards.push({
        id: `problem-${hobby.id}-${pIdx}`,
        stepIndex: 2,
        type: 'problem',
        hobbyName: hobby.name,
        hobbyIcon: hobby.icon,
        careerKey: hobby.careerKey,
        problem: {
          ...prob,
          options: shuffleArray(prob.options)
        }
      });
    });
  });
  deck.push(...shuffleArray(problemCards));

  // Step 4: Final Career Match card
  deck.push({
    id: 'final-results',
    stepIndex: 3,
    type: 'results'
  });

  slides = deck;
}

function resetQuiz() {
  selectedHobbies.clear();
  currentSlideIndex = 0;
  answers = {};
  buildDeck();
  renderCurrentSlide();
}

function toggleHobby(hobbyId) {
  if (selectedHobbies.has(hobbyId)) {
    selectedHobbies.delete(hobbyId);
  } else {
    selectedHobbies.add(hobbyId);
  }
  buildDeck();
  renderCurrentSlide();
}

function selectLikert(slideId, points) {
  answers[slideId] = points;
  renderCurrentSlide();
}

function selectProblemOption(slideId, optionIdx) {
  answers[slideId] = optionIdx;
  renderCurrentSlide();
}

function nextSlide() {
  if (currentSlideIndex < slides.length - 1) {
    currentSlideIndex++;
    renderCurrentSlide();
  }
}

function prevSlide() {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    renderCurrentSlide();
  }
}

// Update Linear Progress Bar & Right-Side Vertical Timeline Stepper
function updateStepper(activeStepIndex) {
  const totalSlides = slides.length;
  const pct = totalSlides > 1 ? Math.round((currentSlideIndex / (totalSlides - 1)) * 100) : 0;

  const stepNames = [
    'Step 1: Your Hobbies',
    'Step 2: Action Likeliness',
    'Step 3: Problem Solving',
    'Step 4: Career Match'
  ];

  // Top Linear Progress Bar (above question card)
  const linearStep = document.getElementById('linear-step-label');
  const linearCount = document.getElementById('linear-card-count');
  const linearFill = document.getElementById('linear-progress-fill');
  if (linearStep) linearStep.textContent = stepNames[activeStepIndex] || '';
  if (linearCount) linearCount.textContent = `Card ${currentSlideIndex + 1} of ${totalSlides} • ${pct}%`;
  if (linearFill) linearFill.style.width = `${pct}%`;

  // Right Sidebar Timeline
  const sidebarBadge = document.getElementById('sidebar-card-badge');
  const stepperFill = document.getElementById('stepper-line-fill');
  const stepperPct = document.getElementById('stepper-percent');
  const stepperBar = document.getElementById('stepper-bar');

  if (sidebarBadge) sidebarBadge.textContent = `Card ${currentSlideIndex + 1} of ${totalSlides}`;
  if (stepperFill) stepperFill.style.height = `${Math.min(100, (activeStepIndex / 3) * 100)}%`;
  if (stepperPct) stepperPct.textContent = `${pct}%`;
  if (stepperBar) stepperBar.style.width = `${pct}%`;

  document.querySelectorAll('#stepper-container [data-step]').forEach((el) => {
    const stepNum = Number(el.getAttribute('data-step'));
    el.classList.remove('is-completed', 'is-active');
    if (stepNum < activeStepIndex || (stepNum === 3 && activeStepIndex === 3)) {
      el.classList.add('is-completed');
    } else if (stepNum === activeStepIndex) {
      el.classList.add('is-active');
    }
  });
}

// Direct Unified Scoring (Zero translation needed—uses exact points from quiz-data.js)
function calculateMatch() {
  const scores = {};
  const minPossible = {};
  const maxPossible = {};
  let answeredCount = 0;

  Object.keys(careerProfiles).forEach(key => {
    scores[key] = 0;
    minPossible[key] = 0;
    maxPossible[key] = 0;
  });

  // +3 base points for each selected hobby
  selectedHobbies.forEach(id => {
    const h = hobbyCatalog.find(item => item.id === id);
    if (h) {
      scores[h.careerKey] += 3;
      minPossible[h.careerKey] += 3;
      maxPossible[h.careerKey] += 3;
    }
  });

  // Add exact points directly from quiz-data.js
  slides.forEach(slide => {
    if (slide.type === 'likert' && answers[slide.id] !== undefined) {
      answeredCount++;
      minPossible[slide.careerKey] -= 2;
      maxPossible[slide.careerKey] += 2;
      scores[slide.careerKey] += answers[slide.id];
    }

    if (slide.type === 'problem' && answers[slide.id] !== undefined) {
      answeredCount++;
      minPossible[slide.careerKey] -= 4;
      maxPossible[slide.careerKey] += 4;
      const chosenOpt = slide.problem.options[answers[slide.id]];
      if (chosenOpt) {
        scores[slide.careerKey] += chosenOpt.points;
      }
    }
  });

  const ranked = Object.keys(careerProfiles)
    .map(key => {
      const span = maxPossible[key] - minPossible[key];
      let pct = 0;
      if (answeredCount > 0 && span > 0) {
        pct = Math.round(((scores[key] - minPossible[key]) / span) * 100);
      }
      return {
        key,
        rawScore: scores[key],
        pct: Math.min(100, Math.max(0, pct))
      };
    })
    .sort((a, b) => {
      if (b.pct !== a.pct) return b.pct - a.pct;
      return b.rawScore - a.rawScore;
    });

  const topEntry = ranked[0];
  const runnerUpEntry = ranked[1];

  return {
    primary: careerProfiles[topEntry.key],
    runnerUp: careerProfiles[runnerUpEntry.key],
    matchScore: topEntry.pct,
    runnerUpScore: runnerUpEntry.pct
  };
}

function renderCurrentSlide() {
  const slide = slides[currentSlideIndex];
  const stage = document.getElementById('card-stage');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const nextLabel = document.getElementById('next-btn-label');

  updateStepper(slide.stepIndex);
  prevBtn.disabled = currentSlideIndex === 0;

  // SLIDE 1: HOBBIES MULTI-SELECT
  if (slide.type === 'hobbies') {
    nextBtn.disabled = selectedHobbies.size === 0;
    nextLabel.textContent = selectedHobbies.size > 0
      ? `Continue (${selectedHobbies.size} selected)`
      : 'Select at least 1 hobby';

    stage.innerHTML = `
      <div class="presentation-card wide">
        <div class="card-eyebrow">Step 1 • Personalize Your Assessment</div>
        <h1 class="card-title">Which hobbies or activities do you genuinely enjoy?</h1>
        <p class="card-subtitle">Select one or more interests. Your follow-up action ratings and problem-solving scenarios will adapt to your picks.</p>

        <div class="hobbies-grid">
          ${hobbyCatalog.map(h => {
            const active = selectedHobbies.has(h.id);
            return `
              <button type="button" class="hobby-btn ${active ? 'is-selected' : ''}" onclick="toggleHobby('${h.id}')">
                <div class="hobby-left">
                  <span class="hobby-icon">${h.icon}</span>
                  <div>
                    <p class="hobby-name">${h.name}</p>
                    <p class="hobby-desc">${h.desc}</p>
                  </div>
                </div>
                <span class="check-box">${active ? '✓' : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // SLIDE 2: HORIZONTAL 1–5 RATING SCALE
  else if (slide.type === 'likert') {
    const selectedPoints = answers[slide.id];
    nextBtn.disabled = selectedPoints === undefined;
    nextLabel.textContent = 'Next';

    stage.innerHTML = `
      <div class="presentation-card">
        <div class="hobby-pill">
          <span>${slide.hobbyIcon}</span>
          <span>Based on: ${slide.hobbyName}</span>
        </div>
        <p class="likert-prompt-intro">Rate from 1 to 5 how much you would love doing this:</p>
        <h2 class="card-title">${slide.prompt}</h2>

        <div class="likert-row">
          ${likertLabels.map(item => {
            const isSelected = selectedPoints === item.points;
            const edgeLabel = item.score === 1 ? 'Hate it' : item.score === 3 ? 'Neutral' : item.score === 5 ? 'Love it' : '';
            return `
              <button type="button" class="likert-num-btn ${isSelected ? 'is-selected' : ''}" onclick="selectLikert('${slide.id}', ${item.points})">
                <span class="likert-digit">${item.score}</span>
                ${edgeLabel ? `<span class="likert-subtext">${edgeLabel}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // SLIDE 3: 2x2 GRID FOR SCENARIO & MATH PROBLEMS
  else if (slide.type === 'problem') {
    const selectedOptIdx = answers[slide.id];
    const isLastBeforeResults = currentSlideIndex === slides.length - 2;
    nextBtn.disabled = selectedOptIdx === undefined;
    nextLabel.textContent = isLastBeforeResults ? 'See Career Match' : 'Next';

    stage.innerHTML = `
      <div class="presentation-card">
        <div class="problem-meta">
          <span class="problem-badge">${slide.hobbyIcon} ${slide.problem.badge}</span>
          <span class="problem-type">${slide.problem.type}</span>
        </div>

        <div class="problem-box">${slide.problem.prompt}</div>

        <div class="options-grid-2x2">
          ${slide.problem.options.map((opt, idx) => {
            const isSelected = selectedOptIdx === idx;
            const letter = String.fromCharCode(65 + idx);
            return `
              <button type="button" class="option-card-btn ${isSelected ? 'is-selected' : ''}" onclick="selectProblemOption('${slide.id}', ${idx})">
                <span class="option-letter">${letter}</span>
                <span class="option-text">${opt.text}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // SLIDE 4: FINAL CAREER MATCH & ACHIEVEMENT ROADMAP
  else if (slide.type === 'results') {
    nextBtn.disabled = true;
    nextLabel.textContent = 'Completed';

    const result = calculateMatch();

    stage.innerHTML = `
      <div class="presentation-card result-card">
        <div class="result-header">
          <div>
            <div class="card-eyebrow">Best Career Match</div>
            <h2 class="result-title">${result.primary.title}</h2>
            <p class="card-subtitle">${result.primary.tagline}</p>
          </div>
          <span class="match-pill">${result.matchScore}% Compatibility</span>
        </div>

        <div class="result-two-col">
          <div class="result-panel">
            <div class="panel-label">Career Role Variations</div>
            <div class="tag-list">
              ${result.primary.variations.map(v => `<span class="role-tag">${v}</span>`).join('')}
            </div>
          </div>

          <div class="result-panel">
            <div class="panel-label">Core Competencies Needed</div>
            <div class="tag-list">
              ${result.primary.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="roadmap-box">
          <h4>How to Achieve This Career</h4>
          <ol class="roadmap-list">
            ${result.primary.howToAchieve.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>

        <div class="result-footer">
          <span style="color: var(--slate-600);">
            Runner-up path: <strong style="color: var(--slate-950);">${result.runnerUp.title} (${result.runnerUpScore}%)</strong>
          </span>
          <button type="button" class="retake-link" onclick="resetQuiz()">↻ Retake with different hobbies</button>
        </div>
      </div>
    `;
  }
}

// Keyboard Shortcuts (1-5 for Likert, A-D for Problems, Enter for Next)
document.addEventListener('keydown', (e) => {
  const slide = slides[currentSlideIndex];
  if (!slide) return;

  if (slide.type === 'likert' && ['1', '2', '3', '4', '5'].includes(e.key)) {
    const matched = likertLabels.find(item => item.score === Number(e.key));
    if (matched) selectLikert(slide.id, matched.points);
  } else if (slide.type === 'problem') {
    const keyMap = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    const idx = keyMap[e.key.toLowerCase()];
    if (idx !== undefined && slide.problem.options[idx]) {
      selectProblemOption(slide.id, idx);
    }
  } else if (e.key === 'Enter' && !document.getElementById('next-btn').disabled) {
    nextSlide();
  }
});

// Initialize on page load
resetQuiz();

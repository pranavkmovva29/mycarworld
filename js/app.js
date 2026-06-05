'use strict';

const SK = 'mcw_v3';
let S = {
  onboarded: false, phase: 1, tab: 'cars',
  carsOpen: {}, photoIdx: {}, brandFilter: 'All',
  jobsOpen: {},
  chalIdx: 0, chalScore: 0, chalAnswered: false, chalDone: false,
  routineChecks: {}, totalStars: 0, parentPin: '1234'
};

const load = () => { try { const d = localStorage.getItem(SK); if (d) S = {...S, ...JSON.parse(d)}; } catch(e) {} };
const save = () => { try { localStorage.setItem(SK, JSON.stringify(S)); } catch(e) {} };

// ── SCREEN / TAB ──────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) el.classList.add('active');
}

function setTab(tab) {
  S.tab = tab; save();
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.tab === tab));
  showScreen(tab);
  setTimeout(() => {
    if (tab === 'cars') renderCars();
    if (tab === 'jobs') renderJobs();
    if (tab === 'challenge') renderChallenge();
    if (tab === 'routine') renderRoutine();
  }, 60);
}

// ── PHASE ─────────────────────────────────────────────
function updatePhaseBar() {
  document.querySelectorAll('.phase-seg').forEach((d, i) => {
    d.classList.remove('done', 'cur');
    if (i + 1 < S.phase) d.classList.add('done');
    if (i + 1 === S.phase) d.classList.add('cur');
  });
  const ph = APP_DATA.phases[S.phase - 1];
  document.querySelectorAll('.phase-txt').forEach(el => el.textContent = 'PHASE ' + S.phase + ' · ' + ph.name.toUpperCase());
}

// ── CARS ──────────────────────────────────────────────
function renderCars() {
  const container = document.getElementById('cars-list');
  const brands = ['All', ...new Set(APP_DATA.cars.map(c => c.brand))];

  // brand filter
  const filter = document.getElementById('brand-filter');
  if (filter && !filter.dataset.built) {
    filter.dataset.built = '1';
    filter.innerHTML = brands.map(b =>
      `<button class="brand-pill ${b === S.brandFilter ? 'active' : ''}" onclick="setBrand('${b}')">${b}</button>`
    ).join('');
  }

  const cars = S.brandFilter === 'All' ? APP_DATA.cars : APP_DATA.cars.filter(c => c.brand === S.brandFilter);
  container.innerHTML = '';

  cars.forEach(car => {
    const isOpen = !!S.carsOpen[car.id];
    const photoI = S.photoIdx[car.id] || 0;
    const explored = S.carsOpen[car.id];

    const card = document.createElement('div');
    card.className = 'car-card' + (isOpen ? ' open' : '');
    card.id = 'cc-' + car.id;

    const factContent = S.phase === 1
      ? `<div class="car-fact">${car.phase1}</div>`
      : S.phase === 2
      ? `<ul class="bullet-list">${car.phase2.map(l => `<li>${l}</li>`).join('')}</ul>`
      : `<div class="car-fact">${car.phase3}</div>`;

    card.innerHTML = `
      <div class="car-photo-wrap" onclick="toggleCar('${car.id}')">
        <img class="car-photo" id="photo-${car.id}"
          src="${car.photos[photoI]}"
          alt="${car.brand} ${car.model}"
          loading="lazy"
          onerror="this.parentElement.innerHTML='<div class=loading-photo>Photo loading…</div>'"
        />
        <div class="car-photo-gradient"></div>
        <span class="car-photo-badge" style="background:${car.brandColor}22;color:${car.brandColor};border:0.5px solid ${car.brandColor}44">
          ${car.brandLogo} ${car.brand.toUpperCase()}
        </span>
        ${car.photos.length > 1 ? `
          <button class="photo-nav left" onclick="prevPhoto(event,'${car.id}')">‹</button>
          <button class="photo-nav right" onclick="nextPhoto(event,'${car.id}')">›</button>` : ''}
        <div class="car-photo-bottom">
          <div>
            <div class="car-photo-name">${car.model}</div>
            <div class="car-photo-brand">${car.year}</div>
          </div>
          <div style="text-align:right">
            <div class="car-topspeed">${car.specs['Top Speed']}</div>
            <div class="car-topspeed-label">TOP SPEED</div>
          </div>
        </div>
      </div>
      ${car.photos.length > 1 ? `
        <div class="photo-dots">
          ${car.photos.map((_, i) =>
            `<div class="photo-dot ${i === photoI ? 'active' : ''}" onclick="gotoPhoto('${car.id}',${i})"></div>`
          ).join('')}
        </div>` : ''}
      <div class="car-body">
        <div class="car-tagline">"${car.tagline}"</div>
        ${factContent}
        ${S.phase >= 2 ? `
          <div class="specs-header">Specifications</div>
          <div class="specs-table">
            ${Object.entries(car.specs).map(([k, v]) =>
              `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`
            ).join('')}
          </div>` : ''}
        <div class="fun-fact">🏆 ${car.funFact}</div>
        <div class="lego-note">🧱 <span>${car.lego_link}</span></div>
      </div>`;

    container.appendChild(card);
  });
}

function toggleCar(id) {
  const wasOpen = !!S.carsOpen[id];
  // close others
  Object.keys(S.carsOpen).forEach(k => delete S.carsOpen[k]);
  if (!wasOpen) {
    S.carsOpen[id] = true;
    awardStar();
    checkPhaseProgress();
  }
  save();
  renderCars();
}

function setBrand(b) {
  S.brandFilter = b; save();
  document.querySelectorAll('.brand-pill').forEach(p => p.classList.toggle('active', p.textContent === b));
  renderCars();
}

function nextPhoto(e, id) {
  e.stopPropagation();
  const car = APP_DATA.cars.find(c => c.id === id);
  S.photoIdx[id] = ((S.photoIdx[id] || 0) + 1) % car.photos.length;
  save(); renderCars();
}

function prevPhoto(e, id) {
  e.stopPropagation();
  const car = APP_DATA.cars.find(c => c.id === id);
  S.photoIdx[id] = ((S.photoIdx[id] || 0) - 1 + car.photos.length) % car.photos.length;
  save(); renderCars();
}

function gotoPhoto(id, i) {
  S.photoIdx[id] = i; save(); renderCars();
}

// ── JOBS ──────────────────────────────────────────────
function renderJobs() {
  const container = document.getElementById('jobs-list');
  if (!container) return;
  container.innerHTML = '';

  APP_DATA.jobs.forEach(job => {
    const isOpen = !!S.jobsOpen[job.id];
    const card = document.createElement('div');
    card.className = 'job-card' + (isOpen ? ' open' : '');

    card.innerHTML = `
      <div class="job-card-header" onclick="toggleJob('${job.id}')">
        <div class="job-icon-box" style="background:${job.color}18">${job.icon}</div>
        <div style="flex:1">
          <div class="job-name">${job.title}</div>
          <div class="job-tag">${job.tag}</div>
        </div>
        <div class="job-arrow">›</div>
      </div>
      <div class="job-body">
        <div class="real-car-box">
          <div class="real-car-label">Real example — ${job.realCar}</div>
          ${job.realTask}
        </div>
        <div class="specs-header" style="margin-bottom:8px">A day in this job</div>
        <div class="day-steps">
          ${job.day.map((s, i) => `
            <div class="day-step">
              <div class="step-n">${i + 1}</div>
              <div>${s}</div>
            </div>`).join('')}
        </div>
        <div class="memory-box">
          <div class="memory-label">⭐ Your memory advantage</div>
          ${job.memory_strength}
        </div>
      </div>`;

    container.appendChild(card);
  });
}

function toggleJob(id) {
  const wasOpen = !!S.jobsOpen[id];
  Object.keys(S.jobsOpen).forEach(k => delete S.jobsOpen[k]);
  if (!wasOpen) { S.jobsOpen[id] = true; awardStar(); checkPhaseProgress(); }
  save(); renderJobs();
}

// ── CHALLENGES ────────────────────────────────────────
function renderChallenge() {
  const area = document.getElementById('chal-area');
  const scoreEl = document.getElementById('chal-score');
  if (!area) return;
  if (scoreEl) scoreEl.textContent = S.chalScore + ' / ' + APP_DATA.challenges.length;

  if (S.chalDone) {
    area.innerHTML = `
      <div class="chal-card">
        <div class="chal-body" style="text-align:center;padding:32px 20px">
          <div style="font-size:52px;margin-bottom:12px">🏆</div>
          <div class="score-display">${S.chalScore} / ${APP_DATA.challenges.length}</div>
          <div style="font-size:15px;color:var(--text2);margin:10px 0 24px">All challenges complete.</div>
          <button class="btn btn-gold btn-full" onclick="restartChal()">Start again</button>
        </div>
      </div>`;
    return;
  }

  const c = APP_DATA.challenges[S.chalIdx];
  const letters = ['A','B','C','D'];

  area.innerHTML = `
    <div class="chal-card">
      <img class="chal-car-photo"
        src="${c.photo}" alt="${c.car}"
        onerror="this.style.display='none'"
      />
      <div class="chal-body">
        <div class="chal-car-label">${c.car}</div>
        <div style="font-size:11px;color:var(--text3);margin-bottom:10px;letter-spacing:0.06em;text-transform:uppercase">
          Question ${S.chalIdx + 1} of ${APP_DATA.challenges.length}
        </div>
        <div class="chal-q">${c.q}</div>
        <button class="hint-toggle" onclick="showHint()">💡 Show hint</button>
        <div class="hint-box" id="hint-box">${c.hint}</div>
        <div id="ans-area">
          ${c.options.map((o, i) => `
            <button class="ans-btn" id="ans-${i}" onclick="checkAns(${i})">
              <div class="ans-letter">${letters[i]}</div>
              <span>${o}</span>
            </button>`).join('')}
        </div>
        <div class="explanation" id="expl">${c.explanation}</div>
        <div id="next-row" style="margin-top:14px;display:none">
          <button class="btn btn-gold btn-full" onclick="nextChal()">
            ${S.chalIdx < APP_DATA.challenges.length - 1 ? 'Next question →' : 'See results'}
          </button>
        </div>
      </div>
    </div>`;
}

function showHint() {
  const h = document.getElementById('hint-box');
  if (h) h.classList.add('show');
}

function checkAns(i) {
  if (S.chalAnswered) return;
  S.chalAnswered = true;
  const c = APP_DATA.challenges[S.chalIdx];
  document.querySelectorAll('.ans-btn').forEach(b => b.disabled = true);
  document.getElementById('ans-' + i).classList.add(i === c.correct ? 'correct' : 'wrong');
  if (i !== c.correct) document.getElementById('ans-' + c.correct).classList.add('correct');
  if (i === c.correct) { S.chalScore++; awardStar(); }
  const expl = document.getElementById('expl');
  if (expl) expl.classList.add('show');
  const nr = document.getElementById('next-row');
  if (nr) nr.style.display = 'block';
  save();
}

function nextChal() {
  S.chalIdx++; S.chalAnswered = false;
  if (S.chalIdx >= APP_DATA.challenges.length) S.chalDone = true;
  save(); renderChallenge();
}

function restartChal() {
  S.chalIdx = 0; S.chalScore = 0; S.chalAnswered = false; S.chalDone = false;
  save(); renderChallenge();
}

// ── ROUTINE ───────────────────────────────────────────
function renderRoutine() {
  const list = document.getElementById('routine-list');
  if (!list) return;
  const today = new Date().toDateString();

  list.innerHTML = APP_DATA.routines.map(r => {
    const doneKey = 'done_' + today + '_' + r.id;
    const done = !!S.routineChecks[doneKey];
    return `
      <div class="routine-tile ${done ? 'done' : ''}" onclick="openRoutine('${r.id}')">
        <div class="r-icon">${r.icon}</div>
        <div>
          <div class="r-name">${r.name}</div>
          <div class="r-desc">${r.steps.length} steps · ${done ? 'Done today ✓' : r.desc}</div>
        </div>
        ${done ? '<div class="r-check">✓</div>' : '<div class="r-arrow">›</div>'}
      </div>`;
  }).join('');
}

function openRoutine(id) {
  const r = APP_DATA.routines.find(x => x.id === id);
  if (!r) return;
  const today = new Date().toDateString();
  const baseKey = 'step_' + today + '_' + id;

  document.getElementById('routine-panel-title').textContent = r.name;
  document.getElementById('routine-panel-body').innerHTML =
    `<div style="font-size:36px;text-align:center;padding:16px 0 20px">${r.icon}</div>` +
    r.steps.map((s, i) => {
      const key = baseKey + '_' + i;
      const done = !!S.routineChecks[key];
      return `
        <div class="checklist-item ${done ? 'done' : ''}" onclick="toggleStep('${id}',${i},${r.steps.length})">
          <div class="check-circle">${done ? '✓' : ''}</div>
          <div>${s}</div>
        </div>`;
    }).join('');

  document.getElementById('routine-panel').classList.add('open');
}

function toggleStep(routineId, stepIdx, total) {
  const today = new Date().toDateString();
  const key = 'step_' + today + '_' + routineId + '_' + stepIdx;
  S.routineChecks[key] = !S.routineChecks[key];
  const allDone = Array.from({length: total}, (_, i) =>
    !!S.routineChecks['step_' + today + '_' + routineId + '_' + i]
  ).every(Boolean);
  if (allDone) { S.routineChecks['done_' + today + '_' + routineId] = true; awardStar(); }
  save();
  openRoutine(routineId);
  renderRoutine();
}

function closeRoutinePanel() {
  document.getElementById('routine-panel').classList.remove('open');
}

// ── STARS / PROGRESS ──────────────────────────────────
function awardStar() {
  S.totalStars = (S.totalStars || 0) + 1;
  document.querySelectorAll('.star-count').forEach(el => el.textContent = '★ ' + S.totalStars);
}

function checkPhaseProgress() {
  const carsViewed = Object.keys(S.carsOpen).length + Object.keys(S.photoIdx).length;
  const jobsViewed = Object.keys(S.jobsOpen).length;
  if (S.phase === 1 && carsViewed >= 3 && jobsViewed >= 1) showPhaseUp();
}

function showPhaseUp() {
  if (S.phase >= 4) return;
  document.querySelectorAll('.phase-up').forEach(el => el.classList.add('show'));
}

function advancePhase() {
  if (S.phase < 4) { S.phase++; save(); }
  document.querySelectorAll('.phase-up').forEach(el => el.classList.remove('show'));
  updatePhaseBar();
  renderCars();
}

// ── PARENT ────────────────────────────────────────────
function openParent() {
  const pin = prompt('Parent PIN (default: 1234)');
  if (pin !== S.parentPin) { alert('Incorrect PIN'); return; }
  renderParentDash();
  document.getElementById('parent-overlay').classList.add('open');
}

function closeParent() {
  document.getElementById('parent-overlay').classList.remove('open');
}

function renderParentDash() {
  const carsN = new Set([...Object.keys(S.carsOpen), ...Object.keys(S.photoIdx)]).size;
  const jobsN = Object.keys(S.jobsOpen).length;

  document.getElementById('p-stars').textContent = S.totalStars || 0;
  document.getElementById('p-phase').textContent = 'Phase ' + S.phase;
  document.getElementById('p-cars').textContent = Math.min(carsN, APP_DATA.cars.length) + ' / ' + APP_DATA.cars.length;
  document.getElementById('p-jobs').textContent = jobsN + ' / ' + APP_DATA.jobs.length;
  document.getElementById('p-score').textContent = (S.chalScore || 0) + ' correct';
  document.getElementById('p-cars-bar').style.width = Math.round((carsN / APP_DATA.cars.length) * 100) + '%';
  document.getElementById('p-jobs-bar').style.width = Math.round((jobsN / APP_DATA.jobs.length) * 100) + '%';
}

function parentPhase(dir) {
  S.phase = Math.max(1, Math.min(4, S.phase + dir));
  save(); updatePhaseBar(); renderParentDash(); renderCars();
}

function resetAll() {
  if (!confirm('Reset all progress? This cannot be undone.')) return;
  const pin = S.parentPin;
  S = { onboarded: true, phase: 1, tab: 'cars', carsOpen: {}, photoIdx: {}, brandFilter: 'All', jobsOpen: {}, chalIdx: 0, chalScore: 0, chalAnswered: false, chalDone: false, routineChecks: {}, totalStars: 0, parentPin: pin };
  save(); renderParentDash(); renderCars(); updatePhaseBar();
  document.querySelectorAll('.star-count').forEach(el => el.textContent = '★ 0');
  alert('Progress reset.');
}

// ── ONBOARD ───────────────────────────────────────────
function startApp() {
  S.onboarded = true; save();
  showScreen('cars');
  setTab('cars');
}

// ── INIT ──────────────────────────────────────────────
function init() {
  load();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  updatePhaseBar();
  document.querySelectorAll('.star-count').forEach(el => el.textContent = '★ ' + (S.totalStars || 0));

  if (!S.onboarded) {
    showScreen('onboard');
  } else {
    const tab = S.tab || 'cars';
    showScreen(tab);
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.tab === tab));
    setTimeout(() => {
      if (tab === 'cars') renderCars();
      if (tab === 'jobs') renderJobs();
      if (tab === 'challenge') renderChallenge();
      if (tab === 'routine') renderRoutine();
    }, 80);
  }
}

document.addEventListener('DOMContentLoaded', init);

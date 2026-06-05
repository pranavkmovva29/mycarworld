'use strict';

const SK = 'mcw_v4';
let S = {
  onboarded: false,
  discovered: {},   // { carId_view_partId: true }
  currentCar: null,
  currentView: 'exterior'
};

const load = () => { try { const d = localStorage.getItem(SK); if (d) S = {...S, ...JSON.parse(d)}; } catch(e) {} };
const save = () => { try { localStorage.setItem(SK, JSON.stringify(S)); } catch(e) {} };

// ── UTILS ─────────────────────────────────────────────
function key(carId, view, partId) { return carId + '_' + view + '_' + partId; }
function isDiscovered(carId, view, partId) { return !!S.discovered[key(carId, view, partId)]; }
function markDiscovered(carId, view, partId) { S.discovered[key(carId, view, partId)] = true; save(); }

function countDiscovered(carId, view) {
  const car = CARS.find(c => c.id === carId);
  if (!car) return { done: 0, total: 0 };
  const parts = car[view].parts;
  const done = parts.filter(p => isDiscovered(carId, view, p.id)).length;
  return { done, total: parts.length };
}

function allDiscovered(carId, view) {
  const { done, total } = countDiscovered(carId, view);
  return done === total && total > 0;
}

// ── SCREEN ROUTING ────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) el.classList.add('active');
}

// ── ONBOARDING ────────────────────────────────────────
function startApp() {
  S.onboarded = true; save();
  showScreen('select');
  renderSelectScreen();
}

// ── CAR SELECTION SCREEN ──────────────────────────────
function renderSelectScreen() {
  const container = document.getElementById('car-cards');
  container.innerHTML = '';

  CARS.forEach(car => {
    const extProgress = countDiscovered(car.id, 'exterior');
    const intProgress = countDiscovered(car.id, 'interior');
    const totalDone = extProgress.done + intProgress.done;
    const totalParts = extProgress.total + intProgress.total;

    // mini progress dots
    const extParts = car.exterior.parts;
    const extDots = extParts.map(p =>
      `<div class="mini-dot ${isDiscovered(car.id, 'exterior', p.id) ? 'done' : ''}"></div>`
    ).join('');

    const card = document.createElement('div');
    card.className = 'car-select-card';
    card.onclick = () => openCar(car.id);

    const progressText = totalDone === 0
      ? 'Start exploring'
      : totalDone === totalParts
      ? '✓ All parts found!'
      : `${totalDone} of ${totalParts} parts found`;

    card.innerHTML = `
      <img class="car-select-photo"
        src="${car.exterior.photo}"
        alt="${car.brand} ${car.model}"
        loading="lazy"
        onerror="this.src='data:image/svg+xml,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'180\\'><rect width=\\'400\\' height=\\'180\\' fill=\\'%231a1a1a\\'/></svg>'"
      />
      <div class="car-select-overlay">
        <div class="car-select-brand" style="color:${car.color}">${car.brand.toUpperCase()}</div>
        <div class="car-select-model">${car.model}</div>
        <div class="car-progress-row">
          ${extDots}
          <span class="progress-label">${progressText}</span>
        </div>
      </div>`;

    container.appendChild(card);
  });
}

// ── EXPLORER ──────────────────────────────────────────
let activePartId = null;
let hintDismissed = false;

function openCar(carId) {
  S.currentCar = carId;
  S.currentView = 'exterior';
  activePartId = null;
  save();
  showScreen('explore');
  renderExplorer();
}

function renderExplorer() {
  const carId = S.currentCar;
  const view = S.currentView;
  const car = CARS.find(c => c.id === carId);
  if (!car) return;

  const viewData = car[view];
  const parts = viewData.parts;

  // car name
  document.getElementById('explore-car-name').textContent = car.brand + ' ' + car.model;

  // photo
  const photo = document.getElementById('explore-photo');
  photo.src = viewData.photo;
  photo.alt = car.brand + ' ' + car.model + ' ' + view;

  // toggle buttons
  document.querySelectorAll('.toggle-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  // progress dots bar
  const dotsBar = document.getElementById('progress-dots-bar');
  dotsBar.innerHTML = parts.map(p =>
    `<div class="prog-dot ${isDiscovered(carId, view, p.id) ? 'discovered' : ''}" id="prog-${p.id}"></div>`
  ).join('');

  // hotspots
  const container = document.getElementById('hotspots-container');
  container.innerHTML = '';

  parts.forEach(part => {
    const dot = document.createElement('div');
    dot.className = 'hotspot' +
      (isDiscovered(carId, view, part.id) ? ' discovered' : '') +
      (activePartId === part.id ? ' active' : '');
    dot.style.left = part.x + '%';
    dot.style.top = part.y + '%';
    dot.dataset.partId = part.id;

    dot.innerHTML = `<div class="hotspot-ring"></div><div class="hotspot-center"></div>`;

    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      tapPart(carId, view, part);
    });

    container.appendChild(dot);
  });

  // part panel
  updatePartPanel();

  // hint
  const hint = document.getElementById('tap-hint');
  if (hint) hint.classList.toggle('hide', hintDismissed || activePartId !== null);

  // all-done panel
  updateAllDonePanel();
}

function tapPart(carId, view, part) {
  hintDismissed = true;
  activePartId = part.id;
  markDiscovered(carId, view, part.id);
  renderExplorer();
}

function updatePartPanel() {
  const carId = S.currentCar;
  const view = S.currentView;
  const car = CARS.find(c => c.id === carId);
  const panel = document.getElementById('part-panel');
  const allDonePanel = document.getElementById('all-done-panel');

  if (!activePartId || !car) {
    panel.classList.remove('visible');
    return;
  }

  const part = car[view].parts.find(p => p.id === activePartId);
  if (!part) return;

  const alreadyKnew = isDiscovered(carId, view, part.id);

  document.getElementById('part-name-label').textContent = part.name;
  document.getElementById('part-desc').textContent = part.desc;

  const badge = document.getElementById('discovered-badge');
  if (badge) badge.style.display = 'none';

  panel.classList.add('visible');

  // update progress dot for this part
  const pd = document.getElementById('prog-' + part.id);
  if (pd) pd.classList.add('discovered');

  // check if all done
  if (allDiscovered(carId, view)) {
    setTimeout(() => updateAllDonePanel(), 600);
  }
}

function updateAllDonePanel() {
  const carId = S.currentCar;
  const view = S.currentView;
  const panel = document.getElementById('all-done-panel');
  const partPanel = document.getElementById('part-panel');

  if (!panel) return;

  if (allDiscovered(carId, view)) {
    partPanel.classList.remove('visible');
    panel.classList.add('visible');

    const otherView = view === 'exterior' ? 'interior' : 'exterior';
    const otherDone = allDiscovered(carId, otherView);

    document.getElementById('all-done-title').textContent =
      view === 'exterior' ? 'You know the outside!' : 'You know the inside!';

    document.getElementById('all-done-sub').textContent =
      otherDone
        ? 'You found every part of this car. Amazing!'
        : view === 'exterior'
          ? 'Now flip inside and explore the cockpit.'
          : 'Now flip outside and explore the body.';

    const flipBtn = document.getElementById('flip-btn');
    if (otherDone) {
      flipBtn.textContent = '← Back to cars';
      flipBtn.onclick = () => { showScreen('select'); renderSelectScreen(); };
    } else {
      flipBtn.textContent = view === 'exterior' ? 'Go inside →' : 'Go outside →';
      flipBtn.onclick = () => switchView(otherView);
    }
  } else {
    panel.classList.remove('visible');
  }
}

function switchView(view) {
  S.currentView = view;
  activePartId = null;
  save();

  // fade photo
  const photo = document.getElementById('explore-photo');
  photo.classList.add('fade');
  setTimeout(() => {
    renderExplorer();
    photo.classList.remove('fade');
  }, 300);

  document.getElementById('part-panel').classList.remove('visible');
  document.getElementById('all-done-panel').classList.remove('visible');
}

// ── SERVICE WORKER ────────────────────────────────────
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

// ── INIT ──────────────────────────────────────────────
function init() {
  load();
  registerSW();

  if (!S.onboarded) {
    showScreen('onboard');
  } else {
    showScreen('select');
    renderSelectScreen();
  }
}

document.addEventListener('DOMContentLoaded', init);

'use strict';

const SK = 'mcw_v4';
let S = { onboarded: false, discovered: {}, currentCar: null, currentView: 'exterior' };

const load = () => { try { const d = localStorage.getItem(SK); if (d) S = {...S, ...JSON.parse(d)}; } catch(e) {} };
const save = () => { try { localStorage.setItem(SK, JSON.stringify(S)); } catch(e) {} };

function key(c, v, p) { return c + '_' + v + '_' + p; }
function isDisc(c, v, p) { return !!S.discovered[key(c, v, p)]; }
function markDisc(c, v, p) { S.discovered[key(c, v, p)] = true; save(); }

function countDisc(carId, view) {
  const car = CARS.find(c => c.id === carId);
  if (!car) return { done: 0, total: 0 };
  const parts = car[view].parts;
  return { done: parts.filter(p => isDisc(carId, view, p.id)).length, total: parts.length };
}

function allDisc(carId, view) {
  const { done, total } = countDisc(carId, view);
  return done > 0 && done === total;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) el.classList.add('active');
}

function startApp() { S.onboarded = true; save(); showScreen('select'); renderSelect(); }

// ── SELECT ────────────────────────────────────────────
function renderSelect() {
  const container = document.getElementById('car-cards');
  container.innerHTML = '';
  CARS.forEach(car => {
    const ext = countDisc(car.id, 'exterior');
    const int = countDisc(car.id, 'interior');
    const total = ext.done + int.done;
    const max = ext.total + int.total;
    const label = total === 0 ? 'Tap to start exploring' : total === max ? '✓ All parts found!' : `${total} of ${max} parts found`;
    const dots = car.exterior.parts.map(p =>
      `<div class="mini-dot ${isDisc(car.id,'exterior',p.id)?'done':''}"></div>`).join('');

    const card = document.createElement('div');
    card.className = 'car-select-card';
    card.onclick = () => openCar(car.id);
    card.innerHTML = `
      <img class="car-select-photo" src="${car.exterior.photo}" alt="${car.brand} ${car.model}" loading="lazy" />
      <div class="car-select-overlay">
        <div class="car-select-brand" style="color:${car.color}">${car.brand.toUpperCase()}</div>
        <div class="car-select-model">${car.model}</div>
        <div class="car-progress-row">${dots}<span class="progress-label">${label}</span></div>
      </div>`;
    container.appendChild(card);
  });
}

// ── EXPLORER ──────────────────────────────────────────
let activePart = null;
let hintHidden = false;

function openCar(carId) {
  S.currentCar = carId;
  S.currentView = 'exterior';
  activePart = null; hintHidden = false;
  save(); showScreen('explore'); renderExplorer();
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

  // toggle state
  document.querySelectorAll('.toggle-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.view === view));

  // progress dots bar
  document.getElementById('progress-dots-bar').innerHTML =
    parts.map(p => `<div class="prog-dot ${isDisc(carId,view,p.id)?'discovered':''}" id="pd-${p.id}"></div>`).join('');

  // hotspots — positioned inside .photo-area
  const container = document.getElementById('hotspots-container');
  container.innerHTML = '';
  parts.forEach(part => {
    const dot = document.createElement('div');
    dot.className = 'hotspot' +
      (isDisc(carId, view, part.id) ? ' discovered' : '') +
      (activePart === part.id ? ' active' : '');
    dot.style.left = part.x + '%';
    dot.style.top = part.y + '%';
    dot.innerHTML = `<div class="hotspot-ring"></div><div class="hotspot-center"></div>`;
    dot.addEventListener('click', e => { e.stopPropagation(); tapPart(carId, view, part); });
    container.appendChild(dot);
  });

  // tap hint
  const hint = document.getElementById('tap-hint');
  if (hint) hint.classList.toggle('hide', hintHidden);

  // bottom panel
  renderBottomPanel();
}

function tapPart(carId, view, part) {
  hintHidden = true;
  activePart = part.id;
  markDisc(carId, view, part.id);

  // update just the tapped dot immediately
  document.querySelectorAll('.hotspot').forEach(h => h.classList.remove('active'));
  const hint = document.getElementById('tap-hint');
  if (hint) hint.classList.add('hide');

  renderExplorer();
}

function renderBottomPanel() {
  const carId = S.currentCar;
  const view = S.currentView;
  const panel = document.getElementById('bottom-panel');

  // All done?
  if (allDisc(carId, view)) {
    const other = view === 'exterior' ? 'interior' : 'exterior';
    const otherDone = allDisc(carId, other);
    const title = view === 'exterior' ? 'You know the outside! ⭐' : 'You know the inside! ⭐';
    const sub = otherDone ? 'You found every part of this car!' :
      view === 'exterior' ? 'Now explore the cockpit inside.' : 'Now explore the outside.';
    const btnLabel = otherDone ? '← All cars' : view === 'exterior' ? 'Go inside →' : 'Go outside →';
    const btnAction = otherDone
      ? `showScreen('select'); renderSelect();`
      : `switchView('${other}')`;

    panel.innerHTML = `
      <div class="all-done-content">
        <div class="all-done-icon">🏆</div>
        <div style="flex:1">
          <div class="all-done-title">${title}</div>
          <div class="all-done-sub">${sub}</div>
        </div>
        <button class="flip-btn" onclick="${btnAction}">${btnLabel}</button>
      </div>`;
    return;
  }

  // Part selected?
  if (activePart) {
    const car = CARS.find(c => c.id === carId);
    const part = car[view].parts.find(p => p.id === activePart);
    if (part) {
      panel.innerHTML = `
        <div class="part-name-label">${part.name}</div>
        <div class="part-desc">${part.desc}</div>`;
      return;
    }
  }

  // Default — nothing tapped yet
  panel.innerHTML = `<div class="part-empty">Tap any glowing dot on the car</div>`;
}

function switchView(view) {
  S.currentView = view;
  activePart = null; hintHidden = false;
  save();
  const photo = document.getElementById('explore-photo');
  photo.classList.add('fade');
  setTimeout(() => { renderExplorer(); photo.classList.remove('fade'); }, 280);
  document.getElementById('bottom-panel').innerHTML =
    `<div class="part-empty">Tap any glowing dot on the car</div>`;
}

// ── INIT ──────────────────────────────────────────────
function init() {
  load();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(()=>{});
  if (!S.onboarded) { showScreen('onboard'); }
  else { showScreen('select'); renderSelect(); }
}

document.addEventListener('DOMContentLoaded', init);

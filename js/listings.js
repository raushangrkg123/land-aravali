'use strict';

/* ===== Sample data: replace with your API or database ===== (price in lakh) */
const PLOTS = [
  { id: '008', region: 'jaipur', area: 'Jaipur outskirts', size: 3, type: 'Residential', price: 340, days: 1, checks: 6, status: 'Available', by: 'Owner', colour: '#3a6ea5', x: 198, y: 366 },
  { id: '007', region: 'highway', area: 'Kotputli area', size: 4, type: 'Residential', price: 160, days: 2, checks: 4, status: 'Available', by: 'Adviser', colour: '#8a6508', x: 245, y: 288 },
  { id: '001', region: 'alwar', area: 'Alwar district', size: 8, type: 'Farm', price: 240, days: 3, checks: 6, status: 'Available', by: 'Owner', colour: '#5d6b66', x: 443, y: 200 },
  { id: '004', region: 'highway', area: 'Behror area', size: 12, type: 'Commercial', price: 750, days: 5, checks: 5, status: 'Available', by: 'Adviser', colour: '#8a6508', x: 275, y: 232 },
  { id: '002', region: 'sariska', area: 'Ajabgarh area', size: 6, type: 'Retreat', price: 180, days: 7, checks: 6, status: 'Available', by: 'Owner', colour: '#2f6d66', x: 544, y: 230 },
  { id: '006', region: 'sariska', area: 'Sariska belt', size: 2, type: 'Residential', price: 90, days: 9, checks: 6, status: 'Under negotiation', by: 'Owner', colour: '#2f6d66', x: 481, y: 268 },
  { id: '003', region: 'bharatpur', area: 'Viratnagar area', size: 14.5, type: 'Farm', price: 520, days: 12, checks: 5, status: 'Under negotiation', by: 'Adviser', colour: '#7a5a8c', x: 335, y: 314 },
  { id: '005', region: 'highway', area: 'Neemrana area', size: 30, type: 'Industrial', price: 1800, days: 20, checks: 6, status: 'Booked', by: 'Adviser', colour: '#8a6508', x: 303, y: 183 }
];

/* Towns on the schematic map: [name, x, y] */
const TOWNS = [['Delhi NCR', 355, 54], ['Bhiwadi', 323, 118], ['Tijara', 393, 123], ['Neemrana', 291, 172], ['Alwar', 425, 183],
  ['Behror', 264, 220], ['Ajabgarh', 537, 215], ['Sariska', 489, 252], ['Bhangarh', 559, 256], ['Kotputli', 231, 274],
  ['Viratnagar', 322, 322], ['Jaipur', 183, 354], ['Ajmer', 65, 399], ['Bharatpur', 634, 118]];

const $ = (id) => document.getElementById(id);
const statusClass = { Available: 'available', 'Under negotiation': 'negotiation', Booked: 'booked' };
const money = (lakh) => lakh >= 100 ? `₹${+(lakh / 100).toFixed(2)} Cr` : `₹${lakh} lakh`;
const perBigha = (p) => {
  const v = p.price / p.size;
  return v >= 100 ? `₹${(v / 100).toFixed(2)} Cr` : `₹${v.toFixed(1)} lakh`;
};

/* Saved plots survive reloads when storage is available */
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('ale-saved')) || []); } catch { /* ignore */ }

function drawMap(visible) {
  const towns = TOWNS.map(([name, x, y]) => {
    const hasPin = ['Neemrana', 'Behror', 'Kotputli', 'Viratnagar', 'Jaipur'].includes(name);
    return `<circle cx="${x}" cy="${y}" r="3.5" fill="#52605b"/><text x="${x + (name === 'Viratnagar' ? 26 : 8)}" y="${hasPin ? y - 5 : y + 4}">${name}</text>`;
  }).join('');
  const pins = visible.map((p) => `
    <g class="pin" data-id="${p.id}" tabindex="0" role="button" aria-label="Plot ${p.id}, ${p.area}, ${money(p.price)}">
      <circle cx="${p.x}" cy="${p.y}" r="12" fill="${p.colour}"/>
      <text x="${p.x}" y="${p.y + 4}" text-anchor="middle">${p.id}</text>
    </g>`).join('');
  $('map').innerHTML = `
    <path fill="#e6e8e3" d="M22 462V338L97 290L170 333L250 270L345 325L430 233L515 278L600 195L709 260V462Z"/>
    <ellipse cx="515" cy="238" rx="86" ry="54" fill="#c2d3ce" fill-opacity=".75" stroke="#a9bcb6" stroke-dasharray="4 3"/>
    <polyline points="355,54 323,118 291,172 264,220 231,274 183,354" fill="none" stroke="#d1a21f" stroke-width="5" stroke-linejoin="round"/>
    ${towns}${pins}`;
}

const card = (p) => `
  <article class="plot" id="plot-${p.id}">
    <div class="plot-photo" style="--c:${p.colour}">Photo<br>placeholder</div>
    <div class="plot-body">
      <span class="status status-${statusClass[p.status]}">${p.status}</span>
      <h2>${money(p.price)}</h2>
      <p>${p.area} · ${p.size} bigha · ${p.type}</p>
      <p>${perBigha(p)} per bigha · ${p.days} day${p.days > 1 ? 's' : ''} on ALE · ${p.checks}/6 checks done</p>
      <button type="button" class="btn btn-gold" data-view="${p.id}">View details</button>
      <button type="button" class="btn btn-outline-plain" data-save="${p.id}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id) ? 'Saved ✓' : 'Save'}</button>
    </div>
  </article>`;

const inRange = (value, range) => {
  if (!range) return true;
  const [min, max] = range.split('-').map(Number);
  return value >= min && value < max;
};

function render() {
  const f = Object.fromEntries(['Region', 'Type', 'Price', 'Area', 'Status', 'By', 'Sort'].map((k) => [k, $(`f${k}`).value]));
  const sorters = { new: (a, b) => a.days - b.days, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, area: (a, b) => b.size - a.size };
  const visible = PLOTS.filter((p) =>
    (!f.Region || p.region === f.Region) && (!f.Type || p.type === f.Type) && (!f.Status || p.status === f.Status) &&
    (!f.By || p.by === f.By) && inRange(p.price, f.Price) && inRange(p.size, f.Area)).sort(sorters[f.Sort]);

  $('count').textContent = `${visible.length} plot${visible.length === 1 ? '' : 's'} · sample data`;
  $('crumb').textContent = $('fRegion').selectedOptions[0].text;
  $('list').innerHTML = visible.length ? visible.map(card).join('')
    : '<div class="listing-box">No plots match these filters. <button type="button" class="btn btn-link p-0 align-baseline" data-reset>Clear filters</button></div>';
  drawMap(visible);
}

function select(id, scroll) {
  document.querySelectorAll('.pin, .plot').forEach((el) =>
    el.classList.toggle('active', el.dataset.id === id || el.id === `plot-${id}`));
  if (scroll) $(`plot-${id}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showDetails(id) {
  const p = PLOTS.find((x) => x.id === id);
  const rows = [['Property ID', `ALE-${p.id}`], ['Area', p.area], ['Size', `${p.size} bigha`], ['Land type', p.type],
    ['Asking price', money(p.price)], ['Per bigha', perBigha(p)], ['Status', p.status], ['Listed by', p.by]];
  $('detailTitle').textContent = `${money(p.price)} · ${p.area}`;
  $('detailBody').innerHTML = `
    <dl class="row mb-3">${rows.map(([k, v]) => `<dt class="col-5">${k}</dt><dd class="col-7">${v}</dd>`).join('')}</dl>
    <p class="mb-1">${p.checks} of 6 checks done</p>
    <div class="progress" role="progressbar" aria-label="Checks done" aria-valuenow="${p.checks}" aria-valuemin="0" aria-valuemax="6">
      <div class="progress-bar bg-success" style="width:${p.checks / 6 * 100}%"></div>
    </div>
    <p class="fine muted mt-3 mb-0">Sample data. Exact location is shared after ID check and NDA.</p>`;
  const message = `I am interested in plot ALE-${p.id} (${p.area}).`;
  const ask = $('detailAsk');
  const url = whatsappUrl(message);
  ask.href = url || `mailto:${CONFIG.email}?subject=${encodeURIComponent(message)}`;
  ask.textContent = url ? 'Enquire on WhatsApp' : 'Enquire by email';
  bootstrap.Modal.getOrCreateInstance($('detail')).show();
}

$('filters').addEventListener('change', render);
$('filters').addEventListener('submit', (e) => e.preventDefault());

$('list').addEventListener('click', (e) => {
  if (e.target.closest('[data-reset]')) { $('filters').reset(); render(); return; }
  const view = e.target.closest('[data-view]');
  const save = e.target.closest('[data-save]');
  if (view) showDetails(view.dataset.view);
  else if (save) {
    const id = save.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem('ale-saved', JSON.stringify([...saved])); } catch { /* ignore */ }
    save.textContent = saved.has(id) ? 'Saved ✓' : 'Save';
    save.setAttribute('aria-pressed', saved.has(id));
  } else {
    const plot = e.target.closest('.plot');
    if (plot) select(plot.id.replace('plot-', ''));
  }
});

$('map').addEventListener('click', (e) => {
  const pin = e.target.closest('.pin');
  if (pin) select(pin.dataset.id, true);
});
$('map').addEventListener('keydown', (e) => {
  const pin = e.target.closest('.pin');
  if (pin && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(pin.dataset.id, true); }
});

/* Region cards on the home page link here with ?region=... */
const wanted = new URLSearchParams(location.search).get('region');
if ([...$('fRegion').options].some((o) => o.value === wanted)) $('fRegion').value = wanted;
render();

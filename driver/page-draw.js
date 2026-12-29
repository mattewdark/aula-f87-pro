// Поклавишный RGB-редактор. Рисование работает непрерывным движением указателя,
// а не только отдельными кликами по кейкапам.
import { LAYOUT, KB_W, KB_H } from './layout.js';
import { SLOT } from './keycodes.js';
import { $, state, withBusy, banner, log } from './ui.js';
import { t } from './i18n.js';

const colors = Object.create(null);
let active = '#36a7ff', eraser = false, painting = false, lastPainted = '';
let liveTimer = null, liveBusy = false, livePending = false;
const board = $('drawBoard');
const colorInput = $('drawColor');
const presetBox = $('drawPresets');
const keys = new Map();
const PRESETS = ['#ff4545','#ff9f43','#ffd43b','#75d65b','#27c9a8','#36a7ff','#7867ff','#d66bdb','#ffffff','#8b98a2'];

function paint(name) {
  if (!name || !keys.has(name) || name === lastPainted) return;
  lastPainted = name;
  if (eraser) delete colors[name]; else colors[name] = active;
  const key = keys.get(name);
  key.classList.toggle('painted', !eraser);
  key.style.setProperty('--paint', eraser ? 'transparent' : active);
  key.style.background = colors[name] || '';
  scheduleLiveSend();
}
function pickAtPoint(x, y) {
  const hit = document.elementFromPoint(x, y)?.closest?.('.draw-key');
  if (hit && board.contains(hit)) paint(hit.dataset.name);
}
function scheduleLiveSend() {
  if (liveTimer) clearTimeout(liveTimer);
  liveTimer = setTimeout(flushLiveSend, 220);
}
async function flushLiveSend() {
  liveTimer = null;
  if (!state.kb || (!state.demo && !state.canWrite)) return;
  if (liveBusy) { livePending = true; return; }
  liveBusy = true;
  try { await state.kb.writeCustomRgb(buildPayload()); }
  catch (err) { banner('bad', 'draw.liveFailed', { msg: err.message }); }
  finally {
    liveBusy = false;
    if (livePending) { livePending = false; scheduleLiveSend(); }
  }
}
function render() {
  board.textContent = '';
  keys.clear();
  for (const [name, x, y, w] of LAYOUT) {
    const k = document.createElement('button');
    k.type = 'button'; k.className = 'draw-key'; k.dataset.name = name;
    k.textContent = name; k.title = name;
    k.style.left = `${x / KB_W * 100}%`;
    k.style.top = `${y / KB_H * 100}%`;
    k.style.width = `${w / KB_W * 100}%`;
    k.style.height = `${.82 / KB_H * 100}%`;
    if (colors[name]) {
      k.classList.add('painted'); k.style.background = colors[name];
      k.style.setProperty('--paint', colors[name]);
    }
    board.appendChild(k); keys.set(name, k);
  }
}
function renderPresets() {
  presetBox.textContent = '';
  for (const color of PRESETS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'draw-preset'; b.style.background = color;
    b.title = color.toUpperCase(); b.setAttribute('aria-label', `Цвет ${color}`);
    b.classList.toggle('active', active.toLowerCase() === color.toLowerCase() && !eraser);
    b.onclick = () => { active = color; eraser = false; colorInput.value = color; updateTools(); };
    presetBox.appendChild(b);
  }
}
function updateTools() {
  $('drawBrush').classList.toggle('active', !eraser);
  $('drawEraser').classList.toggle('active', eraser);
  renderPresets();
}

// Устойчивое рисование мышью/пером/тачем: отслеживаем указатель на document,
// поэтому мазок не обрывается при выходе за границы отдельного кейкапа.
board.addEventListener('pointerdown', e => {
  const key = e.target.closest?.('.draw-key');
  if (!key || !board.contains(key)) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  painting = true;
  lastPainted = '';
  paint(key.dataset.name);
  e.preventDefault();
});
document.addEventListener('pointermove', e => {
  if (!painting) return;
  if (e.pointerType === 'mouse' && !(e.buttons & 1)) { stopPainting(); return; }
  pickAtPoint(e.clientX, e.clientY);
}, { passive: true });
function stopPainting() { painting = false; lastPainted = ''; }
document.addEventListener('pointerup', stopPainting);
document.addEventListener('pointercancel', stopPainting);
window.addEventListener('blur', stopPainting);

colorInput.addEventListener('input', () => { active = colorInput.value; eraser = false; updateTools(); });
$('drawBrush').onclick = () => { eraser = false; updateTools(); };
$('drawEraser').onclick = () => { eraser = true; updateTools(); };
$('drawFill').onclick = () => { for (const [name] of LAYOUT) colors[name] = active; render(); scheduleLiveSend(); };
$('drawClear').onclick = () => { for (const k of Object.keys(colors)) delete colors[k]; render(); scheduleLiveSend(); };

$('drawSave').onclick = () => {
  const blob = new Blob([JSON.stringify({ format: 'aula-f87pro-drawing', version: 1, colors }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: 'aula-f87pro-drawing.json' });
  a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const load = $('drawLoad');
$('drawLoadBtn').onclick = () => load.click();
load.onchange = async () => {
  const f = load.files?.[0]; if (!f) return;
  try {
    const o = JSON.parse(await f.text());
    if (o.format !== 'aula-f87pro-drawing' || o.version !== 1 || !o.colors || typeof o.colors !== 'object') throw Error(t('draw.invalidFile'));
    for (const [k, v] of Object.entries(o.colors)) if (!keys.has(k) || typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) throw Error(t('draw.invalidColor'));
    for (const k of Object.keys(colors)) delete colors[k];
    Object.assign(colors, o.colors); render(); scheduleLiveSend(); banner('ok', 'draw.loaded');
  } catch (e) { banner('bad', 'draw.loadFailed', { msg: e.message }); }
  load.value = '';
};

function buildPayload() {
  const payload = new Uint8Array(384);
  for (const [name, slot] of Object.entries(SLOT)) {
    if (!Number.isInteger(slot) || slot < 0 || slot > 125) continue;
    const value = colors[name]; if (!value) continue;
    payload.set([parseInt(value.slice(1,3),16),parseInt(value.slice(3,5),16),parseInt(value.slice(5,7),16)], slot * 3);
  }
  payload[382] = 0x5A; payload[383] = 0xA5;
  return payload;
}
function saveSendBackup(payload) {
  try {
    const key = 'f87pro.customRgbBackups';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.unshift({ savedAt: new Date().toISOString(), colors: { ...colors }, payload: Array.from(payload) });
    localStorage.setItem(key, JSON.stringify(list.slice(0, 30)));
  } catch (e) { log('err', t('draw.backupFailed', { msg: e.message })); throw new Error(t('draw.backupFailed', { msg: e.message })); }
}
$('drawSend').onclick = async () => {
  if (!state.kb) { banner('warn', 'draw.connectFirst'); return; }
  if (!state.demo && !state.canWrite) { banner('bad', 'bn.readonly'); return; }
  const payload = buildPayload();
  await withBusy(t('draw.sending'), async () => {
    saveSendBackup(payload);
    const result = await state.kb.writeCustomRgb(payload);
    banner('ok', result.demo ? 'draw.demoSent' : 'draw.sent');
  });
};

render(); updateTools();

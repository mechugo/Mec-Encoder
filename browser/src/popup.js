if (typeof globalThis.browser === 'undefined') globalThis.browser = chrome;   // Chrome e Edge
/* Menu do ícone.
   Aba Baixar: mostra o link que vai ser baixado (o copiado ou a página) e as opções.
   Aba Avançado: botão em cima dos vídeos (liga/desliga, posição padrão) e as duas listas de sites.
   Embaixo, nas duas abas: esconder o botão no site aberto ou desligar o Mec Encoder nele. */
let T = null;   // textos do idioma escolhido (null = o do navegador)
const t = (k) => (T && T[k]) || browser.i18n.getMessage(k);
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
function texts() {
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('.add input').forEach((el) => { el.placeholder = t('blockedPh'); });
}

let tab = null;
let peek = { urls: [], from: '', page: '' };
let useClip = true;   // com link copiado e página de vídeo ao mesmo tempo: qual usar

const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '');
const siteOf = (u) => { try { const h = new URL(u).hostname.replace(/^www\./, ''); return /^https?:/.test(u) ? h : ''; } catch { return ''; } };

// ---------- abas ----------
function showTab(name) {
  $$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  $('#tab-main').hidden = name !== 'main'; $('#tab-adv').hidden = name !== 'adv';
  browser.storage.local.set({ popupTab: name });
}
$$('.tabs button').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

// ---------- aba Baixar ----------
function current() {
  if (isOff('siteOff')) return null;
  if (peek.from === 'clipboard' && useClip) return { label: t('popupCopied'), urls: peek.urls, clip: true };
  if (peek.page) return { label: t('popupPage'), urls: [peek.page], link: peek.page };
  if (peek.from === 'link' || peek.from === 'page') return { label: t('popupPage'), urls: peek.urls, link: peek.urls[0] };
  return null;
}

function render() {
  const c = current();
  $('#src').classList.toggle('none', !c);
  $('#tab-main').classList.toggle('off', !c);
  $('#tab-main').classList.toggle('site-off', isOff('siteOff'));
  $('#srcLabel').textContent = c ? c.label : '';
  $('#srcUrl').textContent = c ? (c.urls.length > 1 ? `${c.urls.length} links` : short(c.urls[0])) : t(isOff('siteOff') ? 'offHere' : 'noLink');
  $('#srcUrl').title = c ? c.urls.join('\n') : '';
  $('#swap').hidden = !c || !(peek.from === 'clipboard' && !!peek.page);
  $('#swap').textContent = useClip ? t('usePage') : t('useClip');
}

function show(text, cls, el) {
  const m = $('#msg'); m.hidden = false; m.className = `msg ${cls || ''}`;
  if (el) { m.textContent = ''; m.append(el); } else m.textContent = text;
}

async function go(kind) {
  const c = current(); if (!c) return;
  $('#tab-main').classList.add('off');
  const r = await browser.runtime.sendMessage({ type: 'send', kind, page: tab ? tab.url : '', link: c.link || '', clip: !!c.clip, tabId: tab && tab.id });
  if (r && r.ok) { show(t('sent'), 'ok'); setTimeout(() => window.close(), kind === 'pick' ? 400 : 900); return; }
  $('#tab-main').classList.remove('off');
  show(r && r.error === 'no-link' ? t('noLink') : t('noApp'), 'err');
}

$$('[data-kind]').forEach((b) => b.addEventListener('click', () => go(b.dataset.kind)));
$('#swap').addEventListener('click', () => { useClip = !useClip; render(); });

// ---------- aba Avançado ----------
const O = { floatCorner: 'top-right', floatBlocked: [], siteOff: [], floatPos: {} };
const save = (o) => { Object.assign(O, o); return browser.storage.local.set(o); };

function renderAdv(on) {
  if (on !== undefined) $('#float').checked = !!on;
  $('#floatOpts').classList.toggle('off', !$('#float').checked);
  $$('.corners button').forEach((b) => b.classList.toggle('on', b.dataset.corner === O.floatCorner));
  renderList('#foldBtn', 'floatBlocked');
  renderList('#foldOff', 'siteOff');
  renderSite();
}

// ---------- as duas listas ----------
const here = () => (tab ? siteOf(tab.url) : '');
const isOff = (list) => { const h = here(); return !!h && O[list].some((d) => h === d || h.endsWith(`.${d}`)); };
async function setSite(list, site, off, exact) {
  if (!site) return;
  const r = await browser.runtime.sendMessage({ type: 'site-set', list, site, off, exact: !!exact, here: here(), tabId: tab && tab.id });
  if (r) Object.assign(O, { floatBlocked: r.floatBlocked, siteOff: r.siteOff });
  renderAdv();
  if (list === 'siteOff') look();
}
function renderList(sel, list) {
  const box = $(sel); const ul = box.querySelector('ul');
  box.querySelector('summary b').textContent = O[list].length || '';
  ul.textContent = '';
  if (!O[list].length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = t('blockedEmpty'); ul.append(li); }
  O[list].forEach((d) => {
    const li = document.createElement('li'); const s = document.createElement('span'); s.textContent = d;
    const x = document.createElement('button'); x.textContent = '×'; x.title = t('blockedRemove');
    x.addEventListener('click', () => setSite(list, d, false, true));
    li.append(s, x); ul.append(li);
  });
}
[['#foldBtn', 'floatBlocked', 'blkOpen'], ['#foldOff', 'siteOff', 'offOpen']].forEach(([sel, list, key]) => {
  const box = $(sel); const input = box.querySelector('input'); const add = box.querySelector('.small');
  add.addEventListener('click', () => { setSite(list, cleanSite(input.value), true); input.value = ''; });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') add.click(); });
  box.addEventListener('toggle', () => browser.storage.local.set({ [key]: box.open }));
});

// "https://www.exemplo.com/abc" → "exemplo.com"
function cleanSite(v) {
  v = v.trim().toLowerCase(); if (!v) return '';
  if (!/^[a-z]+:\/\//.test(v)) v = `https://${v}`;
  try { return new URL(v).hostname.replace(/^www\./, ''); } catch { return ''; }
}
const fl = $('#float');
fl.addEventListener('change', async () => {
  let want = fl.checked;
  // o Firefox pede a permissão de todos os sites (só aqui, com o seu clique); o menu pode fechar nessa hora
  if (want) want = await browser.permissions.request({ origins: ['<all_urls>'] }).catch(() => false);
  const on = await browser.runtime.sendMessage({ type: 'float-set', on: want });
  renderAdv(on);
  $('#floatHint').textContent = on ? t('floatReload') : t('floatSub');
});
// posição padrão nova vale para todos os sites (substitui o que foi arrastado em cada um)
$$('.corners button').forEach((b) => b.addEventListener('click', () => save({ floatCorner: b.dataset.corner, floatPos: {} }).then(() => renderAdv())));

// ---------- idioma ----------
$('#lang').addEventListener('change', async () => {
  T = await browser.runtime.sendMessage({ type: 'lang-set', lang: $('#lang').value });
  texts(); renderAdv(); render();
});

// ---------- opções do site aberto (embaixo, nas duas abas) ----------
function renderSite() {
  const h = here(); const off = isOff('siteOff'); const noBtn = isOff('floatBlocked');
  $('#siteBox').hidden = !h;
  $('#siteName').textContent = h; $('#siteName').title = h;
  // esconder o botão só faz sentido com ele ligado e o Mec Encoder funcionando no site
  $('#hideBtn').hidden = off || !$('#float').checked;
  $('#hideBtn').classList.toggle('is-off', noBtn);
  $('#hideBtn span').textContent = t(noBtn ? 'btnShow' : 'btnHide');
  $('#siteBtn').classList.toggle('is-off', off);
  $('#siteBtn span').textContent = t(off ? 'siteOn' : 'siteOff');
}
$('#hideBtn').addEventListener('click', () => setSite('floatBlocked', here(), !isOff('floatBlocked')));
$('#siteBtn').addEventListener('click', () => setSite('siteOff', here(), !isOff('siteOff')));

// qual link seria baixado; num site desligado nem pergunta ao app
async function look() {
  if (isOff('siteOff')) { $('#msg').hidden = true; render(); return; }
  const r = await browser.runtime.sendMessage({ type: 'peek', page: tab ? tab.url : '' });
  if (r && r.error === 'host-missing') {
    $('#tab-main').classList.add('off'); $('#src').classList.add('none');
    $('#srcUrl').textContent = t('noApp');
    const a = document.createElement('a'); a.href = '#'; a.textContent = t('helpTitle');
    a.onclick = (e) => { e.preventDefault(); browser.runtime.sendMessage({ type: 'help' }); window.close(); };
    show('', 'err', a);
    return;
  }
  peek = { urls: (r && r.urls) || [], from: (r && r.from) || '', page: (r && r.page) || '' };
  render();
  if (!$('#tab-main').hidden) $('#bQuick').focus();
}

// ---------- início ----------
(async () => {
  [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  const st = await browser.storage.local.get(Object.assign({ popupTab: 'main', lang: 'auto', uiText: null, blkOpen: false, offOpen: false }, O));
  Object.assign(O, { floatCorner: st.floatCorner, floatBlocked: st.floatBlocked, siteOff: st.siteOff, floatPos: st.floatPos });
  T = st.uiText; texts(); $('#lang').value = st.lang;
  $('#foldBtn').open = !!st.blkOpen; $('#foldOff').open = !!st.offOpen;
  showTab(st.popupTab);
  renderAdv(await browser.runtime.sendMessage({ type: 'float-get' }));

  look();
})();

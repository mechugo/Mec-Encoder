/* Mec Encoder para Firefox, Chrome e Edge: o meio de campo entre o navegador e o app.
   - Clique no ícone: abre o menu (popup.html), que pergunta aqui qual link seria usado ("peek") e manda baixar ("send").
   - Botão em cima dos vídeos (content/float.js, opcional): manda o link da página ou do post do X ("send").
   - Botão direito num link, vídeo ou página: Mec Encoder › Baixar vídeo / só o áudio / GIF.
   Quem decide o link e abre o app é o mec-link.exe (native messaging, host "com.hugomec.mecencoder"). */
// Chrome e Edge: a API se chama chrome.* (o Firefox tem as duas)
if (typeof globalThis.browser === 'undefined') globalThis.browser = chrome;
const HOST = 'com.hugomec.mecencoder';
/* Idioma: o do navegador ("auto") ou o escolhido em Avançado. O navegador não deixa trocar o idioma do i18n, então o
   escolhido vai para o storage (uiText = textos daquele idioma; null = usar o do navegador). O menu, a ajuda e o botão
   leem dali. Refeito quando a extensão atualiza ou o navegador abre, para os textos nunca ficarem velhos. */
const LANGS = ['pt_BR', 'en', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'ru', 'zh_CN'];
let T = null;
const t = (k) => (T && T[k]) || browser.i18n.getMessage(k);
let ready = browser.storage.local.get({ uiText: null }).then((v) => { T = v.uiText; }, () => {});
async function langSync() {
  const { lang = 'auto' } = await browser.storage.local.get('lang');
  let use = LANGS.includes(lang) ? lang : '';
  // qualquer português usa os textos do Brasil (sem isto, só o "pt-BR" exato usaria)
  if (!use && /^pt\b/i.test(browser.i18n.getUILanguage())) use = 'pt_BR';
  let uiText = null;
  if (use) {
    try {
      const d = await (await fetch(browser.runtime.getURL(`_locales/${use}/messages.json`))).json();
      uiText = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.message]));
    } catch { uiText = null; }
  }
  await browser.storage.local.set({ uiText });
  T = uiText;
  makeMenus();
  browser.action.setTitle({ title: t('actionTitle') });
  return uiText;
}
const CTX = ['link', 'video', 'audio', 'page'];
const KINDS = [['video', 'menuVideo'], ['audio', 'menuAudio'], ['gif', 'menuGif']];

// um de cada vez: refazer o menu duas vezes juntas criaria itens repetidos
let menus = Promise.resolve();
function makeMenus() {
  menus = menus.then(() => browser.contextMenus.removeAll()).then(() => {
    browser.contextMenus.create({ id: 'root', title: t('menuRoot'), contexts: CTX });
    KINDS.forEach(([k, m]) => browser.contextMenus.create({ id: k, parentId: 'root', title: t(m), contexts: CTX }));
    menuShown = null; menuSync();
  }).catch(() => {});
}
browser.runtime.onInstalled.addListener(() => { ready = langSync(); });
browser.runtime.onStartup.addListener(() => { ready = langSync(); });

const isWeb = (u) => /^https?:\/\//i.test(u || '');

async function native(msg) {
  try { return await browser.runtime.sendNativeMessage(HOST, msg); }
  catch (e) { return { ok: false, error: 'host-missing' }; }
}

/* Envia para o app e mostra o resultado no ícone (✓ recebido, ! problema). Sem o app conectado, abre a ajuda. */
async function send(msg, tabId) {
  const r = await native(msg);
  await ready;
  if (r && r.ok) { badge(tabId, '✓', '#2f9e44', `${t('okTitle')}\n${(r.urls || []).join('\n')}`); return r; }
  const err = (r && r.error) || 'host-missing';
  if (err === 'no-link') { badge(tabId, '!', '#e8590c', t('noLink')); return r; }
  badge(tabId, '!', '#e03131', t('noApp'));
  if (err === 'host-missing' || err === 'app-missing') browser.tabs.create({ url: browser.runtime.getURL('help.html') });
  return r;
}

/* Botão em cima de qualquer vídeo (chave na aba Avançado do menu do ícone, desligado por padrão).
   Ligado = permissão "todos os sites" + script registrado (vale no X também, com o link do post).
   Duas listas (os nomes salvos nunca mudam, senão quem atualiza perde a lista dele):
   - floatBlocked "Sites sem o botão": só o botão some; ícone e botão direito continuam.
   - siteOff "Sites desligados": nada do Mec Encoder funciona ali.
   Nas duas o script nem entra na página. */
const FLOAT = {
  id: 'mec-float-3', all: { origins: ['<all_urls>'] },   // mudou o registro (matches, exclude…)? Suba o número
  // quadros de CAPTCHA: o script nem entra (senão a verificação pode falhar)
  exclude: [
    '*://*.google.com/recaptcha/*', '*://*.recaptcha.net/*', '*://*.hcaptcha.com/*', '*://challenges.cloudflare.com/*',
    '*://*.arkoselabs.com/*', '*://*.funcaptcha.com/*', '*://*.geetest.com/*', '*://*.captcha-delivery.com/*', '*://*.awswaf.com/*',
  ],
};
async function floatState() {
  const { float = false } = await browser.storage.local.get('float');
  return float && await browser.permissions.contains(FLOAT.all);
}
const getLists = () => browser.storage.local.get({ floatBlocked: [], siteOff: [] });
const offIn = (list, host) => (list || []).some((d) => host === d || host.endsWith(`.${d}`));
const siteOf = (u) => { try { return isWeb(u) ? new URL(u).hostname.replace(/^www\./, '') : ''; } catch { return ''; } };
function siteMatch(d) {
  if (!/^[a-z0-9_.-]+$/i.test(d)) return null;                     // endereço que o navegador recusaria (IPv6…)
  return /^[\d.]+$/.test(d) ? `*://${d}/*` : `*://*.${d}/*`;       // "*.site" vale para o site e os subdomínios
}
// um de cada vez: duas mudanças seguidas não registram o script em dobro
let syncing = Promise.resolve();
const floatSync = () => (syncing = syncing.then(syncNow, syncNow));
async function syncNow() {
  const on = await floatState();
  const l = await getLists();
  const exclude = [...new Set([...FLOAT.exclude, ...[...l.floatBlocked, ...l.siteOff].map(siteMatch).filter(Boolean)])];
  const regs = await browser.scripting.getRegisteredContentScripts();
  // versões antigas do registro saem
  const old = regs.filter((r) => r.id.startsWith('mec-float') && r.id !== FLOAT.id).map((r) => r.id);
  if (old.length) await browser.scripting.unregisterContentScripts({ ids: old });
  const cur = regs.find((r) => r.id === FLOAT.id);
  const same = cur && [...(cur.excludeMatches || [])].sort().join() === [...exclude].sort().join();
  if (cur && (!on || !same)) await browser.scripting.unregisterContentScripts({ ids: [FLOAT.id] });
  if (on && !same) {
    await browser.scripting.registerContentScripts([{
      id: FLOAT.id, matches: ['<all_urls>'], excludeMatches: exclude,
      js: ['content/float.js'], allFrames: true, runAt: 'document_idle', persistAcrossSessions: true,
    }]);
  }
  return on;
}
browser.runtime.onStartup.addListener(floatSync);
browser.runtime.onInstalled.addListener(floatSync);
browser.permissions.onRemoved.addListener(floatSync);
browser.storage.onChanged.addListener((ch, area) => { if (area !== 'local' || !(ch.floatBlocked || ch.siteOff)) return; floatSync(); menuSync(); });

/* Põe ou tira um site de uma das listas, refaz o registro e só então recarrega a página aberta (se ela mudou).
   Um pedido de cada vez, para dois cliques seguidos não apagarem um ao outro. */
let editing = Promise.resolve();
const siteSet = (m) => (editing = editing.then(() => editList(m), () => editList(m)));
async function editList({ list, site, off, exact, tabId, here }) {
  const all = await getLists();
  if (!site || !all[list]) return all;
  if (off) all[list] = [...new Set([...all[list], site])].sort();
  else all[list] = all[list].filter((d) => (exact ? d !== site : !offIn([d], site)));
  await browser.storage.local.set({ [list]: all[list] });
  await floatSync();
  if (tabId != null && here && offIn([site], here)) await browser.tabs.reload(tabId).catch(() => {});
  return all;
}

// Site desligado: o menu do botão direito também some (sem permissão para ver o endereço, o clique é que é recusado)
let menuShown = null;
async function menuSync() {
  const [tab] = await browser.tabs.query({ active: true, lastFocusedWindow: true }).catch(() => []);
  const show = !(tab && offIn((await getLists()).siteOff, siteOf(tab.url)));
  if (show === menuShown) return;
  menuShown = show;
  await browser.contextMenus.update('root', { visible: show }).catch(() => { menuShown = null; });
}
browser.tabs.onActivated.addListener(menuSync);
browser.tabs.onUpdated.addListener((id, ch) => { if (ch.url || ch.status === 'loading') menuSync(); });
browser.windows.onFocusChanged.addListener(menuSync);
// o menu do ícone fecha quando o Firefox mostra o pedido de permissão: quem liga a chave é este aviso
browser.permissions.onAdded.addListener(async (p) => {
  if ((p.origins || []).includes('<all_urls>')) { await browser.storage.local.set({ float: true }); floatSync(); }
});

// menu do ícone e botão em cima dos vídeos. Resposta por sendResponse (o jeito que funciona igual no Firefox e no Chrome).
browser.runtime.onMessage.addListener((m, sender, sendResponse) => {
  const p = onMsg(m, sender);
  if (p === undefined) return false;
  Promise.resolve(p).then((r) => sendResponse(r), () => sendResponse(null));
  return true;
});
function onMsg(m, sender) {
  if (!m) return;
  const tabId = sender.tab ? sender.tab.id : m.tabId;
  if (m.type === 'float-get') return floatState();
  if (m.type === 'float-set') {
    return browser.storage.local.set({ float: !!m.on }).then(async () => {
      const on = await floatSync();
      if (!m.on) await browser.permissions.remove(FLOAT.all).catch(() => {});
      return on;
    });
  }
  // quadro dentro de uma página (ex.: login de outro site): vale o que foi escolhido para a página
  if (m.type === 'float-top') {
    return getLists().then((l) => offIn([...l.floatBlocked, ...l.siteOff], siteOf(sender.tab && sender.tab.url)));
  }
  if (m.type === 'site-set') return siteSet(m);
  if (m.type === 'lang-set') return browser.storage.local.set({ lang: m.lang }).then(langSync);
  if (m.type === 'peek') return native({ action: 'peek', page: m.page || '' });
  if (m.type === 'send') return send({ link: isWeb(m.link) ? m.link : '', page: m.page || '', kind: m.kind || 'video', clip: !!m.clip }, tabId);
  if (m.type === 'help') return browser.tabs.create({ url: browser.runtime.getURL('help.html') });
}

browser.contextMenus.onClicked.addListener(async (info, tab) => {
  const id = String(info.menuItemId);
  if (!KINDS.some(([k]) => k === id)) return;
  await ready;
  if (offIn((await getLists()).siteOff, siteOf((tab && tab.url) || info.pageUrl))) { badge(tab && tab.id, '!', '#e8590c', t('offHere')); return; }
  // link > endereço do vídeo (se for um arquivo de verdade, não blob:) > página clicada
  let link = info.linkUrl || (isWeb(info.srcUrl) ? info.srcUrl : '');
  if (!link && !info.mediaType) link = info.pageUrl;
  send({ link: isWeb(link) ? link : '', page: info.pageUrl || (tab && tab.url), kind: id }, tab && tab.id);
});

// selo no ícone por alguns segundos, com a explicação ao passar o mouse
const timers = {};
function badge(tabId, text, color, title) {
  const o = tabId != null ? { tabId } : {};
  browser.action.setBadgeBackgroundColor(Object.assign({ color }, o));
  if (browser.action.setBadgeTextColor) browser.action.setBadgeTextColor(Object.assign({ color: '#ffffff' }, o));
  browser.action.setBadgeText(Object.assign({ text }, o));
  browser.action.setTitle(Object.assign({ title }, o));
  clearTimeout(timers[tabId]);
  timers[tabId] = setTimeout(() => {
    browser.action.setBadgeText(Object.assign({ text: '' }, o));
    browser.action.setTitle(Object.assign({ title: t('actionTitle') }, o));
  }, text === '✓' ? 2500 : 6000);
}

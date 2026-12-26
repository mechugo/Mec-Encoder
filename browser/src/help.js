if (typeof globalThis.browser === 'undefined') globalThis.browser = chrome;   // Chrome e Edge
(async () => {
  const { uiText } = await browser.storage.local.get({ uiText: null });   // idioma escolhido em Avançado
  const t = (k) => (uiText && uiText[k]) || browser.i18n.getMessage(k);
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.title = t('helpTitle');
})();

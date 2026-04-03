(() => {
  const TELEGRAM_USERNAME = 'egorgerantidi'; // ваш ник в Telegram (без символа @)

  function openTelegramChat(prefillText) {
    const username = String(TELEGRAM_USERNAME).trim();
    const base = `https://t.me/${encodeURIComponent(username)}`;
    const text = String(prefillText || '').trim();
    const url = text ? `${base}?text=${encodeURIComponent(text)}` : base;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form || !(form instanceof HTMLFormElement)) return;
    if (!form.classList.contains('js-telegram-form')) return;

    e.preventDefault();

    const messageEl = form.querySelector('textarea[name="message"]');
    const message = messageEl instanceof HTMLTextAreaElement ? messageEl.value : '';
    const prefill = message ? `Запрос с сайта 42px:\n\n${message}` : 'Запрос с сайта 42px:';
    openTelegramChat(prefill);
  });
})();
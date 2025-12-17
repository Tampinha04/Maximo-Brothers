(() => {
  const $ = (q, el=document) => el.querySelector(q);
  const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));

  // Mobile menu
  const btn = $('.nav__btn');
  const menu = $('#menu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('#menu a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }));
  }

  // Copy email
  $$('.ghost[data-copy]').forEach(b => {
    b.addEventListener('click', async () => {
      const text = b.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        const old = b.textContent;
        b.textContent = 'Copiado ✓';
        setTimeout(() => (b.textContent = old), 1200);
      } catch {
        alert('Não consegui copiar. Email: ' + text);
      }
    });
  });

  // Form -> WhatsApp
  const form = $('.form');
  const submit = $('[data-submit]');
  if (form && submit) {
    submit.addEventListener('click', () => {
      const data = new FormData(form);
      const nome = (data.get('nome') || '').toString().trim();
      const whats = (data.get('whats') || '').toString().trim();
      const serv = (data.get('servico') || '').toString().trim();
      const msg  = (data.get('msg') || '').toString().trim();

      const lines = [
        'Quero uma proposta da Maximo Brother.',
        nome ? `Nome: ${nome}` : '',
        whats ? `WhatsApp: ${whats}` : '',
        serv ? `Interesse: ${serv}` : '',
        msg ? `Mensagem: ${msg}` : 'Mensagem: URGENTE'
      ].filter(Boolean);

      const text = encodeURIComponent(lines.join('\n'));
      const phone = '5500000000000'; // <-- TROQUE PELO SEU NÚMERO (DDI+DDD+NUM)
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
    });
  }
})();
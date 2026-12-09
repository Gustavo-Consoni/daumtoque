// Número do WhatsApp que recebe os pedidos (DDI + DDD + número, só dígitos)
const WHATSAPP_NUMBER = '5519997700227';

// Todo elemento com data-whatsapp vira link para o WhatsApp com a mensagem do atributo
document.querySelectorAll('[data-whatsapp]').forEach((el) => {
  const message = el.dataset.whatsapp || 'Olá! Vim pelo site Dá um Toque e quero saber mais sobre os cartões NFC.';
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  el.target = '_blank';
  el.rel = 'noopener';
});

// Menu mobile
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
mobileMenu?.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Cabeçalho ganha fundo ao rolar
const header = document.getElementById('site-header');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Elementos .reveal aparecem ao entrar na tela
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Ano no rodapé
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Liquid glass: o reflexo do vidro acompanha o mouse
document.addEventListener('pointermove', (e) => {
  const el = e.target.closest?.('.glass, .faq');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

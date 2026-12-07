/* ==========================================================
   SCULPTED BY JL – interactiviteit
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Jaartal in de footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- 1. Navigatie ---------- */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  // Achtergrond verschijnt zodra je een stukje scrolt
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburgermenu openen en sluiten
  const setMenu = (open) => {
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';   // geen scroll achter het menu
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- 2. Fade-in bij scrollen (IntersectionObserver) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);               // maar één keer animeren
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible')); // oude browsers: gewoon tonen
  }

  /* ---------- 3. Galerij filter ---------- */
  const filterBtns = document.querySelectorAll('.filter');
  const items = document.querySelectorAll('.gallery__item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      items.forEach(item => {
        const categories = item.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);
        item.classList.toggle('is-hidden', !show);
        if (show) item.classList.add('is-visible');       // zorg dat het item zichtbaar is
      });
    });
  });

  // Als een foto nog niet bestaat, verberg het kapotte icoon (blush vlak blijft staan)
  document.querySelectorAll('.gallery__item img, .about__image img').forEach(img => {
    img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
  });

  /* ---------- 4. Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let current = 0;       // index binnen de zichtbare foto's

  // Alleen de foto's die op dit moment door het filter zichtbaar zijn
  const visibleItems = () => [...items].filter(i => !i.classList.contains('is-hidden'));

  const showImage = (index) => {
    const list = visibleItems();
    current = (index + list.length) % list.length;        // rondgaan: laatste -> eerste
    const img = list[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
  };

  const openLightbox = (item) => {
    current = visibleItems().indexOf(item);
    showImage(current);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  items.forEach(item => item.addEventListener('click', () => openLightbox(item)));
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => showImage(current - 1));
  document.getElementById('lbNext').addEventListener('click', () => showImage(current + 1));

  // Klik naast de foto = sluiten
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // Toetsenbord: Esc sluit, pijltjes bladeren
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(current - 1);
    if (e.key === 'ArrowRight') showImage(current + 1);
  });

  /* ---------- 5. FAQ accordion ---------- */
  const questions = document.querySelectorAll('.accordion__q');

  questions.forEach(q => {
    q.addEventListener('click', () => {
      const isOpen = q.getAttribute('aria-expanded') === 'true';

      // Sluit eerst alle andere vragen, zodat er maar één open is
      questions.forEach(other => other.setAttribute('aria-expanded', 'false'));

      // Open de aangeklikte vraag (of laat hem dicht als hij al open was)
      q.setAttribute('aria-expanded', !isOpen);
    });
  });

});
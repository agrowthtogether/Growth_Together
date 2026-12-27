/* Growth Together : thème, menu mobile, formulaire et visionneuse de la galerie. */
(() => {
  const html = document.documentElement;

  // Thème : posé dans le <head> pour éviter un flash, mémorisé ici.
  const theme = document.getElementById('theme');
  const nommer = () => theme.setAttribute('aria-label', html.dataset.theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre');
  if (theme) {
    nommer();
    theme.addEventListener('click', () => {
      html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('gt-theme', html.dataset.theme); } catch (e) {}
      nommer();
    });
  }

  const barre = document.querySelector('.barre');
  const coller = () => barre.classList.toggle('collee', scrollY > 8);
  addEventListener('scroll', coller, { passive: true });
  coller();

  // Menu mobile
  const bouton = document.getElementById('ouvrir');
  const menu = document.getElementById('menu');
  const basculer = (ouvert) => {
    menu.classList.toggle('ouvert', ouvert);
    bouton.setAttribute('aria-expanded', String(ouvert));
    bouton.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  bouton.addEventListener('click', () => basculer(!menu.classList.contains('ouvert')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) basculer(false); });
  document.addEventListener('click', (e) => { if (!barre.contains(e.target)) basculer(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('ouvert')) { basculer(false); bouton.focus(); }
  });

  // Formulaire : évite le double envoi
  const envoi = document.querySelector('form[name="contact"]');
  if (envoi) {
    const b = envoi.querySelector('button[type="submit"]');
    const texte = b.textContent;
    envoi.addEventListener('submit', () => { b.disabled = true; b.textContent = 'Envoi en cours…'; });
    addEventListener('pageshow', () => { b.disabled = false; b.textContent = texte; });
  }

  // Galerie
  const vue = document.getElementById('visionneuse');
  if (vue) {
    const vignettes = [...document.querySelectorAll('.galerie button')];
    const img = vue.querySelector('img');
    const legende = vue.querySelector('p');
    let i = 0;
    const montrer = (n) => {
      i = (n + vignettes.length) % vignettes.length;
      const v = vignettes[i].querySelector('img');
      img.src = v.currentSrc || v.src;
      img.alt = v.alt;
      legende.textContent = `${v.alt} (${i + 1} sur ${vignettes.length})`;
    };
    vignettes.forEach((v, n) => v.addEventListener('click', () => { montrer(n); vue.showModal(); }));
    vue.querySelector('.prec').addEventListener('click', () => montrer(i - 1));
    vue.querySelector('.suiv').addEventListener('click', () => montrer(i + 1));
    vue.querySelector('.fermer').addEventListener('click', () => vue.close());
    vue.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') montrer(i - 1);
      if (e.key === 'ArrowRight') montrer(i + 1);
    });
    let x = 0;
    vue.addEventListener('touchstart', (e) => { x = e.changedTouches[0].clientX; }, { passive: true });
    vue.addEventListener('touchend', (e) => {
      const d = e.changedTouches[0].clientX - x;
      if (Math.abs(d) > 40) montrer(i + (d < 0 ? 1 : -1));
    }, { passive: true });
  }
})();

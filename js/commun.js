/* ============================================================
   DH TECH AGENCY — Menu commun à toutes les pages
   Ordinateur : sous-menus au survol, au clic et au clavier.
   Tablette et téléphone : menu plein écran avec rubriques dépliables.
   ============================================================ */
(function () {
  'use strict';

  const entete = document.querySelector('.site-header');
  const menu = document.getElementById('menu');
  if (!entete || !menu) return;
  const bouton = entete.querySelector('.menu-bouton');
  const groupes = [...menu.querySelectorAll('.menu-groupe')];
  const mobile = matchMedia('(max-width: 1199px)');
  const survol = matchMedia('(hover: hover) and (pointer: fine)');
  const titre = (g) => g.querySelector('.menu-titre');
  let minuterie = 0;
  let ouvertAu = 0;

  /* ---------- Sous-menus ---------- */
  function ouvrir(groupe) {
    clearTimeout(minuterie);
    groupes.forEach((g) => {
      const oui = g === groupe;
      if (oui && !g.classList.contains('ouvert')) ouvertAu = performance.now();
      g.classList.toggle('ouvert', oui);
      titre(g).setAttribute('aria-expanded', String(oui));
    });
    entete.classList.toggle('volet-ouvert', Boolean(groupe) && !mobile.matches);
    placerTrait();
  }
  const ouvert = () => groupes.find((g) => g.classList.contains('ouvert'));

  groupes.forEach((g) => {
    titre(g).addEventListener('click', () => {
      // Au survol, le sous-menu vient déjà de s'ouvrir : le clic ne doit pas le refermer aussitôt
      const vientDeSOuvrir = !mobile.matches && performance.now() - ouvertAu < 500;
      if (g.classList.contains('ouvert') && !vientDeSOuvrir) ouvrir(null); else ouvrir(g);
    });
    g.addEventListener('pointerenter', (e) => {
      if (mobile.matches || e.pointerType !== 'mouse') return;
      clearTimeout(minuterie);
      minuterie = setTimeout(() => ouvrir(g), ouvert() ? 70 : 110);
    });
    g.addEventListener('pointerleave', (e) => {
      if (mobile.matches || e.pointerType !== 'mouse') return;
      clearTimeout(minuterie);
      minuterie = setTimeout(() => ouvrir(null), 260);
    });
    g.addEventListener('keydown', (e) => {
      const liens = [...g.querySelectorAll('.volet-menu a')];
      const i = liens.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!g.classList.contains('ouvert')) ouvrir(g);
        const n = i < 0 ? (e.key === 'ArrowDown' ? 0 : liens.length - 1) : i + (e.key === 'ArrowDown' ? 1 : -1);
        if (n < 0) titre(g).focus(); else liens[Math.min(n, liens.length - 1)].focus();
      }
    });
    g.addEventListener('focusout', (e) => {
      if (!mobile.matches && e.relatedTarget && !g.contains(e.relatedTarget)) { clearTimeout(minuterie); if (g.classList.contains('ouvert')) ouvrir(null); }
    });
  });

  // Flèches gauche et droite entre les rubriques
  const rubriques = [...menu.querySelectorAll('.menu-liste > li > .menu-titre')];
  menu.addEventListener('keydown', (e) => {
    const i = rubriques.indexOf(document.activeElement);
    if (i < 0 || mobile.matches || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    rubriques[(i + (e.key === 'ArrowRight' ? 1 : -1) + rubriques.length) % rubriques.length].focus();
  });

  /* ---------- Trait lumineux : il glisse vers la rubrique visée ---------- */
  const trait = document.createElement('span');
  trait.className = 'menu-trait';
  trait.setAttribute('aria-hidden', 'true');
  menu.append(trait);
  let vise = null;
  function placerTrait() {
    const cible = vise || (ouvert() && titre(ouvert())) || menu.querySelector('.menu-liste > li > [aria-current], .menu-groupe.ici > .menu-titre');
    trait.style.opacity = cible && !mobile.matches ? '1' : '0';
    if (!cible || mobile.matches || !trait.offsetParent) return;
    const a = cible.getBoundingClientRect();
    const b = trait.offsetParent.getBoundingClientRect();
    trait.style.transform = 'translateX(' + (a.left - b.left + 12) + 'px) scaleX(' + (a.width - 24) / 100 + ')';
  }
  rubriques.forEach((r) => {
    r.addEventListener('pointerenter', () => { vise = r; placerTrait(); });
    r.addEventListener('focus', () => { vise = r; placerTrait(); });
    r.addEventListener('blur', () => { vise = null; placerTrait(); });
  });
  menu.addEventListener('pointerleave', () => { vise = null; placerTrait(); });
  placerTrait();
  requestAnimationFrame(() => trait.classList.add('pret'));
  if (document.fonts) document.fonts.ready.then(placerTrait);

  // Lumière qui suit la souris dans les sous-menus
  if (survol.matches) menu.querySelectorAll('.volet-corps').forEach((v) => v.addEventListener('pointermove', (e) => {
    const r = v.getBoundingClientRect();
    v.style.setProperty('--sx', e.clientX - r.left + 'px');
    v.style.setProperty('--sy', e.clientY - r.top + 'px');
  }, { passive: true }));

  /* ---------- Menu plein écran ---------- */
  const reste = () => [...document.body.children].filter((e) => e !== entete && !/^(SCRIPT|STYLE|DIALOG)$/.test(e.tagName));
  const libelle = bouton.querySelector('.visuellement-cache');
  function basculer(oui, rendreFocus) {
    if (entete.classList.contains('menu-ouvert') === oui) return;
    entete.classList.toggle('menu-ouvert', oui);
    document.documentElement.classList.toggle('menu-fige', oui);
    bouton.setAttribute('aria-expanded', String(oui));
    libelle.textContent = oui ? 'Fermer le menu' : 'Menu';
    reste().forEach((e) => { e.inert = oui; });
    ouvrir(oui ? groupes.find((g) => g.classList.contains('ici')) || null : null);
    if (oui) menu.scrollTop = 0;
    if (rendreFocus) bouton.focus();
  }
  bouton.addEventListener('click', () => basculer(!entete.classList.contains('menu-ouvert')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { basculer(false); if (!mobile.matches) ouvrir(null); } });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const g = ouvert();
    if (entete.classList.contains('menu-ouvert')) basculer(false, true);
    else if (g) {
      const dedans = g.contains(document.activeElement);
      ouvrir(null);
      if (dedans) titre(g).focus();
    }
  });
  document.addEventListener('pointerdown', (e) => { if (!mobile.matches && ouvert() && !menu.contains(e.target)) ouvrir(null); });
  mobile.addEventListener('change', () => { basculer(false); ouvrir(null); });
  addEventListener('resize', placerTrait);
  addEventListener('pageshow', (e) => { if (e.persisted) { basculer(false); ouvrir(null); } });

})();

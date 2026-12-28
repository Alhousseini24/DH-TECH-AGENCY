/* ============================================================
   DH TECH AGENCY — Moteur d'animation des pages intérieures (.pg)
   Sans bibliothèque. Chaque page décrit sa propre scène avec DH.scene().
   ============================================================ */
window.DH = (function () {
  'use strict';
  const page = document.querySelector('.pg');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const petit = matchMedia('(max-width: 767px)').matches;
  const souris = matchMedia('(hover: hover) and (pointer: fine)').matches && !calme;
  // Position de la souris dans la fenêtre, de -1 à 1, et en pixels
  const vise = { x: 0, y: 0, px: -9999, py: -9999 };
  let enPause = false;

  /* ---------- Scènes dessinées (canvas) ----------
     Une seule boucle pour toutes ; elle s'arrête quand aucune scène n'est visible,
     quand l'onglet est caché ou quand le visiteur met les animations en pause. */
  const scenes = [];
  let boucle = 0;
  let dernier = 0;
  // Sans animation, chaque scène montre un instant déjà composé
  let horloge = calme ? 4 : 0;
  function scene(selecteur, creer) {
    const toile = typeof selecteur === 'string' ? document.querySelector(selecteur) : selecteur;
    if (!toile) return;
    const ctx = toile.getContext('2d');
    const s = { visible: false, dessiner: null };
    new ResizeObserver(() => {
      const l = toile.clientWidth;
      const h = toile.clientHeight;
      if (!l || !h) return;
      const dpr = Math.min(devicePixelRatio || 1, petit ? 1.25 : 1.5);
      toile.width = Math.round(l * dpr);
      toile.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.dessiner = creer(ctx, l, h);
      s.dessiner(horloge, 0);
    }).observe(toile);
    new IntersectionObserver((e) => { s.visible = e[e.length - 1].isIntersecting; relancer(); }).observe(toile);
    scenes.push(s);
    return () => { if (s.dessiner) s.dessiner(horloge, 0); }; // redessine une fois, même en pause
  }
  function relancer() {
    if (boucle || calme || enPause || document.hidden || !scenes.some((s) => s.visible)) return;
    dernier = performance.now();
    boucle = requestAnimationFrame(tourner);
  }
  function tourner(t) {
    boucle = 0;
    if (enPause || document.hidden || !scenes.some((s) => s.visible)) return;
    // Environ 40 images par seconde suffisent à des mouvements lents
    if (t - dernier >= 23) {
      const dt = Math.min(t - dernier, 60) / 1000;
      horloge += dt;
      dernier = t;
      scenes.forEach((s) => { if (s.visible && s.dessiner) s.dessiner(horloge, dt); });
    }
    boucle = requestAnimationFrame(tourner);
  }
  document.addEventListener('visibilitychange', relancer);

  if (souris) {
    let attente = 0;
    addEventListener('pointermove', (e) => {
      vise.px = e.clientX;
      vise.py = e.clientY;
      vise.x = e.clientX / innerWidth * 2 - 1;
      vise.y = e.clientY / innerHeight * 2 - 1;
      if (attente) return;
      attente = requestAnimationFrame(() => {
        attente = 0;
        page.style.setProperty('--mx', vise.x.toFixed(3));
        page.style.setProperty('--my', vise.y.toFixed(3));
      });
    }, { passive: true });
    // Relief sous la souris : --rx, --ry (inclinaison) et --x, --y (lumière)
    document.querySelectorAll('[data-relief]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * 9).toFixed(2) + 'deg');
        el.style.setProperty('--x', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--y', (y * 100).toFixed(1) + '%');
      }, { passive: true });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- Apparitions : attribut data-a="effet" ---------- */
  const guetteur = 'IntersectionObserver' in window && !calme ? new IntersectionObserver((entrees) => {
    let rang = 0;
    entrees.forEach((e) => {
      if (e.isIntersecting) {
        guetteur.unobserve(e.target);
        e.target.style.setProperty('--d', Math.min(rang++, 7) * 0.09 + 's');
        e.target.classList.add('vu');
      } else if (e.boundingClientRect.bottom < 0) terminer(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }) : null;
  function terminer(el) {
    guetteur.unobserve(el);
    el.classList.remove('a', 'vu');
  }
  function reveler(el, effet) {
    if (!guetteur) return;
    el.classList.add('a', 'a-' + effet);
    guetteur.observe(el);
  }
  if (guetteur) {
    page.querySelectorAll('[data-a]').forEach((el) => reveler(el, el.dataset.a));
    page.querySelectorAll('section:not(.intro) h2:not([data-a])').forEach((el) => reveler(el, 'titre'));
    document.addEventListener('animationend', (e) => {
      if (!e.pseudoElement && e.target.classList.contains('vu') && e.animationName === getComputedStyle(e.target).getPropertyValue('--effet').trim()) terminer(e.target);
    });
    // Au clavier, un élément atteint est toujours visible
    document.addEventListener('focusin', (e) => { for (let x = e.target; x && x !== page; x = x.parentElement) if (x.classList.contains('a')) terminer(x); });
  }

  /* ---------- Mouvements continus : seulement dans les parties visibles ---------- */
  if (!calme) {
    const veille = new IntersectionObserver((e) => e.forEach((x) => x.target.classList.toggle('actif', x.isIntersecting)), { rootMargin: '80px 0px' });
    page.querySelectorAll('section').forEach((s) => veille.observe(s));
    const pause = page.querySelector('.bouton-pause');
    if (pause) pause.addEventListener('click', () => {
      enPause = !enPause;
      pause.setAttribute('aria-pressed', String(enPause));
      page.classList.toggle('en-pause', enPause);
      relancer();
    });
  }

  /* ---------- Onglets accessibles : [role=tablist] avec aria-controls ---------- */
  document.querySelectorAll('.pg [role="tablist"]').forEach((liste) => {
    const onglets = [...liste.querySelectorAll('[role="tab"]')];
    function choisir(o, focus) {
      onglets.forEach((x) => {
        const oui = x === o;
        x.setAttribute('aria-selected', String(oui));
        x.tabIndex = oui ? 0 : -1;
        const vue = document.getElementById(x.getAttribute('aria-controls'));
        vue.hidden = !oui;
      });
      liste.style.setProperty('--rang', onglets.indexOf(o));
      if (focus) o.focus();
      const vue = document.getElementById(o.getAttribute('aria-controls'));
      if (!calme && focus !== null && vue.animate) vue.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
    }
    onglets.forEach((o, i) => {
      o.addEventListener('click', () => choisir(o));
      o.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: onglets.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        choisir(onglets[(n + onglets.length) % onglets.length], true);
      });
    });
    choisir(onglets[0], null);
  });

  /* ---------- Sommaire : la partie lue est signalée ---------- */
  const sommaire = document.querySelector('.pg .sommaire');
  if (sommaire && 'IntersectionObserver' in window) {
    const liens = new Map([...sommaire.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
    const suivre = new IntersectionObserver((e) => e.forEach((x) => {
      if (!x.isIntersecting) return;
      liens.forEach((a, id) => { if (id === x.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }), { rootMargin: '-25% 0px -60% 0px' });
    liens.forEach((a, id) => suivre.observe(document.getElementById(id)));
  }

  return { scene, calme, petit, souris, vise, reveler, get enPause() { return enPause; } };
})();

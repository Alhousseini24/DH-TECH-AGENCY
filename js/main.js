/* ============================================================
   DH TECH AGENCY — Main JavaScript
   navigation, reveal-on-scroll, faq, counters
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Sticky header shadow ---------- */
  const header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      a.style.maxHeight = isOpen ? a.scrollHeight + 'px' : '0px';
      q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1600;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Active nav link highlight ---------- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

/* ---------- Footer year ---------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu-mobile');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      this.classList.toggle('open');
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      this.setAttribute('aria-expanded', isOpen);
    });
    
    // Fermer le menu quand on clique sur un lien
    document.querySelectorAll('.nav-links-mobile a').forEach(link => {
      link.addEventListener('click', function() {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});

/* ---------- Hero slider synchronisé (image + texte + CTA) ---------- */
  const heroEl = document.querySelector('#hero');
  if (heroEl) {
    const titleEl = document.getElementById('hero-title');
    const descEl = document.getElementById('hero-desc');
    const actionsEl = document.getElementById('hero-actions');
    const dotsEl = heroEl.querySelector('.hero-dots');
    const prevBtn = heroEl.querySelector('.hero-arrow-prev');
    const nextBtn = heroEl.querySelector('.hero-arrow-next');

    // Données structurées des 6 slides (image + titre + description + CTA)
    const heroSlides = [
      {
        image: 'assets/hero/hero-ambitions',
        cadrage: 0.35,
        picto: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5',
        title: 'Nous transformons vos ambitions en <span class="highlight">solutions digitales performantes</span>.',
        description: 'Nous accompagnons les entreprises dans leur transformation digitale avec des stratégies, des outils et des solutions conçus pour accélérer leur croissance.',
primaryCTA: { label: 'Demander un devis', href: 'pages/devis.html', cls: 'btn btn-primary btn-lg' },
        secondaryCTA: { label: 'Parler à un expert', href: 'https://wa.me/22369023957', cls: 'btn btn-outline-light btn-lg' }
      },
      {
        image: 'assets/hero/hero-presence',
        cadrage: 0.45,
        picto: 'M3 5h18v14H3zM3 9.5h18M6 7.2h.01M8.5 7.2h.01M10 12.5l-2 2 2 2M14 12.5l2 2-2 2',
        title: 'Donnez à votre entreprise une <span class="highlight">présence digitale</span> à la hauteur de vos ambitions',
        description: 'Sites vitrines, plateformes web et solutions e-commerce : nous concevons des expériences digitales modernes, rapides, intuitives et pensées pour convertir vos visiteurs en clients.',
        primaryCTA: { label: 'Découvrir nos solutions', href: 'pages/services.html', cls: 'btn btn-primary btn-lg' },
        secondaryCTA: { label: 'Voir nos réalisations', href: 'pages/realisations.html', cls: 'btn btn-outline-light btn-lg' }
      },
      {
        image: 'assets/hero/hero-visibilite',
        cadrage: 0.55,
        picto: 'M4 10v4h3l8 4.5V5.5L7 10zM8 14.2l1.5 5.3H12L10.7 15.5M18 9.5a4 4 0 0 1 0 5M20.3 7a7.5 7.5 0 0 1 0 10',
        title: 'Faites de votre visibilité digitale un <span class="highlight">véritable moteur de croissance</span>',
        description: 'Nous développons des stratégies de marketing digital adaptées à votre marché pour renforcer votre visibilité, attirer les bons prospects et développer durablement votre activité.',
        primaryCTA: { label: 'Développer ma visibilité', href: 'pages/services/marketing-digital.html', cls: 'btn btn-primary btn-lg' },
secondaryCTA: { label: 'Parler à un expert', href: 'https://wa.me/22369023957', cls: 'btn btn-outline-light btn-lg' }
      },
      {
        image: 'assets/hero/hero-ia',
        cadrage: 0.55,
        picto: 'M7 7h10v10H7zM10.5 10.5h3v3h-3zM10 7V3M14 7V3M10 21v-4M14 21v-4M7 10H3M7 14H3M21 10h-4M21 14h-4',
        title: 'L<span class="highlight">&#39;intelligence artificielle</span> au service de votre performance',
        description: 'Exploitez la puissance de l\u2019IA et de l\u2019automatisation pour gagner du temps, optimiser vos processus et créer de nouvelles opportunités de croissance.',
        primaryCTA: { label: 'Découvrir l\u2019IA', href: 'pages/services/automatisation-ia.html', cls: 'btn btn-primary btn-lg' },
secondaryCTA: { label: 'Échanger avec un expert', href: 'https://wa.me/22369023957', cls: 'btn btn-outline-light btn-lg' }
      },
      {
        image: 'assets/hero/hero-strategie',
        cadrage: 0.72,
        picto: 'M12 3a9 9 0 1 0 9 9M12 7.5a4.5 4.5 0 1 0 4.5 4.5M12 12l8-8M16.5 4.5V7.5H19.5',
        title: 'Une <span class="highlight">stratégie digitale</span> pensée pour faire grandir votre entreprise',
        description: 'De l\u2019audit à la mise en œuvre, nous vous accompagnons avec une approche stratégique, concrète et orientée résultats pour transformer vos défis numériques en opportunités.',
        primaryCTA: { label: 'Faire un diagnostic', href: 'pages/devis.html', cls: 'btn btn-primary btn-lg' },
        secondaryCTA: { label: 'Découvrir notre accompagnement', href: 'pages/services.html', cls: 'btn btn-outline-light btn-lg' }
      },
      {
        image: 'assets/hero/hero-avenir',
        cadrage: 0.42,
        picto: 'M3 20h18M4 15.5l5-5 4 3.5 7-8M15 6h5v5',
        title: 'Construisons ensemble le digital qui <span class="highlight">fera avancer votre entreprise</span>',
        description: 'DH TECH AGENCY combine technologie, créativité, stratégie et intelligence artificielle pour créer des solutions digitales utiles, innovantes et adaptées aux réalités des entreprises.',
primaryCTA: { label: 'Démarrer un projet', href: 'pages/devis.html', cls: 'btn btn-primary btn-lg' },
        secondaryCTA: { label: 'Parler à un expert', href: 'https://wa.me/22369023957', cls: 'btn btn-outline-light btn-lg' }
      }
    ];

    const contentEl = heroEl.querySelector('.hero-content');
    const visualEl = heroEl.querySelector('.hero-visual');
    const cadres = Array.from(heroEl.querySelectorAll('.hero-cadre'));
    let pictoEl = heroEl.querySelector('.hero-picto path');
    const pauseBtn = heroEl.querySelector('.hero-pause');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const petitEcran = window.matchMedia('(max-width: 575px)');
    const total = heroSlides.length;
    const chargements = [];
    let current = 0;
    let demande = 0;
    let animations = [];
    let pauseVoulue = false;
    let survol = false;
    let focusClavier = false;

    /* Titre découpé en mots, chacun révélé derrière un masque */
    function decouperTitre(html) {
      const source = document.createElement('div');
      source.innerHTML = html;
      const titre = document.createDocumentFragment();
      let mot = null;
      let n = 0;
      source.childNodes.forEach((noeud) => {
        const accent = noeud.nodeType === 1;
        noeud.textContent.split(/(\s+)/).forEach((morceau) => {
          if (!morceau) return;
          if (!morceau.trim()) { titre.append(' '); mot = null; return; }
          if (!mot) {
            const masque = document.createElement('span');
            masque.className = 'hero-mot';
            mot = document.createElement('span');
            mot.style.setProperty('--n', n++);
            masque.append(mot);
            titre.append(masque);
          }
          const texte = document.createElement('span');
          if (accent) texte.className = 'highlight';
          texte.textContent = morceau;
          mot.append(texte);
        });
      });
      return titre;
    }

    function renderContent(index, titre, desc, actions) {
      const slide = heroSlides[index];
      titre.replaceChildren(decouperTitre(slide.title));
      desc.textContent = slide.description;
      actions.innerHTML = [slide.primaryCTA, slide.secondaryCTA]
        .map((c) => '<a href="' + c.href + '" class="' + c.cls + '">' + c.label + '</a>').join('');
    }

    /* Réserve la hauteur du texte le plus long : rien ne bouge d'une vue à l'autre */
    function reserverHauteur() {
      const copie = contentEl.cloneNode(true);
      copie.style.cssText = 'position:absolute;visibility:hidden;min-height:0;width:' + contentEl.offsetWidth + 'px';
      copie.setAttribute('aria-hidden', 'true');
      const [titre, desc, actions] = ['#hero-title', '#hero-desc', '#hero-actions'].map((s) => copie.querySelector(s));
      contentEl.parentNode.append(copie);
      let max = 0;
      for (let i = 0; i < total; i++) {
        renderContent(i, titre, desc, actions);
        max = Math.max(max, copie.offsetHeight);
      }
      copie.remove();
      contentEl.style.minHeight = max + 'px';
    }

    /* Prépare les trois panneaux d'une vue une fois sa photo décodée */
    function charger(index) {
      if (!chargements[index]) {
        const photo = new Image();
        photo.src = heroSlides[index].image + (petitEcran.matches ? '-m.webp' : '.webp');
        chargements[index] = photo.decode().catch(() => {}).then(() => cadres.map((cadre) => {
          const plan = document.createElement('div');
          plan.className = 'hero-plan';
          plan.style.setProperty('--img', 'url("' + photo.src + '")');
          plan.style.setProperty('--fx', heroSlides[index].cadrage);
          cadre.append(plan);
          return plan;
        }));
      }
      return chargements[index];
    }

    function changerPhoto(sortants, entrants, sens) {
      animations.forEach((a) => a.cancel());
      animations = [];
      cadres.forEach((cadre) => cadre.querySelectorAll('.hero-plan').forEach((p) => {
        p.classList.remove('active');
        p.style.zIndex = '';
      }));
      entrants.forEach((entrant, i) => {
        const sortant = sortants[i];
        entrant.classList.add('active');
        if (reduceMotion.matches || !entrant.animate) return;
        const dir = i === 1 ? -sens : sens;
        const options = { duration: 1050, delay: i * 90, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'both' };
        entrant.style.zIndex = 2;
        sortant.classList.add('active');
        const sortie = sortant.animate([{ transform: 'none' }, { transform: 'translateY(' + (-30 * dir) + '%)' }], options);
        const entree = entrant.animate([{ transform: 'translateY(' + (101 * dir) + '%)' }, { transform: 'none' }], options);
        sortie.onfinish = () => { sortant.classList.remove('active'); sortie.cancel(); };
        animations.push(sortie, entree);
      });
      visualEl.classList.remove('reflet');
      void visualEl.offsetWidth;
      visualEl.classList.add('reflet');
    }

    function relancer(el) {
      el.classList.remove('hero-entree');
      void el.offsetWidth;
      el.classList.add('hero-entree');
    }

    async function goTo(index, sens, manuel) {
      const next = (index + total) % total;
      if (next === current) return;
      const ticket = ++demande; // remplace un changement encore en chargement
      const [sortants, entrants] = await Promise.all([charger(current), charger(next)]);
      if (ticket !== demande) return; // une autre vue a été demandée entre-temps
      current = next;
      contentEl.setAttribute('aria-live', manuel ? 'polite' : 'off');
      changerPhoto(sortants, entrants, sens);
      updateDots();
      contentEl.classList.add('sortie');
      setTimeout(() => {
        if (next !== current) return;
        titleEl.classList.remove('premier');
        renderContent(next, titleEl, descEl, actionsEl);
        contentEl.classList.remove('sortie');
        relancer(descEl);
        relancer(actionsEl);
        const trace = pictoEl.cloneNode();
        trace.setAttribute('d', heroSlides[next].picto);
        pictoEl.replaceWith(trace);
        pictoEl = trace;
      }, reduceMotion.matches ? 0 : 210);
      charger((next + 1) % total);
    }

    const next = (manuel) => goTo(current + 1, 1, manuel);
    const prev = (manuel) => goTo(current - 1, -1, manuel);

    function updateDots() {
      Array.from(dotsEl.children).forEach((d, i) => {
        d.classList.toggle('active', i === current);
        if (i === current) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }

    function majPause() {
      heroEl.classList.toggle('en-pause', pauseVoulue || survol || focusClavier);
    }

    // Repères : la barre de progression de la vue active déclenche la suivante
    heroSlides.forEach((s, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Aller à la slide ' + (i + 1));
      dot.addEventListener('click', () => goTo(i, i > current ? 1 : -1, true));
      dotsEl.append(dot);
    });
    dotsEl.addEventListener('animationend', (e) => {
      if (e.animationName === 'heroProgression') next(false);
    });

    prevBtn.addEventListener('click', () => prev(true));
    nextBtn.addEventListener('click', () => next(true));
    if (reduceMotion.matches) pauseBtn.hidden = true; // pas de défilement automatique
    pauseBtn.addEventListener('click', () => {
      pauseVoulue = !pauseVoulue;
      pauseBtn.setAttribute('aria-pressed', String(pauseVoulue));
      majPause();
    });

    // Pause pendant la lecture (souris sur le texte) ou la navigation au clavier
    contentEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { survol = true; majPause(); } });
    contentEl.addEventListener('pointerleave', () => { survol = false; majPause(); });
    heroEl.addEventListener('focusin', (e) => { focusClavier = e.target.matches(':focus-visible'); majPause(); });
    heroEl.addEventListener('focusout', () => { focusClavier = false; majPause(); });

    heroEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next(true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(true); }
    });

    // Swipe tactile
    let touchX = 0;
    let touchY = 0;
    heroEl.addEventListener('touchstart', (e) => {
      touchX = e.changedTouches[0].clientX;
      touchY = e.changedTouches[0].clientY;
    }, { passive: true });
    heroEl.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        if (dx < 0) next(true); else prev(true);
      }
    }, { passive: true });

    // Légère profondeur au mouvement de la souris
    if (window.matchMedia('(hover: hover) and (min-width: 992px)').matches && !reduceMotion.matches) {
      let image = 0;
      heroEl.addEventListener('pointermove', (e) => {
        if (image) return;
        image = requestAnimationFrame(() => {
          image = 0;
          visualEl.style.setProperty('--mx', (e.clientX / window.innerWidth * 2 - 1).toFixed(3));
          visualEl.style.setProperty('--my', (e.clientY / window.innerHeight * 2 - 1).toFixed(3));
        });
      }, { passive: true });
    }

    // Tout s'arrête quand le Hero n'est plus visible
    new IntersectionObserver((entrees) => {
      heroEl.classList.toggle('hors-champ', !entrees[entrees.length - 1].isIntersecting);
    }, { threshold: 0.15 }).observe(heroEl);

    // Initialisation : la première vue est déjà dans la page
    chargements[0] = Promise.resolve(cadres.map((c) => c.querySelector('.hero-plan')));
    updateDots();
    reserverHauteur();
    if (document.fonts) document.fonts.ready.then(reserverHauteur);
    let largeur = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === largeur) return;
      largeur = window.innerWidth;
      reserverHauteur();
    });
    window.addEventListener('load', () => charger(1));
  }

  // Animation reveal pour les cartes spots
const spotCards = document.querySelectorAll('.spot-card.reveal');
const spotObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      spotObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

spotCards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  spotObserver.observe(card);
});
})();

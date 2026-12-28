/* ============================================================
   DH TECH AGENCY — Formulaires (Contact, Devis, Rendez-vous)
   Le site n'a pas de serveur : la demande est rédigée ici, puis
   ouverte dans WhatsApp ou dans la messagerie du visiteur, qui l'envoie.
   ============================================================ */
(function () {
  'use strict';

  const WHATSAPP = '22369023957';
  const EMAIL = 'contact@dhtechagency.com';
  // Passer à true quand cette adresse reçoit réellement les messages : le bouton e-mail s'affichera.
  const EMAIL_ACTIF = false;

  // Texte de la demande : une ligne par champ rempli, avec son libellé
  function rediger(form, objet) {
    const lignes = ['Bonjour DH TECH AGENCY,', '', '*' + objet + '*'];
    form.querySelectorAll('input, select, textarea').forEach(function (champ) {
      if (champ.type === 'checkbox' || champ.name === 'website' || !champ.value.trim()) return;
      const etiquette = form.querySelector('label[for="' + champ.id + '"]');
      const nom = etiquette ? etiquette.textContent.replace('*', '').trim() : champ.name;
      let valeur = champ.value.trim();
      if (champ.tagName === 'SELECT') valeur = champ.selectedOptions[0].textContent.trim();
      if (champ.type === 'date') valeur = valeur.split('-').reverse().join('/');
      lignes.push(nom + ' : ' + (champ.tagName === 'TEXTAREA' ? '\n' : '') + valeur);
    });
    return lignes.join('\n');
  }

  function brancher(id, objet, evenement) {
    const form = document.getElementById(id);
    if (!form) return;
    const bouton = form.querySelector('button[type="submit"]');

    // Champ piège, invisible : seuls les robots le remplissent
    const piege = document.createElement('input');
    piege.type = 'text';
    piege.name = 'website';
    piege.tabIndex = -1;
    piege.autocomplete = 'off';
    piege.setAttribute('aria-hidden', 'true');
    piege.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    form.appendChild(piege);

    // Un lien WhatsApp ne peut pas transporter un texte trop long
    form.querySelectorAll('textarea').forEach(function (t) { t.maxLength = 1500; });
    const maintenant = new Date();
    const aujourdhui = [maintenant.getFullYear(), String(maintenant.getMonth() + 1).padStart(2, '0'), String(maintenant.getDate()).padStart(2, '0')].join('-');
    form.querySelectorAll('input[type="date"]').forEach(function (d) { d.min = aujourdhui; });

    const suite = document.createElement('div');
    suite.setAttribute('role', 'status');
    form.appendChild(suite);

    function transmettre(moyen) {
      if (piege.value) return;
      suite.textContent = '';
      if (!form.checkValidity()) {
        const premier = form.querySelector(':invalid');
        if (premier) premier.setAttribute('aria-invalid', 'true');
        form.reportValidity();
        return;
      }

      const texte = rediger(form, objet);
      const parEmail = moyen === 'email';
      const url = parEmail
        ? 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(objet) + '&body=' + encodeURIComponent(texte.replace(/\*/g, '').replace(/\n/g, '\r\n'))
        : 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texte);

      if (parEmail) {
        window.location.href = url;
      } else {
        const fenetre = window.open(url, '_blank');
        if (fenetre) fenetre.opener = null;
      }
      if (window.gtag) window.gtag('event', evenement, { method: moyen });

      // La demande n'est pas encore partie : le visiteur doit appuyer sur « Envoyer »
      const cadre = document.createElement('div');
      cadre.className = 'alert alert-success mt-3 mb-0';
      const fort = document.createElement('strong');
      fort.textContent = 'Il reste une étape. ';
      const lien = document.createElement('a');
      lien.className = 'alert-link';
      lien.href = url;
      if (!parEmail) { lien.target = '_blank'; lien.rel = 'noopener'; }
      lien.textContent = parEmail ? 'Ouvrir ma messagerie' : 'Ouvrir WhatsApp';
      cadre.append(fort, 'Votre demande est rédigée dans ' + (parEmail ? 'votre messagerie' : 'WhatsApp') + ' : appuyez sur « Envoyer » pour nous la transmettre. Rien ne s\'est ouvert ? ', lien, '.');
      suite.appendChild(cadre);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      transmettre('whatsapp');
    });

    if (EMAIL_ACTIF && bouton) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-dark btn-lg mt-2';
      b.textContent = 'Envoyer par e-mail';
      b.addEventListener('click', function () { transmettre('email'); });
      bouton.after(' ', b);
    }
  }

  // L'erreur disparaît dès que le visiteur corrige le champ
  document.addEventListener('input', function (e) {
    if (e.target.checkValidity && e.target.hasAttribute('aria-invalid') && e.target.checkValidity()) e.target.removeAttribute('aria-invalid');
  });

  brancher('contactForm', 'Message depuis le site', 'form_submit');
  brancher('devis-form', 'Demande de devis', 'quote_request');
  brancher('rdv-form', 'Demande de rendez-vous', 'booking_request');
})();

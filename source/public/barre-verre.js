/* Barre d'onglets « verre » avec pastille-loupe (MMBT, décembre 2026), comme la barre de Hoor sur iPhone.
   Logique :
   1. On repère la barre d'onglets (sélecteur donné dans l'attribut data-barre du <script>).
   2. On y glisse UNE pastille posée sous l'onglet actif.
   3. Au toucher, la pastille devient une loupe de verre : elle grossit, déborde un peu de la barre,
      et on peut la faire glisser au doigt d'onglet en onglet. On lâche : elle se pose sur l'onglet le plus proche
      et la page change (instantanément, comme avant).
   4. L'onglet sous la loupe prend la couleur de l'onglet actif et grossit un peu, comme sous une vraie loupe.
   5. Si l'appli redessine sa barre, on remet tout en place (MutationObserver).
   6. « Réduire les animations » sur le téléphone : la pastille saute sans glisser ni grossir. */
(function () {
  var script = document.currentScript;
  var SEL_BARRE = script.getAttribute('data-barre');            // ex. "#onglets"
  var SEL_ACTIF = script.getAttribute('data-actif') || '[aria-current="page"]';
  var MQ = script.getAttribute('data-ecran');                    // ex. "(max-width: 899px)" : seulement sur téléphone
  var calme = matchMedia('(prefers-reduced-motion: reduce)');

  // data-actif peut donner plusieurs choix séparés par « || » : le premier trouvé gagne.
  function actifDe(barre) {
    var choix = SEL_ACTIF.split('||');
    for (var i = 0; i < choix.length; i++) {
      var a = barre.querySelector(choix[i].trim());
      if (a && a.offsetWidth) return a;
    }
    return null;
  }
  // Applis à plusieurs pages : on retient l'onglet quitté pour faire glisser la pastille depuis lui à l'arrivée.
  var CLE = 'bv-dernier:' + SEL_BARRE;
  function onglets(barre) {
    return Array.prototype.filter.call(barre.children, function (e) {
      return !e.classList.contains('bv-pastille') && !e.classList.contains('bv-teinte') && e.offsetWidth;
    });
  }

  function installe(barre) {
    if (barre.__bv) return;
    barre.classList.add('bv-barre');
    if (getComputedStyle(barre).position === 'static') barre.style.position = 'relative';

    var pastille = document.createElement('span');
    pastille.className = 'bv-pastille';
    pastille.setAttribute('aria-hidden', 'true');

    var premiere = true, glisse = null, ignoreClic = false, sous = null;
    var pos = { x: 0, y: 0, w: 0, h: 0 };

    function boiteDe(el) {
      var rb = barre.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { x: r.left - rb.left - barre.clientLeft + barre.scrollLeft, y: r.top - rb.top - barre.clientTop, w: r.width, h: r.height };
    }
    function pose(b) {
      pos = b;
      pastille.style.width = b.w + 'px';
      pastille.style.height = b.h + 'px';
      pastille.style.transform = 'translate3d(' + b.x + 'px,' + b.y + 'px,0)';
    }
    // Pendant le glisser : l'onglet sous la loupe prend la couleur de l'onglet actif.
    function marqueSous(o, couleur) {
      if (sous === o) return;
      if (sous) { sous.classList.remove('bv-sous'); sous.style.removeProperty('color'); }
      sous = o;
      if (o) { o.classList.add('bv-sous'); if (couleur) o.style.setProperty('color', couleur, 'important'); }
    }
    function place() {
      if (!pastille.isConnected) barre.insertBefore(pastille, barre.firstChild);
      var ok = !MQ || matchMedia(MQ).matches;
      barre.classList.toggle('bv-barre', ok);
      var a = ok ? actifDe(barre) : null;
      if (!a) { pastille.style.opacity = '0'; return; }
      pastille.style.opacity = '1';
      if (glisse) return;
      var cible = boiteDe(a);
      if (premiere) {
        premiere = false;
        pastille.classList.add('bv-sans');
        var avant = null;
        try { avant = onglets(barre)[+sessionStorage.getItem(CLE)]; } catch (e) {}
        pose(avant && avant !== a ? boiteDe(avant) : cible);
        pastille.offsetWidth;
        pastille.classList.remove('bv-sans');
        if (avant && avant !== a) voyage(cible); else requestAnimationFrame(function () { pose(cible); });
      } else if (Math.abs(cible.x - pos.x) > 1 || Math.abs(cible.w - pos.w) > 1) voyage(cible);
      else pose(cible);
      try { sessionStorage.setItem(CLE, onglets(barre).indexOf(a)); } catch (e) {}
    }
    // Trajet d'un onglet à l'autre : la loupe grossit, s'étire entre les deux onglets, puis se pose avec un petit rebond.
    // Barre verticale (menu latéral sur ordinateur) : pas de loupe ni de glisser, la pastille glisse simplement.
    function verticale() { return barre.clientHeight > barre.clientWidth * 1.5; }
    function voyage(cible) {
      clearTimeout(voyage.t); clearTimeout(voyage.t2);
      if (calme.matches || verticale()) { pose(cible); return; }
      barre.classList.add('bv-loupe');
      var g = Math.min(pos.x, cible.x), d = Math.max(pos.x + pos.w, cible.x + cible.w);
      pastille.classList.add('bv-etire');
      pose({ x: g, y: cible.y, w: d - g, h: cible.h });
      voyage.t2 = setTimeout(function () { pastille.classList.remove('bv-etire'); pose(cible); }, 150);
      voyage.t = setTimeout(function () { if (!glisse) barre.classList.remove('bv-loupe'); }, 380);
    }

    var attente = 0;
    function bientot() { cancelAnimationFrame(attente); attente = requestAnimationFrame(place); }
    new MutationObserver(function (liste) {
      // On ignore nos propres changements (pastille, copie colorée).
      for (var i = 0; i < liste.length; i++) {
        var t = liste[i].target;
        if (t === pastille || (liste[i].type === 'attributes' && (liste[i].attributeName === 'style' || (t === barre && liste[i].attributeName === 'class')))) continue;
        if (liste[i].type === 'childList' && Array.prototype.every.call(liste[i].addedNodes, function (n) { return n === pastille; }) && Array.prototype.every.call(liste[i].removedNodes, function (n) { return n === pastille; })) continue;
        return bientot();
      }
    }).observe(barre, { subtree: true, childList: true, attributes: true, characterData: true, attributeFilter: ['class', 'aria-current', 'aria-selected', 'aria-expanded', 'hidden', 'style'] });
    window.addEventListener('resize', bientot);
    // L'onglet actif peut dépendre d'une classe posée sur <html> (ex. Fundi, vue Favoris).
    new MutationObserver(bientot).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-sombre'] });

    // ---- Glisser au doigt ----
    function plusProche(x) {
      var best = null, dist = 1e9;
      onglets(barre).forEach(function (o) { var b = boiteDe(o), d = Math.abs(b.x + b.w / 2 - x); if (d < dist) { dist = d; best = o; } });
      return best;
    }
    barre.addEventListener('pointerdown', function (e) {
      if (!barre.classList.contains('bv-barre') || e.button > 0 || verticale()) return;
      var rb = barre.getBoundingClientRect();
      glisse = { x0: e.clientX, id: e.pointerId, bouge: false, dx: e.clientX - rb.left - (pos.x + pos.w / 2) };
      if (!calme.matches) barre.classList.add('bv-loupe');
    });
    barre.addEventListener('pointermove', function (e) {
      if (!glisse || e.pointerId !== glisse.id) return;
      if (!glisse.bouge && Math.abs(e.clientX - glisse.x0) < 8) return;
      if (!glisse.bouge) {
        glisse.bouge = true;
        try { barre.setPointerCapture(e.pointerId); } catch (err) {}
        // Pour tirer la loupe, on part de l'onglet touché.
        var rb0 = barre.getBoundingClientRect(), sous = plusProche(glisse.x0 - rb0.left);
        if (sous) { var b0 = boiteDe(sous); pos.w = b0.w; pos.h = b0.h; pos.y = b0.y; }
        glisse.dx = 0;
        pastille.classList.add('bv-doigt');
        var act = actifDe(barre); glisse.couleur = act ? getComputedStyle(act).color : '';
      }
      var rb = barre.getBoundingClientRect();
      var cx = Math.max(pos.w / 2, Math.min(barre.clientWidth - pos.w / 2, e.clientX - rb.left));
      pose({ x: cx - pos.w / 2, y: pos.y, w: pos.w, h: pos.h });
      var o = plusProche(cx); marqueSous(o === actifDe(barre) ? null : o, glisse.couleur);
      e.preventDefault();
    });
    function lache(e) {
      if (!glisse || (e && e.pointerId !== glisse.id)) return;
      var bouge = glisse.bouge;
      glisse = null;
      pastille.classList.remove('bv-doigt');
      marqueSous(null);
      if (bouge) {
        var o = plusProche(pos.x + pos.w / 2);
        ignoreClic = true; setTimeout(function () { ignoreClic = false; }, 400);
        if (o) { pose(boiteDe(o)); if (o !== actifDe(barre)) o.click(); }
      }
      clearTimeout(voyage.t);
      voyage.t = setTimeout(function () { barre.classList.remove('bv-loupe'); }, bouge ? 120 : 260);
    }
    // Un lien tiré à la souris déclencherait le « glisser-déposer » du navigateur : on l'empêche sur la barre.
    barre.addEventListener('dragstart', function (e) { e.preventDefault(); });
    barre.addEventListener('pointerup', lache);
    barre.addEventListener('pointercancel', lache);
    // Le clic « naturel » qui suit un glisser ne doit pas ouvrir un deuxième onglet.
    barre.addEventListener('click', function (e) { if (ignoreClic && e.isTrusted) { e.preventDefault(); e.stopPropagation(); ignoreClic = false; } }, true);

    barre.__bv = { place: place };
    place();
  }
  function cherche() { document.querySelectorAll(SEL_BARRE).forEach(installe); }
  // La barre peut être créée plus tard par l'appli : on la guette.
  new MutationObserver(cherche).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') cherche(); else document.addEventListener('DOMContentLoaded', cherche);
  window.addEventListener('load', cherche);
})();

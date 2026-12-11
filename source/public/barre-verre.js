/* Barre d'onglets « verre » avec pastille qui glisse (MMBT, décembre 2026).
   Logique :
   1. On repère la barre d'onglets du bas (sélecteur donné dans l'attribut data-barre du <script>).
   2. On y glisse UNE pastille (un petit rond allongé) placée derrière l'onglet actif.
   3. Quand l'onglet actif change, la pastille glisse jusqu'au nouvel onglet avec un léger rebond.
      La page, elle, change toujours instantanément : seule la pastille bouge.
   4. Si l'appli redessine sa barre, on remet la pastille (MutationObserver).
   5. Si la personne a demandé « moins d'animations » sur son téléphone, la pastille saute sans glisser. */
(function () {
  var script = document.currentScript;
  var SEL_BARRE = script.getAttribute('data-barre');            // ex. "#onglets"
  var SEL_ACTIF = script.getAttribute('data-actif') || '[aria-current="page"]';
  var MQ = script.getAttribute('data-ecran');                    // ex. "(max-width: 899px)" : seulement sur téléphone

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
  function rangDe(barre, a) { return Array.prototype.indexOf.call(barre.children, a); }
  function installe(barre) {
    if (barre.__bv) return;
    barre.classList.add('bv-barre');
    if (getComputedStyle(barre).position === 'static') barre.style.position = 'relative';
    var pastille = document.createElement('span');
    pastille.className = 'bv-pastille';
    pastille.setAttribute('aria-hidden', 'true');
    var premiere = true;
    function place() {
      if (!pastille.isConnected) barre.insertBefore(pastille, barre.firstChild);
      var ok = !MQ || matchMedia(MQ).matches;
      barre.classList.toggle('bv-barre', ok);
      var a = ok ? actifDe(barre) : null;
      if (!a) { pastille.style.opacity = '0'; return; }
      var rb = barre.getBoundingClientRect();
      function pose(el) {
        var r = el.getBoundingClientRect();
        pastille.style.width = r.width + 'px';
        pastille.style.height = r.height + 'px';
        pastille.style.transform = 'translate3d(' + (r.left - rb.left - barre.clientLeft + barre.scrollLeft) + 'px,' + (r.top - rb.top - barre.clientTop) + 'px,0)';
      }
      pastille.style.opacity = '1';
      if (premiere) {
        premiere = false;
        pastille.classList.add('bv-sans');
        var avant = null;
        try { var n = +sessionStorage.getItem(CLE); avant = barre.children[n]; } catch (e) {}
        pose(avant && avant !== a && avant.offsetWidth && avant !== pastille ? avant : a);
        pastille.offsetWidth;
        pastille.classList.remove('bv-sans');
        requestAnimationFrame(function () { pose(a); });
      } else pose(a);
      try { sessionStorage.setItem(CLE, rangDe(barre, a)); } catch (e) {}
    }
    var attente = 0;
    function bientot() { cancelAnimationFrame(attente); attente = requestAnimationFrame(place); }
    new MutationObserver(bientot).observe(barre, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-current', 'aria-selected', 'hidden'] });
    window.addEventListener('resize', bientot);
    // L'onglet actif peut dépendre d'une classe posée sur <html> (ex. Fundi, vue Favoris).
    new MutationObserver(bientot).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    // Effet « loupe » : la pastille se gonfle un peu pendant qu'on appuie.
    barre.addEventListener('pointerdown', function () { pastille.classList.add('bv-appui'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { barre.addEventListener(t, function () { pastille.classList.remove('bv-appui'); }); });
    barre.__bv = { place: place };
    place();
  }
  function cherche() {
    document.querySelectorAll(SEL_BARRE).forEach(installe);
  }
  // La barre peut être créée plus tard par l'appli : on la guette.
  new MutationObserver(function () { cherche(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') cherche(); else document.addEventListener('DOMContentLoaded', cherche);
  window.addEventListener('load', cherche);
})();

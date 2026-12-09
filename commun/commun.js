(() => {
  'use strict';
  const root = new URL('../', document.currentScript.src);
  function init() {
    document.querySelectorAll('a.elj-retour').forEach(a => {
      a.href = root.href;
      a.textContent = '← Retour au portail';
    });
    const credit = document.querySelector('.elj-credit');
    if (credit) credit.textContent = 'Énigmes, logique et jeux · 201-C33-ST';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

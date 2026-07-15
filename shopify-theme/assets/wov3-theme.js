// Wov3 Shopify theme — minimal JS
(function () {
  document.querySelectorAll('[data-promo-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var banner = btn.closest('.promo-banner');
      if (banner) banner.style.display = 'none';
    });
  });
})();

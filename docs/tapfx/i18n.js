(function () {
  var STORAGE_KEY = 'tapfx_site_lang';

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'ru' || q === 'en') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ru' || saved === 'en') {
        return saved;
      }
    } catch (_) {}

    var navLang = (navigator.language || '').toLowerCase();
    return navLang.indexOf('ru') === 0 ? 'ru' : 'en';
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'en' ? 'RU' : 'EN';
      btn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Переключить на русский' : 'Switch to English'
      );
    }
  }

  var initial = resolveInitialLang();
  applyLang(initial);

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(document.documentElement.getAttribute('data-lang') || initial);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-lang') === 'ru' ? 'ru' : 'en';
        var next = current === 'en' ? 'ru' : 'en';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
        applyLang(next);
      });
    }
  });
})();

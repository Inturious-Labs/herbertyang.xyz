// Make window.gtag callable before Docusaurus client modules run.
// The gtag plugin calls window.gtag on route updates; if Google's script has
// not loaded yet, this stub absorbs the calls instead of throwing.
(function () {
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      // no-op until the real gtag script replaces this stub
    };
  }
})();

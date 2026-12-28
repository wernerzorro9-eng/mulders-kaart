// Outomatiese opdatering: kyk by oopmaak, by terugkeer na die app en elke 10 minute
// of index.html op GitHub verander het, en laai dan self die nuwe weergawe.
(function () {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
  var huidig = null, besig = false;
  function kyk() {
    if (besig || document.hidden) return;
    besig = true;
    fetch('index.html', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .then(function (t) {
        if (!t || t.indexOf('id="chart"') < 0) return;
        if (huidig === null) huidig = t;
        else if (t !== huidig) location.reload();
      })
      .catch(function () {})
      .then(function () { besig = false; });
  }
  kyk();
  document.addEventListener('visibilitychange', kyk);
  setInterval(kyk, 10 * 60 * 1000);
})();

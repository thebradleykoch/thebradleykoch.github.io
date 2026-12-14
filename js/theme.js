/* Theme toggle shared by the Bootstrap pages. Dark is the default. */
(function () {
  var KEY = 'bk-theme';
  function apply(t) { document.documentElement.setAttribute('data-bs-theme', t); }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'light' ? 'light' : 'dark');
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    function label() {
      var dark = document.documentElement.getAttribute('data-bs-theme') !== 'light';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    label();
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
    var yr = document.querySelector('[data-year]');
    if (yr) yr.textContent = new Date().getFullYear();
  });
})();

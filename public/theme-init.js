// Prevent flash of wrong theme on load
(function () {
  var s = localStorage.getItem('theme-preference');
  var t = s || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  if (t === 'light') document.documentElement.classList.add('light');
})();

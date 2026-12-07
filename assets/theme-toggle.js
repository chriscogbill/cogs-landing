// The "turn on the lights" button. The theme class lives on <html> (set first
// by theme.js); the wordmark swaps by CSS. Storage may be blocked: the button
// still works for this visit, it just is not remembered.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-btn');
  function label() {
    btn.textContent = root.classList.contains('light-mode') ? 'turn off the lights' : 'turn on the lights';
  }
  btn.addEventListener('click', function () {
    var light = root.classList.toggle('light-mode');
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch (e) {}
    label();
  });
  label();
})();

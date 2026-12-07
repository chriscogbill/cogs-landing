// Runs in <head>, before the page is drawn: applies the saved theme to <html>.
// Dark is the default; "light" is only ever a saved choice. If the browser
// blocks storage the page simply stays dark.
(function () {
  try {
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.add('light-mode');
    }
  } catch (e) {}
})();

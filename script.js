// New Bay Builders Commercial — mobile nav + project sector filter
(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Project filter (projects.html)
  var buttons = document.querySelectorAll('.filter-btn');
  var slots = document.querySelectorAll('[data-sector]');
  if (buttons.length && slots.length) {
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        slots.forEach(function (slot) {
          var show = f === 'all' || slot.getAttribute('data-sector') === f;
          slot.classList.toggle('proj-hidden', !show);
        });
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
})();

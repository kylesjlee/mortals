(function () {
  var root = document.documentElement;
  var menu = document.querySelector('.menu');
  var menuButton = document.getElementById('menu-button');
  var modeButton = document.getElementById('mode-button');
  var masthead = document.querySelector('.top');
  var sun = masthead.querySelector('.sun');
  var systemDark = matchMedia('(prefers-color-scheme: dark)');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  // Dark and light. Follows the device until the reader chooses.
  function isDark() { return root.dataset.mode ? root.dataset.mode === 'dark' : systemDark.matches; }
  function showMode() {
    modeButton.textContent = isDark() ? 'Light' : 'Dark';
    document.querySelector('meta[name="theme-color"]').content = isDark() ? '#181818' : '#ffffff';
  }
  modeButton.addEventListener('click', function () {
    root.dataset.mode = isDark() ? 'light' : 'dark';
    save('mode', root.dataset.mode);
    showMode();
  });
  systemDark.addEventListener('change', showMode);
  showMode();

  // Menu. Closed on every visit, so the post comes first, and closed again once reading starts.
  // On a narrow screen the list sits below the post, so the button goes there.
  var opened = 0;
  function setMenu(open) {
    if (open) opened = Date.now();
    root.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', function () {
    if (getComputedStyle(menu).position === 'static') { menu.scrollIntoView(); return; }
    setMenu(!root.classList.contains('menu-open'));
  });

  // Tags. The search field above the list keeps only the posts that have the tag.
  var find = document.getElementById('find');
  function search() {
    var wanted = find.value.trim().replace(/^#/, '').toLowerCase(), found = 0;
    menu.querySelectorAll('section').forEach(function (section) {
      var left = 0;
      section.querySelectorAll('li').forEach(function (item) {
        item.hidden = !item.dataset.tags.toLowerCase().split('|').some(function (tag) { return tag.indexOf(wanted) >= 0; });
        if (!item.hidden) left++;
      });
      section.hidden = !!wanted && !left;
      found += left;
    });
    document.getElementById('none').hidden = !wanted || found > 0;
  }
  if (find) find.addEventListener('input', search);
  document.querySelectorAll('[data-tag]').forEach(function (button) {
    button.addEventListener('click', function () {
      find.value = button.dataset.tag;
      search();
      if (getComputedStyle(menu).position === 'static') menu.scrollIntoView(); else setMenu(true);
    });
  });

  // Reading. Scrolling down hides everything but the post, and the sun sets.
  var last = window.scrollY;
  function onScroll() {
    var y = Math.max(0, window.scrollY), step = y - last, end = masthead.offsetHeight;
    if (y < 8 || y + window.innerHeight >= root.scrollHeight - 24) root.classList.remove('reading');
    // Opening the list can shift the text a little. That is not the reader scrolling.
    else if (step > 1 && Date.now() - opened > 400) { root.classList.add('reading'); setMenu(false); }
    else if (step < -6) root.classList.remove('reading');
    last = y;
    root.classList.toggle('past-logo', y >= end);
    // The sun is gone by the time the logo has scrolled away
    if (sun) sun.setAttribute('cy', still.matches ? -110 : Math.round(-110 + Math.min(y / end, 1) * 350));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('keydown', function (e) {
    if (e.key === 'Tab') root.classList.remove('reading');
    if (e.key === 'Escape') setMenu(false);
  });
  onScroll();
})();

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

  // Visitors, and "Moved me" of all posts together. Each browser counts once as a visitor. The sheet behind
  // the comments keeps the number under the name /visitors/. It is asked for on the first visit, and after that
  // only when the menu opens, and on About, where a sentence shows both numbers.
  var visitors = document.getElementById('visitors'), numbers = document.getElementById('numbers'), asked = false, seen = null;
  try { seen = JSON.parse(localStorage.getItem('visitors')); } catch (e) {}
  function showVisitors(count, moved) {
    seen = { count: count, moved: moved };
    save('visitors', JSON.stringify(seen));
    visitors.querySelectorAll('b').forEach(function (place, i) { place.textContent = [count, moved][i].toLocaleString('en-US'); });
    visitors.classList.add('known');
    visitors.hidden = false;
    if (!numbers) return;
    var lang = root.lang === 'fr' ? 'fr-FR' : 'en-US';
    numbers.textContent = numbers.dataset.text.replace('{visitors}', count.toLocaleString(lang)).replace('{moved}', moved.toLocaleString(lang))
      .replace(/(^|\s)1 (visitor|time|reader|visiteur|lecteur)s\b/g, '$11 $2');
    numbers.classList.add('known');
    numbers.hidden = false;
  }
  // Without the numbers, no empty space stays behind
  function noVisitors() {
    if (seen) return;
    visitors.hidden = true;
    if (numbers) numbers.hidden = true;
  }
  function askVisitors() {
    if (asked) return;
    asked = true;
    fetch(visitors.dataset.url + '?post=' + encodeURIComponent('/visitors/') + (seen ? '' : '&view=1')).then(function (response) { return response.json(); }).then(function (data) {
      if (data.views > 0) showVisitors(data.views, data.allMoved || 0); else noVisitors();
    }).catch(function () { asked = false; noVisitors(); });
  }
  if (visitors) {
    if (seen) showVisitors(seen.count, seen.moved);
    if (!seen || numbers) askVisitors();
    document.addEventListener('moved', function (e) { if (seen) showVisitors(seen.count, e.detail); });
  }

  // Menu. Closed on every visit, so the post comes first. On a computer the list opens beside the post
  // and closes once reading starts. On a narrow screen it opens over the page and stays until it is closed.
  var opened = 0, wide = matchMedia('(min-width: 900px)');
  // A long list scrolls by itself, so its end must stay on the screen, below the logo too
  function fitMenu() { menu.style.setProperty('--above', Math.max(52, Math.round(menu.getBoundingClientRect().top)) + 'px'); }
  // The visitors leave while the reader searches or goes down, the list as well as the page
  var lists = menu.querySelector('.lists');
  function hush() {
    var quiet = menu.classList.contains('quiet'), down = lists.scrollTop > (quiet ? 0 : 8), low = wide.matches && window.scrollY > 8;
    // The list takes over their place. A list hardly longer than the screen would then jump back to its top.
    if (down && !quiet) down = lists.scrollHeight - lists.clientHeight > 64;
    var searching = find && (tag || find.value || document.activeElement === find);
    menu.classList.toggle('quiet', !!(down || searching || low));
    menu.classList.toggle('low', low);
  }
  lists.addEventListener('scroll', hush, { passive: true });
  function setMenu(open) {
    if (open) { opened = Date.now(); root.classList.remove('reading'); fitMenu(); hush(); if (visitors) askVisitors(); }
    root.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open && !wide.matches ? 'Close' : 'Menu';
    document.querySelectorAll('.top, main, .foot').forEach(function (part) { part.inert = open && !wide.matches; });
  }
  wide.addEventListener('change', function () { setMenu(false); });
  addEventListener('pagehide', function () { setMenu(false); });
  // Folding a long list from its middle leads back to its name
  menu.querySelectorAll('details').forEach(function (list) {
    list.addEventListener('toggle', function () {
      var top = list.parentNode.offsetTop;
      if (!list.open && lists.scrollTop > top) lists.scrollTop = top;
    });
  });
  menuButton.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });

  // Finding posts. The field looks through titles and texts. A tag under a post shows the posts that share it.
  var find = document.getElementById('find'), tagLine = document.getElementById('tag');
  var texts = null, tag = '', folds = null;
  function plain(text) { return text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"'); }
  function filter() {
    var words = plain(find.value).split(/\s+/).filter(Boolean), found = 0;
    var active = !!tag || words.length > 0, folders = menu.querySelectorAll('details');
    // Results are never folded away. Afterwards every category goes back to how it was.
    if (active && !folds) folds = Array.from(folders, function (list) { return list.open; });
    folders.forEach(function (list, i) { if (folds) list.open = active || folds[i]; });
    if (!active) folds = null;
    menu.querySelectorAll('section').forEach(function (section) {
      var left = 0;
      section.querySelectorAll('li').forEach(function (item) {
        var link = item.querySelector('a');
        var text = plain(texts && texts[link.getAttribute('href')] || link.firstChild.textContent);
        item.hidden = tag ? item.dataset.tags.split('|').indexOf(tag) < 0 : !words.every(function (word) { return text.indexOf(word) >= 0; });
        if (!item.hidden) left++;
      });
      section.hidden = active && !left;
      section.querySelector('.count').textContent = left;
      found += left;
    });
    tagLine.hidden = !tag;
    tagLine.querySelector('strong').textContent = tag;
    document.getElementById('none').hidden = found > 0;
    hush();
  }
  function showTag(name) { tag = name; find.value = ''; filter(); }
  if (find) {
    // The texts are fetched once, when the reader first goes to the field. Until then titles are searched.
    find.addEventListener('focus', function () {
      fetch(find.dataset.posts).then(function (response) { return response.json(); }).then(function (all) { texts = all; filter(); }).catch(function () {});
    }, { once: true });
    find.addEventListener('focus', hush);
    // Wait, so that a tap on a result still lands where it was aimed
    find.addEventListener('blur', function () { setTimeout(hush, 250); });
    find.addEventListener('input', function () { tag = ''; filter(); });
    tagLine.querySelector('button').addEventListener('click', function () { showTag(''); });
    document.querySelectorAll('[data-tag]').forEach(function (button) {
      button.addEventListener('click', function () {
        showTag(button.dataset.tag);
        setMenu(true);
      });
    });
  }

  // Reading. Scrolling down hides everything but the post, and the sun sets.
  var last = window.scrollY;
  function onScroll() {
    var y = Math.max(0, window.scrollY), step = y - last, end = masthead.offsetHeight;
    // Under the open list a phone may move the page, to make room for its keyboard. That is not reading either.
    if (!wide.matches && root.classList.contains('menu-open')) { last = y; return; }
    if (y < 8 || y + window.innerHeight >= root.scrollHeight - 24) root.classList.remove('reading');
    // Opening the list can shift the text a little. That is not the reader scrolling.
    else if (step > 1 && Date.now() - opened > 400) { root.classList.add('reading'); setMenu(false); }
    else if (step < -6) root.classList.remove('reading');
    last = y;
    if (root.classList.contains('menu-open')) fitMenu();
    hush();
    root.classList.toggle('past-logo', y >= end);
    // The sun is gone by the time the logo has scrolled away
    if (sun) sun.setAttribute('transform', 'translate(0 ' + (still.matches ? 0 : Math.round(Math.min(y / end, 1) * sun.dataset.down)) + ')');
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', fitMenu);
  addEventListener('keydown', function (e) {
    if (e.key === 'Tab') root.classList.remove('reading');
    if (e.key === 'Escape') setMenu(false);
  });
  onScroll();
})();

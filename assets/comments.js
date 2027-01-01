// Reads and sends comments, and counts views and "Moved me". All of it lives in Kyle's Google Sheet; see comments.gs.
(function () {
  var box = document.querySelector('.comments');
  var list = box.querySelector('ol'), form = box.querySelector('form');
  var state = document.getElementById('comments-state'), status = form.querySelector('[role="status"]');
  var button = form.querySelector('button');
  var url = box.dataset.url, post = box.dataset.post;

  function say(place, text) { place.textContent = text; place.hidden = !text; }
  function add(parent, tag, text) {
    var el = document.createElement(tag);
    el.textContent = text;
    return parent.appendChild(el);
  }
  function show(comment) {
    var item = document.createElement('li'), when = new Date(comment.time);
    add(item, 'strong', comment.name);
    add(item, 'time', when.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })).dateTime = when.toISOString();
    add(item, 'p', comment.text);
    list.appendChild(item);
  }
  function read(response) {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  }

  // "Moved me". Each browser can press it once per post.
  var movedButton = document.getElementById('moved'), key = 'moved ' + post, pressed = false;
  try { pressed = !!localStorage.getItem(key); } catch (e) {}
  function showMoved(count) {
    document.getElementById('moved-count').textContent = count ? count.toLocaleString('en-US') : '';
    movedButton.dataset.count = count;
    movedButton.setAttribute('aria-pressed', String(pressed));
    movedButton.classList.add('known');
  }
  movedButton.addEventListener('click', function () {
    if (pressed) return;
    var before = Number(movedButton.dataset.count);
    pressed = true;
    showMoved(before + 1);
    fetch(url + '?post=' + encodeURIComponent(post) + '&moved=1').then(read).then(function (data) {
      try { localStorage.setItem(key, '1'); } catch (e) {}
      showMoved(Math.max(data.moved, 1));
      // The menu shows the sum of all posts
      document.dispatchEvent(new CustomEvent('moved', { detail: data.allMoved }));
    }).catch(function () { pressed = false; showMoved(before); });
  });

  // A reader counts once per visit, so reloading the page adds nothing
  var visit = 'seen ' + post, first = true;
  try { first = !sessionStorage.getItem(visit); } catch (e) {}
  fetch(url + '?post=' + encodeURIComponent(post) + (first ? '&view=1' : '')).then(read).then(function (data) {
    data.comments.forEach(show);
    if (data.views) say(document.getElementById('views'), data.views.toLocaleString('en-US') + (data.views === 1 ? ' view' : ' views'));
    try { sessionStorage.setItem(visit, '1'); } catch (e) {}
    if (data.moved >= 0) showMoved(data.moved); else movedButton.hidden = true;
  }).catch(function () { movedButton.hidden = true; say(state, 'The comments could not be loaded.'); });

  var problems = { long: 'This comment is too long.', busy: 'Too many comments right now. Please try again in an hour.', empty: 'Please write a comment first.' };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var comment = { post: post, name: form.elements.name.value, text: form.elements.text.value.trim(), website: form.elements.website.value };
    if (!comment.text) { say(status, problems.empty); return; }
    button.disabled = true;
    say(status, 'Sending…');
    // Sent as plain text, because Google Apps Script does not answer the browser's check for JSON
    fetch(url, { method: 'POST', body: JSON.stringify(comment) }).then(read).then(function (data) {
      if (!data.ok) { say(status, problems[data.error] || 'The comment could not be sent. Please try again.'); return; }
      form.elements.text.value = '';
      if (data.shown) show({ time: Date.now(), name: comment.name.trim() || 'Anonymous', text: comment.text });
      say(status, data.shown ? 'Thank you.' : 'Thank you. Your comment will appear once Kyle has read it.');
    }).catch(function () {
      say(status, 'The comment could not be sent. Please try again.');
    }).then(function () { button.disabled = false; });
  });
})();

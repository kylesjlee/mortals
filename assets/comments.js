// Reads and sends comments. They live in Kyle's Google Sheet; see comments.gs.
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

  function load() {
    fetch(url + '?post=' + encodeURIComponent(post)).then(read).then(function (data) {
      data.comments.forEach(show);
    }).catch(function () { say(state, 'The comments could not be loaded.'); });
  }
  // Only once the reader gets near them
  var near = new IntersectionObserver(function (seen) {
    if (seen.some(function (s) { return s.isIntersecting; })) { near.disconnect(); load(); }
  }, { rootMargin: '800px' });
  near.observe(box);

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

/**
 * Comments and counts for the blog, kept in the Google Sheet this script belongs to.
 * A comment is on the blog while its box in the "Show" column is ticked.
 * Untick the box to hide it, or delete the row to remove it.
 * @OnlyCurrentDoc
 */

// true: comments appear at once. false: they wait until you tick "Show".
const SHOW_AT_ONCE = true;
// true: an email to you when a comment arrives.
const EMAIL_ME = true;

const LONGEST = { name: 60, text: 3000 };
const PER_HOUR = 30;
const EMAILS_PER_HOUR = 5;
const MOST_POSTS = 2000;
const COMMENTS = ['Show', 'Time', 'Post', 'Name', 'Comment'];
const VIEWS = ['Post', 'Views', 'Moved me'];

// The blog asks for the comments and the counts of one post
function doGet(e) {
  const post = String((e && e.parameter.post) || '');
  const count = isPost(post) ? counts(post, e.parameter.view === '1', e.parameter.moved === '1') : [0, 0, 0];
  return answer({
    views: count[0],
    moved: count[1],
    allMoved: count[2],
    comments: rowsOf(tab('Comments', COMMENTS))
      .filter(row => row[0] === true && plain(row[2]) === post)
      .map(row => ({ time: new Date(row[1]).getTime(), name: plain(row[3]), text: plain(row[4]) }))
  });
}

// How often a post was opened, and how many readers pressed "Moved me".
// The third number is "Moved me" of all posts together. The row /visitors/ holds how many people have come to the blog.
function counts(post, view, moved) {
  const add = view || moved;
  const lock = LockService.getScriptLock();
  // When many people arrive at once, a visit may go uncounted, but the page never waits long
  const mine = add && lock.tryLock(5000);
  try {
    const sheet = tab('Views', VIEWS), rows = rowsOf(sheet);
    const at = rows.findIndex(row => plain(row[0]) === post);
    const count = [1, 2].map(column => at < 0 ? 0 : Number(rows[at][column]) || 0);
    const all = rows.reduce((sum, row) => sum + (Number(row[2]) || 0), 0);
    if (!mine) return [...count, all];
    if (view) count[0]++;
    if (moved) count[1]++;
    if (at >= 0) sheet.getRange(at + 2, 2, 1, 2).setValues([count]);
    else if (rows.length < MOST_POSTS) sheet.appendRow([safe(post), count[0], count[1]]);
    SpreadsheetApp.flush();
    return [...count, all + (moved ? 1 : 0)];
  } finally {
    if (mine) lock.releaseLock();
  }
}

// A reader sends a comment
function doPost(e) {
  let sent;
  try { sent = JSON.parse(e.postData.contents); } catch (error) { return answer({ error: 'unreadable' }); }
  const field = key => String((sent && sent[key]) || '').trim();
  const post = field('post'), name = field('name') || 'Anonymous', text = field('text');

  // Only a robot fills in the hidden field
  if (field('website')) return answer({ ok: true, shown: false });
  if (!text || !isPost(post)) return answer({ error: 'empty' });
  if (name.length > LONGEST.name || text.length > LONGEST.text) return answer({ error: 'long' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let count;
  try {
    const cache = CacheService.getScriptCache(), hour = 'hour' + Math.floor(Date.now() / 3600000);
    count = Number(cache.get(hour) || 0) + 1;
    if (count > PER_HOUR) return answer({ error: 'busy' });
    cache.put(hour, String(count), 3600);

    const sheet = tab('Comments', COMMENTS);
    sheet.appendRow([SHOW_AT_ONCE, new Date(), safe(post), safe(name), safe(text)]);
    sheet.getRange(sheet.getLastRow(), 1).insertCheckboxes().setValue(SHOW_AT_ONCE);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  if (EMAIL_ME && count <= EMAILS_PER_HOUR) {
    // The comment is already saved, so a failed email must not look like a failed comment
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New comment on your blog',
        name + ' on ' + post + '\n\n' + text + '\n\n' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
    } catch (error) { console.error(error); }
  }
  return answer({ ok: true, shown: SHOW_AT_ONCE });
}

// The tab with this name, made on first use
function tab(name, columns) {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName(name);
  if (!sheet) {
    sheet = file.insertSheet(name, name === 'Comments' ? 0 : 1);
    sheet.appendRow(columns);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
function rowsOf(sheet) {
  const last = sheet.getLastRow();
  return last > 1 ? sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues() : [];
}
// A post's address on the blog, such as /my-first-post/
function isPost(text) { return text.length <= 200 && /^\/\S+\/$/.test(text); }

// An invisible first character keeps the sheet from running "=..." as a formula or reading "1/2" as a date
function safe(text) { return '\u200B' + text; }
function plain(value) { return String(value).replace(/^\u200B/, ''); }

function answer(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

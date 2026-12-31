/**
 * Comments for the blog, kept in the Google Sheet this script belongs to.
 * A comment is on the blog while its box in the "Show" column is ticked.
 * Untick the box to hide it, or delete the row to remove it.
 * @OnlyCurrentDoc
 */

// true: comments appear at once. false: they wait until you tick "Show".
const SHOW_AT_ONCE = true;
// true: an email to you when a comment arrives.
const EMAIL_ME = true;

const LONGEST = { post: 200, name: 60, text: 3000 };
const PER_HOUR = 30;
const EMAILS_PER_HOUR = 5;

// The blog asks for the comments of one post
function doGet(e) {
  const post = String((e && e.parameter.post) || '');
  const sheet = commentSheet();
  const rows = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).getValues() : [];
  return answer({
    comments: rows
      .filter(row => row[0] === true && plain(row[2]) === post)
      .map(row => ({ time: new Date(row[1]).getTime(), name: plain(row[3]), text: plain(row[4]) }))
  });
}

// A reader sends a comment
function doPost(e) {
  let sent;
  try { sent = JSON.parse(e.postData.contents); } catch (error) { return answer({ error: 'unreadable' }); }
  const field = key => String((sent && sent[key]) || '').trim();
  const post = field('post'), name = field('name') || 'Anonymous', text = field('text');

  // Only a robot fills in the hidden field
  if (field('website')) return answer({ ok: true, shown: false });
  if (!text || !/^\/\S+\/$/.test(post)) return answer({ error: 'empty' });
  if (post.length > LONGEST.post || name.length > LONGEST.name || text.length > LONGEST.text) return answer({ error: 'long' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let count;
  try {
    const cache = CacheService.getScriptCache(), hour = 'hour' + Math.floor(Date.now() / 3600000);
    count = Number(cache.get(hour) || 0) + 1;
    if (count > PER_HOUR) return answer({ error: 'busy' });
    cache.put(hour, String(count), 3600);

    const sheet = commentSheet();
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

function commentSheet() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName('Comments');
  if (!sheet) {
    sheet = file.insertSheet('Comments', 0);
    sheet.appendRow(['Show', 'Time', 'Post', 'Name', 'Comment']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// An invisible first character keeps the sheet from running "=..." as a formula or reading "1/2" as a date
function safe(text) { return '\u200B' + text; }
function plain(value) { return String(value).replace(/^\u200B/, ''); }

function answer(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

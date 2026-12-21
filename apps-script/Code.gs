/**
 * Human or AI? A blind gallery: vote collector for a Google Sheet.
 *
 * Setup (about 5 minutes, once):
 *  1. Open the Google Sheet that should hold the votes.
 *  2. Extensions > Apps Script. Delete what is there and paste this whole file.
 *  3. Change HOST_PIN below to a number only you know. Click Save.
 *  4. Deploy > New deployment > gear icon > Web app.
 *     Execute as: Me.   Who has access: Anyone.   Deploy, then Authorize access.
 *  5. Copy the Web app URL (it ends in /exec) and put it in config.js on the website.
 *
 * Students never sign in. The sheet stores a random ID per phone, never a name.
 */
const HOST_PIN = 'CHANGE-ME';

const ROUNDS = ['poem', 'paint', 'mel'];
const LABEL = { poem: 'Poem', paint: 'Painting', mel: 'Melody' };
const FIELDS = ['guess (A, B or U = not sure)', 'how sure (1-5)', 'like A before', 'like B before', 'seen before',
  'like A after reveal', 'like B after reveal'];
const HEAD = ['Updated', 'Class session', 'Phone (random ID)'].concat(
  ...ROUNDS.map(r => FIELDS.map(f => LABEL[r] + ': ' + f)));

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Votes');
  if (!sh) {
    sh = ss.insertSheet('Votes');
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function newSession_() {
  return 'class ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
}

function state_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('session');
  if (!s) {
    s = newSession_();
    p.setProperties({ session: s, revealed: '', code: '' });
  }
  return { s: s, revealed: p.getProperty('revealed') === '1', code: p.getProperty('code') || '' };
}

function cached_(key, seconds, fn) {
  const c = CacheService.getScriptCache();
  const hit = c.get(key);
  if (hit) return JSON.parse(hit);
  const v = fn();
  c.put(key, JSON.stringify(v), seconds);
  return v;
}

function results_() {
  const st = state_();
  const res = { s: st.s, revealed: st.revealed, code: st.code, n: 0, rounds: {} };
  ROUNDS.forEach(r => { res.rounds[r] = { A: 0, B: 0, U: 0, la: [0, 0], lb: [0, 0], aa: [0, 0], ab: [0, 0] }; });
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n <= 0) return res;
  const rows = sh.getRange(2, 1, n, HEAD.length).getValues();
  rows.forEach(row => {
    if (String(row[1]) !== st.s) return;
    res.n++;
    ROUNDS.forEach((r, i) => {
      const o = 3 + i * FIELDS.length, R = res.rounds[r], g = String(row[o]);
      if (g === 'A' || g === 'B' || g === 'U') R[g]++;
      [['la', 2], ['lb', 3], ['aa', 5], ['ab', 6]].forEach(kj => {
        const v = Number(row[o + kj[1]]);
        if (v >= 1 && v <= 5) { R[kj[0]][0] += v; R[kj[0]][1]++; }
      });
    });
  });
  return res;
}

function vote_(d) {
  const id = String(d.id || ''), s = String(d.s || '');
  if (!/^s[a-z0-9]{7,31}$/.test(id) || !/^class [0-9: -]{10,20}$/.test(s)) return { error: 'bad ballot' };
  const n15 = v => { v = Number(v); return v >= 1 && v <= 5 && Math.round(v) === v ? v : ''; };
  const row = [new Date(), s, id];
  ROUNDS.forEach(r => {
    const x = (d.b && d.b[r]) || {};
    const g = ['A', 'B', 'U'].indexOf(x.g) >= 0 ? x.g : '';
    row.push(g, n15(x.c), n15(x.la), n15(x.lb), x.r ? 'yes' : '', n15(x.aa), n15(x.ab));
  });
  const sh = sheet_(), last = sh.getLastRow();
  let at = -1;
  if (last > 1) {
    const keys = sh.getRange(2, 2, last - 1, 2).getValues();
    for (let i = keys.length - 1; i >= 0; i--) {
      if (String(keys[i][0]) === s && String(keys[i][1]) === id) { at = i + 2; break; }
    }
  }
  if (at > 0) sh.getRange(at, 1, 1, row.length).setValues([row]);
  else sh.appendRow(row);
  return { ok: true };
}

function doGet(e) {
  const a = (e && e.parameter && e.parameter.a) || 'state';
  try {
    if (a === 'state') return out_(cached_('state', 4, state_));
    if (a === 'results') return out_(cached_('results', 3, results_));
    return out_({ error: 'unknown request' });
  } catch (err) {
    return out_({ error: String(err) });
  }
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ error: 'bad request' }); }
  const lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (err) { return out_({ error: 'busy' }); }
  try {
    if (d.a === 'vote') return out_(vote_(d));
    if (d.a === 'reveal' || d.a === 'newclass') {
      if (HOST_PIN === 'CHANGE-ME' || String(d.pin || '') !== HOST_PIN) return out_({ error: 'pin' });
      const p = PropertiesService.getScriptProperties();
      if (d.a === 'reveal') {
        const code = String(d.code || '').toUpperCase();
        if (!/^[A-Z]{3,12}$/.test(code)) return out_({ error: 'bad code' });
        state_();
        p.setProperties({ revealed: '1', code: code });
      } else {
        p.setProperties({ session: newSession_(), revealed: '', code: '' });
      }
      CacheService.getScriptCache().removeAll(['state', 'results']);
      return out_(Object.assign({ ok: true }, state_()));
    }
    return out_({ error: 'unknown request' });
  } catch (err) {
    return out_({ error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

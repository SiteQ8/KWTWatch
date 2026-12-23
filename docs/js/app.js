// KWTWatch: ransomware claims with the Gulf first. No server and no account, what is saved stays in the browser.
'use strict';

const HOUR = 36e5;
const DAY = 24 * HOUR;
const EVERY = 30 * 60 * 1000;

const GULF = [
  { code: 'KW', name: 'Kuwait', word: /\bkuwaiti?\b/i },
  { code: 'SA', name: 'Saudi Arabia', word: /\b(saudi|riyadh|jeddah|dammam)\b/i },
  { code: 'AE', name: 'UAE', word: /\b(uae|emirati|united arab emirates|dubai|abu dhabi|sharjah)\b/i },
  { code: 'QA', name: 'Qatar', word: /\b(qatari?|doha)\b/i },
  { code: 'BH', name: 'Bahrain', word: /\b(bahraini?|manama)\b/i },
  { code: 'OM', name: 'Oman', word: /\b(omani?|muscat)\b/i },
];
const REGION = /\b(gcc|arabian gulf|gulf cooperation council|gulf (states|countries|region))\b/i;
const CODES = new Set(GULF.map(c => c.code));

// Version 2 of the free service, https://www.ransomware.live/apidocs. It renews its list every 30 minutes and takes one request a minute.
const LIVE = 'https://api.ransomware.live/v2/recentvictims';

const $ = s => document.querySelector(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private window */ } },
};

let mode = store.get('kwt_mode') === 'live' ? 'live' : 'sample';
let view = 'claims';
let claims = [];
let own = [];
let readAt = null;
let kept = null; // the last live list and when it came
let failed = false;
let turn = 0;
let timer;

function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat(2).filter(x => x != null && x !== false));
  return n;
}

const fmt = o => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o });
const F_TIME = fmt({ hour: '2-digit', minute: '2-digit' });
const F_DAY = fmt({ day: 'numeric', month: 'short' });
const F_LONG = fmt({ day: 'numeric', month: 'long' });
const F_FULL = fmt({ day: 'numeric', month: 'long', year: 'numeric' });
const F_LIST = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const stamp = ts => (ts ? `${F_DAY.format(ts)}, ${F_TIME.format(ts)}` : 'no date');
const many = (n, one, more) => `${n} ${n === 1 ? one : more}`;

let regions;
function country(code) {
  if (!code) return '';
  const g = GULF.find(c => c.code === code);
  if (g) return g.name;
  try { regions = regions || new Intl.DisplayNames(['en'], { type: 'region' }); return regions.of(code); } catch { return code; }
}

// Claims

const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wholeWord = w => new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(w)}($|[^\\p{L}\\p{N}])`, 'iu');

// A claim is about the Gulf when its country is one of the six, or when its text names one of them.
function mark(c) {
  const text = `${c.victim} ${c.text}`;
  if (!c.country) { const g = GULF.find(x => x.word.test(text)); if (g) c.country = g.code; }
  c.gulf = CODES.has(c.country) || GULF.some(x => x.word.test(text)) || REGION.test(text);
  c.own = own.some(re => re.test(text));
  return c;
}

function sample() {
  const now = Date.now();
  return SAMPLE.map(([h, group, victim, code, sector, text], i) => ({ id: `sample-${i}`, ts: now - h * HOUR, group, victim, country: code, sector, text }));
}

const clean = v => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');

// A date comes with a T or a space before the time, and is read as UTC.
function when(v) {
  const m = /^(\d{4}-\d\d-\d\d)(?:[ T](\d\d:\d\d)(:\d\d)?)?/.exec(clean(v));
  return m ? Date.parse(`${m[1]}T${m[2] || '00:00'}${m[3] || ':00'}Z`) : 0;
}

// Its documentation names victim, group, attackdate and country. The other three are used when a record has them.
function fromLive(x) {
  const group = clean(x.group) || 'unnamed group';
  const victim = clean(x.victim) || 'unnamed victim';
  const ts = when(x.discovered || x.attackdate);
  const code = clean(x.country).toUpperCase();
  const sector = clean(x.activity);
  return {
    id: `${group}|${victim}|${ts}`, ts, group, victim,
    country: /^[A-Z]{2}$/.test(code) ? code : '',
    sector: /^not found$/i.test(sector) ? '' : sector,
    text: clean(x.description).replace(/^\[[^\]]{1,24}\]\s*/, '').slice(0, 240),
  };
}

async function askLive() {
  if (kept && Date.now() - kept.at < EVERY / 2) return kept.list;
  try {
    const res = await fetch(LIVE);
    const list = res.ok ? await res.json() : null;
    if (!Array.isArray(list) || !list.length) return null;
    kept = { at: Date.now(), list: list.map(fromLive).sort((a, b) => b.ts - a.ts) };
    return kept.list;
  } catch { return null; }
}

async function read() {
  const mine = ++turn;
  if (mode === 'sample') {
    claims = sample(); readAt = Date.now(); failed = false;
  } else {
    $('#state').textContent = 'Reading ransomware.live.';
    failed = false;
    if (!claims.length) draw();
    const list = await askLive();
    if (mine !== turn) return;
    failed = !list;
    const same = list && list.length === claims.length && list.every((c, i) => c.id === claims[i].id);
    if (list) readAt = kept.at;
    if (same || (failed && claims.length)) { tell(); return; }
    if (list) claims = list;
  }
  claims.forEach(mark);
  tell();
  draw();
}

function tell() {
  const t = readAt && F_TIME.format(readAt);
  $('#state').textContent = mode === 'sample' ? 'A made-up sample. No such group or organisation exists.'
    : !failed ? `Read from ransomware.live at ${t} UTC, and again every half hour.`
    : claims.length ? `ransomware.live did not answer. This is the list of ${t} UTC.`
    : 'ransomware.live did not answer.';
}

function setMode(m) {
  mode = m; store.set('kwt_mode', m);
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
  claims = []; readAt = null; failed = false; cves = null;
  clearInterval(timer);
  if (m === 'live') timer = setInterval(read, EVERY);
  read();
}

// Saved claims

let db;
const saved = new Map();

function openDb() {
  return new Promise(resolve => {
    let rq;
    try { rq = indexedDB.open('kwtwatch', 2); } catch { resolve(null); return; }
    rq.onupgradeneeded = () => {
      // Version 1 kept local accounts that protected nothing, and bookmarks that only held a place in the list.
      for (const s of ['users', 'bm']) if (rq.result.objectStoreNames.contains(s)) rq.result.deleteObjectStore(s);
      rq.result.createObjectStore('saved', { keyPath: 'id' });
    };
    rq.onsuccess = () => { rq.result.onversionchange = () => rq.result.close(); resolve(rq.result); };
    rq.onerror = () => resolve(null);
  });
}

async function loadSaved() {
  db = await openDb();
  if (!db) return;
  db.transaction('saved').objectStore('saved').getAll().onsuccess = e => {
    e.target.result.forEach(c => saved.set(c.id, c));
    draw();
  };
}

function keep(c, button) {
  const on = !saved.has(c.id);
  if (on) saved.set(c.id, c); else saved.delete(c.id);
  if (db) {
    const s = db.transaction('saved', 'readwrite').objectStore('saved');
    if (on) s.put(c); else s.delete(c.id);
  }
  if (view === 'saved' && !$('#q').value.trim()) { draw(); return; }
  button.setAttribute('aria-pressed', String(on));
  button.textContent = on ? 'Saved' : 'Save';
}

function forget() {
  saved.clear();
  if (db) db.transaction('saved', 'readwrite').objectStore('saved').clear();
  draw();
}

// Pieces

function head(title, n, ...right) {
  return el('div', { class: 'view-head' }, el('h2', null, title, n == null ? null : el('span', { class: 'n' }, String(n))), right.length ? el('div', { class: 'btns' }, right) : null);
}

function row(c) {
  const on = saved.has(c.id);
  return el('tr', c.own ? { class: 'own-name' } : null,
    el('td', { class: 'date' }, stamp(c.ts)),
    el('td', { class: 'group' }, c.group),
    el('td', { class: 'claim' }, el('span', { class: 'who' }, c.victim), c.text ? el('span', { class: 'says' }, c.text) : null),
    el('td', { class: c.country ? 'country' : 'country none', 'data-h': 'Country' }, country(c.country) || 'not given'),
    el('td', { class: c.sector ? 'sector' : 'sector none', 'data-h': 'Sector' }, c.sector || 'not given'),
    el('td', { class: 'keep' }, el('button', { type: 'button', class: 'save', 'aria-pressed': String(on), 'aria-label': `Save the claim on ${c.victim}`, onclick: e => keep(c, e.currentTarget) }, on ? 'Saved' : 'Save')),
  );
}

function list(items) {
  return el('table', { class: 'claims' },
    el('thead', null, el('tr', null,
      el('th', { class: 'c-date', scope: 'col' }, 'Date, UTC'), el('th', { class: 'c-group', scope: 'col' }, 'Group'), el('th', { scope: 'col' }, 'Organisation and claim'),
      el('th', { class: 'c-country', scope: 'col' }, 'Country'), el('th', { class: 'c-sector', scope: 'col' }, 'Sector'), el('th', { class: 'c-save', scope: 'col' }, 'Keep'))),
    el('tbody', null, items.map(row)));
}

const part = (id, ...kids) => el('section', { class: 'part', id }, kids);
const link = (text, href) => el('a', { href, rel: 'noopener' }, text);
const empty = (...kids) => el('div', { class: 'empty' }, kids);

function nothing() {
  if (mode === 'live' && failed) return empty('No list to show yet.', el('button', { type: 'button', class: 'btn', onclick: read }, 'Try again'));
  return empty('Reading the list.');
}

// Views

const VIEWS = {
  claims() {
    if (!claims.length) return [nothing()];
    const near = claims.filter(c => c.gulf || c.own), far = claims.filter(c => !c.gulf && !c.own);
    const dated = claims.filter(c => c.ts), oldest = dated.length ? dated[dated.length - 1].ts : 0;
    const day = near.filter(c => c.ts > Date.now() - DAY).length;
    return [
      part('gulf', head(own.length ? 'The Gulf, and names of your own' : 'The Gulf', near.length), el('p', { class: 'note' }, `${many(day, 'of these is', 'of these are')} from the last 24 hours. The whole list has ${many(claims.length, 'claim', 'claims')}${oldest ? ` and goes back to ${F_LONG.format(oldest)}` : ''}.`),
        near.length ? list(near) : empty('Nothing about the Gulf in the list at the moment.')),
      part('elsewhere', head('Elsewhere', far.length), far.length ? list(far) : empty('Nothing.')),
    ];
  },

  briefing() {
    if (!claims.length) return [nothing()];
    const recent = claims.filter(c => c.ts > Date.now() - DAY), gulf = recent.filter(c => c.gulf).length, mine = recent.filter(c => c.own && !c.gulf).length;
    const sectors = new Map();
    recent.forEach(c => { const s = c.sector || 'Sector not given'; sectors.set(s, [...(sectors.get(s) || []), c]); });
    const title = `Briefing of ${F_FULL.format(Date.now())}`;
    const sum = `${many(recent.length, 'claim', 'claims')} in the last 24 hours, ${gulf} about the Gulf${mine ? ` and ${mine} more with a name of your own` : ''}. ${mode === 'sample' ? 'Made-up sample.' : 'Source: ransomware.live.'}`;
    const line = c => `${c.group} claims ${c.victim}${c.country ? `, ${country(c.country)}` : ''}`;
    const md = [`# KWTWatch: ${title}`, '', sum, ...[...sectors].flatMap(([s, cs]) => ['', `## ${s}`, '', ...cs.map(c => `- ${stamp(c.ts)} UTC: ${line(c)}`)]), ''].join('\n');
    const copy = async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(md); b.textContent = 'Copied'; } catch { b.textContent = 'The browser refused'; }
      setTimeout(() => { b.textContent = 'Copy as Markdown'; }, 2000);
    };
    return [part(null,
      head(title, null, el('button', { type: 'button', class: 'btn main', onclick: copy }, 'Copy as Markdown'), el('button', { type: 'button', class: 'btn', onclick: () => print() }, 'Print')),
      el('p', { class: 'note' }, sum),
      el('div', { class: 'brief' }, [...sectors].map(([s, cs]) => [el('h3', null, s), el('ul', null, cs.map(c => el('li', null, el('span', { class: 'date' }, stamp(c.ts)), ' ', line(c))))])))];
  },

  sectors() {
    if (!claims.length) return [nothing()];
    const rows = new Map();
    claims.forEach(c => {
      const r = rows.get(c.sector || 'Not given') || { all: 0 };
      const k = CODES.has(c.country) ? c.country : 'rest';
      r[k] = (r[k] || 0) + 1; r.all++;
      rows.set(c.sector || 'Not given', r);
    });
    const gulf = r => GULF.reduce((n, g) => n + (r[g.code] || 0), 0);
    const sorted = [...rows].sort((a, b) => gulf(b[1]) - gulf(a[1]) || b[1].all - a[1].all || a[0].localeCompare(b[0]));
    const cell = n => el('td', null, n ? String(n) : '');
    return [part(null, head('Claims by sector and country'), el('p', { class: 'note' }, 'An empty cell means that the list has no such claim.'),
      el('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': 'Claims by sector and country' }, el('table', { class: 'grid matrix' },
        el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Sector'), GULF.map(g => el('th', { scope: 'col', 'aria-label': g.name }, el('span', { class: 'long' }, g.name), el('span', { class: 'short' }, g.code))), el('th', { class: 'rest', scope: 'col' }, 'Elsewhere'), el('th', { scope: 'col' }, 'All'))),
        el('tbody', null, sorted.map(([s, r]) => el('tr', null, el('th', { scope: 'row' }, s), GULF.map(g => cell(r[g.code])), cell(r.rest), cell(r.all)))))),
      el('p', { class: 'note codes', 'aria-hidden': 'true' }, `${GULF.map(g => `${g.code} ${g.name}`).join(', ')}.`))];
  },

  days() {
    if (!claims.length) return [nothing()];
    const today = Math.floor(Date.now() / DAY);
    const days = Array.from({ length: 30 }, (_, i) => ({ ts: (today - 29 + i) * DAY, gulf: 0, other: 0 }));
    claims.forEach(c => { const d = c.ts && days[29 - (today - Math.floor(c.ts / DAY))]; if (d) d[c.gulf ? 'gulf' : 'other']++; });
    const top = Math.max(2, ...days.map(d => d.gulf + d.other)), high = top + (top % 2);
    const say = d => `${F_LONG.format(d.ts)}: ${many(d.gulf + d.other, 'claim', 'claims')}, ${d.gulf} about the Gulf.`;
    const readout = el('p', { class: 'read' }, say(days[29]));
    const bar = (n, k) => (n ? el('i', { class: k, style: `height:calc(${(n / high) * 100}% - 1px)` }) : null);
    const cols = days.map(d => el('div', { class: 'col', onpointerenter: () => { readout.textContent = say(d); } }, bar(d.other, 'o'), bar(d.gulf, 'g')));
    const dated = claims.filter(c => c.ts), first = dated[dated.length - 1].ts;
    return [part(null, head('The last 30 days'),
      el('p', { class: 'note' }, mode === 'live' ? `ransomware.live gives its latest claims only. This list begins on ${F_LONG.format(first)}, so the days before it are empty here.` : 'How many claims came on each day.'),
      el('div', { class: 'chart' },
        el('div', { class: 'key' }, el('span', { style: '--c:var(--gulf)' }, 'The Gulf'), el('span', { style: '--c:var(--other)' }, 'Elsewhere')),
        el('div', { class: 'plot' },
          el('div', { class: 'scale', 'aria-hidden': 'true' }, el('span', null, String(high)), el('span', null, String(high / 2)), el('span', null, '0')),
          el('div', { class: 'cols', role: 'img', 'aria-label': 'Claims on each of the last 30 days. The table below has the numbers.' }, cols),
          el('div', { class: 'ends', 'aria-hidden': 'true' }, el('span', null, F_DAY.format(days[0].ts)), el('span', null, F_DAY.format(days[15].ts)), el('span', null, F_DAY.format(days[29].ts)))),
        readout),
      el('details', null, el('summary', null, 'The numbers in a table'), el('table', { class: 'grid' },
        el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Day'), el('th', { scope: 'col' }, 'The Gulf'), el('th', { scope: 'col' }, 'Elsewhere'))),
        el('tbody', null, days.slice().reverse().map(d => el('tr', null, el('th', { scope: 'row' }, F_LONG.format(d.ts)), el('td', null, String(d.gulf)), el('td', null, String(d.other))))))))];
  },

  indicators() {
    if (!claims.length) return [nothing()];
    const f = indicators(claims);
    const box = (title, set) => {
      const all = [...set].sort();
      const copy = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(all.join('\n')); b.textContent = 'Copied'; } catch { b.textContent = 'The browser refused'; } setTimeout(() => { b.textContent = 'Copy'; }, 2000); };
      return el('section', null, el('div', { class: 'view-head' }, el('h3', null, title, el('span', { class: 'n' }, String(all.length))), all.length ? el('button', { type: 'button', class: 'btn', onclick: copy }, 'Copy') : null),
        all.length ? el('ul', null, all.map(x => el('li', null, x))) : empty('None in the texts.'));
    };
    return [part(null, head('Found in the texts'),
      el('p', { class: 'note' }, 'Addresses and numbers picked out of the claims. A domain in a claim is often the victim\'s own, so check it before you block anything.'),
      el('div', { class: 'finds' }, box('IP addresses', f.ip), box('Domains', f.domain), box('SHA-256 hashes', f.hash), box('CVE numbers', f.cve)))];
  },

  groups() {
    return [
      part(null, head('Named in reports on the Gulf', GROUPS.filter(g => g.gulf).length),
        el('p', { class: 'note' }, 'What public reports say of each group in this region. Names, statements and techniques are those of the pages linked in the row, and so is every attribution or count.'), directory(GROUPS.filter(g => g.gulf), 'In the Gulf')),
      part(null, head('Other names in the lists', GROUPS.filter(g => !g.gulf).length),
        el('p', { class: 'note' }, 'This directory holds no source that ties them to a victim in the Gulf. That does not mean they stay away from it.'), directory(GROUPS.filter(g => !g.gulf))),
    ];
  },

  techniques() {
    return [part(null, head('Techniques of these groups', TECHNIQUES.length),
      el('p', { class: 'note' }, 'A few techniques of each group in the directory, with their numbers in MITRE ATT&CK version 20. A technique that serves several tactics stands under the first of them. A place to start a hunt, not a full profile.'),
      el('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': 'Techniques' }, el('table', { class: 'techs' },
        el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Tactic'), el('th', { scope: 'col' }, 'Technique'), el('th', { scope: 'col' }, 'Groups'))),
        el('tbody', null, TECHNIQUES.map(([tactic, id, name], i) => {
          const by = GROUPS.filter(g => g.uses.includes(id)).map(g => g.name), first = !i || TECHNIQUES[i - 1][0] !== tactic;
          return el('tr', null, first && el('td', { rowspan: String(TECHNIQUES.filter(t => t[0] === tactic).length) }, tactic), el('th', { scope: 'row' }, name, el('span', { class: 'sub' }, link(id, `https://attack.mitre.org/techniques/${id}/`))), el('td', null, by.join(', ')));
        })))))];
  },

  vulnerabilities() {
    const title = 'New vulnerabilities';
    const about = el('p', { class: 'note' }, 'The page asks the National Vulnerability Database for 50 entries published in the last seven days and shows the ones scored 7 or higher. This product uses the NVD API but is not endorsed or certified by the NVD.');
    const ask = () => { askCves(); draw(); };
    if (!cves && mode === 'live') askCves();
    if (!cves) return [part(null, head(title), about, empty('Nothing has been asked yet.', el('button', { type: 'button', class: 'btn', onclick: ask }, 'Read the list')))];
    if (cves === 'reading') return [part(null, head(title), about, empty('Reading the list.'))];
    if (cves === 'failed') return [part(null, head(title), about, empty('The database did not answer.', el('button', { type: 'button', class: 'btn', onclick: ask }, 'Try again')))];
    return [part(null, head(title, cves.length), about, cves.length ? el('ul', { class: 'cves' }, cves.map(c => el('li', null,
      el('h3', null, link(c.id, `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(c.id)}`), el('span', null, `score ${c.score}`)),
      el('p', null, `${c.ts ? `Published on ${F_LONG.format(c.ts)}.` : ''}${c.makers.length ? ` Names ${F_LIST.format(c.makers)}.` : ''}`),
      el('p', null, c.text)))) : empty('None of the 50 has a score of 7 or higher.'))];
  },

  saved() {
    const all = [...saved.values()].sort((a, b) => b.ts - a.ts);
    return [part(null, all.length ? head('Saved claims', all.length, el('button', { type: 'button', class: 'btn', onclick: forget }, 'Remove all')) : head('Saved claims', 0),
      all.length ? list(all) : empty('Press Save beside a claim and it stays here, also after it has left the list.'))];
  },
};

function directory(groups, title = 'What is published') {
  return el('table', { class: 'groups' },
    el('thead', null, el('tr', null, el('th', { class: 'c-name', scope: 'col' }, 'Group'), el('th', { class: 'c-kind', scope: 'col' }, 'Kind'), el('th', { scope: 'col' }, title), el('th', { class: 'c-uses', scope: 'col' }, 'Techniques'))),
    el('tbody', null, groups.map(g => el('tr', null,
      el('th', { scope: 'row' }, g.name, g.aliases.length ? el('span', { class: 'sub' }, g.aliases.join(', ')) : null),
      el('td', null, g.kind, g.from ? el('span', { class: 'sub' }, /^an? /.test(g.from) ? g.from : `attributed to ${g.from}`) : null),
      el('td', null, g.known, g.sources.map(([by, date, name, url]) => el('span', { class: 'sub' }, `${by}, ${date}: `, link(name, url)))),
      el('td', null, el('span', { class: 'ids' }, g.uses.map(u => el('span', { title: TECHNIQUES.find(t => t[1] === u)[2] }, u))),
        el('span', { class: 'sub' }, Array.isArray(g.listed) ? link(...g.listed) : link(`MITRE ATT&CK, ${g.listed}`, `https://attack.mitre.org/groups/${g.listed}/`)))))));
}

function found(q) {
  const has = s => s.toLowerCase().includes(q);
  const cs = claims.filter(c => has(`${c.victim} ${c.text} ${c.group} ${c.sector} ${country(c.country)}`));
  const gs = GROUPS.filter(g => has(`${g.name} ${g.aliases.join(' ')} ${g.kind} ${g.from || ''} ${g.known} ${g.sources.map(s => s.slice(0, 3).join(' ')).join(' ')} ${g.uses.join(' ')}`));
  return [
    part(null, head('Claims', cs.length), cs.length ? list(cs) : empty('No claim has these words.')),
    part(null, head('Groups', gs.length), gs.length ? directory(gs) : empty('No group has these words.')),
  ];
}

function indicators(cs) {
  const f = { ip: new Set(), domain: new Set(), hash: new Set(), cve: new Set() };
  cs.forEach(c => {
    const t = c.text, victim = c.victim.toLowerCase();
    (t.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []).filter(x => x.split('.').every(o => +o < 256)).forEach(x => f.ip.add(x));
    (t.match(/\b(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}\b/gi) || []).map(x => x.toLowerCase()).filter(x => x !== victim).forEach(x => f.domain.add(x));
    (t.match(/\b[a-f0-9]{64}\b/gi) || []).forEach(x => f.hash.add(x.toLowerCase()));
    (t.match(/\bCVE-\d{4}-\d{4,7}\b/gi) || []).forEach(x => f.cve.add(x.toUpperCase()));
  });
  return f;
}

// New vulnerabilities

let cves = null; // null, 'reading', 'failed' or the list
const MAKERS = ['Fortinet', 'Cisco', 'Microsoft', 'Oracle', 'SAP', 'Schneider', 'Siemens', 'VMware', 'Citrix', 'Ivanti', 'Palo Alto', 'F5'].map(name => [name, wholeWord(name)]);

async function askCves() {
  if (cves === 'reading') return;
  cves = 'reading';
  const day = ts => new Date(ts).toISOString().slice(0, 10);
  try {
    const res = await fetch(`https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=${day(Date.now() - 7 * DAY)}T00:00:00.000&pubEndDate=${day(Date.now())}T23:59:59.999&resultsPerPage=50`);
    if (!res.ok) throw new Error(res.status);
    cves = ((await res.json()).vulnerabilities || []).map(({ cve }) => {
      const m = cve.metrics || {};
      const score = (m.cvssMetricV31 || m.cvssMetricV30 || m.cvssMetricV40 || m.cvssMetricV2 || [])[0]?.cvssData?.baseScore || 0;
      const text = clean((cve.descriptions || []).find(d => d.lang === 'en')?.value);
      return { id: cve.id, ts: when(cve.published), score, text: text.length > 280 ? `${text.slice(0, 280).replace(/\s\S*$/, '')} …` : text, makers: MAKERS.filter(([, re]) => re.test(text)).map(([n]) => n) };
    }).filter(c => c.score >= 7).sort((a, b) => b.score - a.score || b.ts - a.ts);
  } catch { cves = 'failed'; }
  if (view === 'vulnerabilities') draw();
}

// The page

function draw() {
  const q = $('#q').value.trim().toLowerCase();
  $('#own').hidden = Boolean(q) || view !== 'claims';
  document.querySelectorAll('[data-view]').forEach(b => { if (!q && b.dataset.view === view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  $('#view').replaceChildren(...(q ? found(q) : VIEWS[view]()));
}

function go(v) {
  view = v; $('#q').value = '';
  history.replaceState(null, '', v === 'claims' ? location.pathname + location.search : `#${v}`);
  draw();
}

function readOwn() {
  own = $('#words').value.split(/[,\n،]/).map(s => s.trim()).filter(s => s.length > 1).map(wholeWord);
  claims.forEach(mark);
}

const isLight = () => document.documentElement.dataset.theme === 'light';
const nameTheme = () => { $('#theme').textContent = isLight() ? 'Dark' : 'Light'; };

$('#theme').addEventListener('click', () => {
  if (isLight()) delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = 'light';
  store.set('kwt_theme', isLight() ? 'light' : 'dark');
  nameTheme();
});
$('#full').hidden = !document.fullscreenEnabled;
$('#full').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); });
document.addEventListener('fullscreenchange', () => { $('#full').textContent = document.fullscreenElement ? 'Leave full screen' : 'Full screen'; });
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => go(b.dataset.view)));
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('#q').addEventListener('input', draw);
$('#words').value = store.get('kwt_words') || '';
$('#words').addEventListener('input', () => { store.set('kwt_words', $('#words').value); readOwn(); draw(); });
addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VIEWS[v]) go(v); });

const KEYS = { f: 'claims', a: 'groups', b: 'briefing', s: 'sectors', t: 'days', i: 'indicators', k: 'saved' };
let g = false;
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.target.matches('input, textarea, select')) { if (e.key === 'Escape' && e.target.id === 'q') go(view); return; }
  if (e.key === '/') { e.preventDefault(); $('#q').focus(); g = false; return; }
  if (g && KEYS[e.key]) go(KEYS[e.key]);
  g = e.key === 'g';
});

nameTheme();
readOwn();
if (VIEWS[location.hash.slice(1)]) view = location.hash.slice(1);
setMode(mode);
loadSaved();

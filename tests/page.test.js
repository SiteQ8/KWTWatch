// The page is run here as it is, in a few lines of a pretended document, and asked what it writes.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

class Piece {
  constructor(tag) { this.tag = tag; this.kids = []; this.has = {}; this.value = ''; this.dataset = {}; }
  append(...kids) { this.kids.push(...kids); }
  replaceChildren(...kids) { this.kids = kids; }
  setAttribute(k, v) { this.has[k] = v; }
  removeAttribute(k) { delete this.has[k]; }
  addEventListener() {}
  set textContent(text) { this.kids = [text]; }
  get textContent() { return this.kids.map(k => (typeof k === 'string' ? k : k.textContent)).join(' '); }
  all(tag) { return this.kids.flatMap(k => (typeof k === 'string' ? [] : [...(k.tag === tag ? [k] : []), ...k.all(tag)])); }
}

function open(words = '') {
  const parts = {};
  const document = {
    documentElement: new Piece('html'), fullscreenEnabled: false, addEventListener() {},
    createElement: tag => new Piece(tag),
    querySelector: s => (parts[s] = parts[s] || new Piece(s)),
    querySelectorAll: () => [],
  };
  const page = vm.createContext({
    document, Intl, console, addEventListener() {}, setInterval() {}, clearInterval() {},
    history: { replaceState() {} }, location: { hash: '', pathname: '/', search: '' },
    localStorage: { getItem: k => (k === 'kwt_words' ? words : null), setItem() {} },
  });
  for (const f of ['actors', 'sample', 'app']) vm.runInContext(readFileSync(join(__dirname, '..', 'docs', 'js', `${f}.js`), 'utf8'), page);
  const run = code => vm.runInContext(code, page);
  return { run, view: name => { run(`go('${name}')`); return parts['#view']; } };
}

test('a name of your own stands with the Gulf in the list and is not counted as the Gulf', () => {
  const plain = open(), mine = open('steelworks');
  assert.match(plain.view('briefing').textContent, /7 claims in the last 24 hours, 4 about the Gulf\. /);
  assert.match(mine.view('briefing').textContent, /7 claims in the last 24 hours, 4 about the Gulf and 1 more with a name of your own\. /);
  const gulf = p => p.view('days').all('tbody')[0].kids.reduce((n, r) => n + Number(r.kids[1].textContent), 0);
  assert.equal(gulf(mine), gulf(plain));
  const first = p => p.view('claims').kids[0];
  assert.match(first(plain).textContent, /^The Gulf 19 /);
  assert.doesNotMatch(first(plain).textContent, /steelworks\.example/);
  assert.match(first(mine).textContent, /^The Gulf, and names of your own 20 /);
  assert.match(first(mine).textContent, /steelworks\.example/);
});

test('names are matched as whole words', () => {
  const { run } = open('steel');
  const gulf = (victim, text = '', country = '') => run(`mark(${JSON.stringify({ victim, text, country })})`).gulf;
  assert.equal(gulf('bakery.example', 'Two offices in Romania.'), false);
  assert.equal(gulf('bakery.example', 'Two offices in Oman.'), true);
  assert.equal(gulf('bakery.example', '', 'KW'), true);
  assert.equal(gulf('bakery.example', 'Clients all over the GCC.', 'FR'), true);
  assert.equal(run("claims.some(c => c.own)"), false, 'steel is not steelworks');
});

test('a claim of the live list is read with or without its details', () => {
  const read = x => JSON.parse(open().run(`JSON.stringify(fromLive(${JSON.stringify(x)}))`));
  const full = read({ group: 'group z', victim: 'mill.example', discovered: '2026-01-02 03:04:05.6', country: 'fr', activity: 'Not Found', description: '[AI generated]  A mill\nby a river.' });
  assert.deepEqual([full.country, full.sector, full.text, full.ts], ['FR', '', 'A mill by a river.', Date.UTC(2026, 0, 2, 3, 4, 5)]);
  const bare = read({});
  assert.deepEqual([bare.group, bare.victim, bare.country, bare.ts], ['unnamed group', 'unnamed victim', '', 0]);
});

test('the sample names nobody', () => {
  const { run } = open();
  const rows = JSON.parse(run('JSON.stringify(SAMPLE)'));
  for (const [, group, victim, , , text] of rows) {
    assert.match(group, /^Group [A-Z]$/);
    assert.match(victim, /^[a-z-]+\.example$/);
    for (const ip of text.match(/\b\d+\.\d+\.\d+\.\d+\b/g) || []) assert.match(ip, /^(192\.0\.2|198\.51\.100|203\.0\.113)\./);
  }
  for (const d of JSON.parse(run('JSON.stringify([...indicators(claims).domain])'))) assert.match(d, /\.example$/);
});

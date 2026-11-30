const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {destination} = require('./redirect.js');

test('home, file paths, query values and game fragments survive the address change', () => {
  for (const input of [
    {pathname: '/', search: '', hash: '#go/arcade/wr2'},
    {pathname: '/index.html', search: '?early&player=Sophia', hash: '#math'},
    {pathname: '/world/index.html', search: '?x=1&y=%26', hash: '#island'},
    {pathname: '/about.html', search: '', hash: ''}
  ]) assert.equal(destination(input), 'https://sophandcoco.com' + input.pathname + input.search + input.hash);
});
test('host-looking paths cannot turn this into an open redirect', () => {
  for (const pathname of ['//evil.example/a', '/https://evil.example/', 'javascript:alert(1)']) {
    assert.equal(new URL(destination({pathname, search: '?next=https://evil.example', hash: ''})).origin, 'https://sophandcoco.com');
  }
});
test('fallbacks are readable and the redirect never accesses browser storage', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.equal(html, fs.readFileSync('404.html', 'utf8'));
  assert.match(html, /id="continue"/);
  assert.match(html, /noindex,nofollow,noarchive/);
  assert.match(html, /http-equiv="refresh"/);
  assert.doesNotMatch(fs.readFileSync('redirect.js', 'utf8'), /localStorage|indexedDB|\.clear\(|\.removeItem\(|\.cookie/);
});

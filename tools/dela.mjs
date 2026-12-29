// Breaks up very long lines in a source file, one statement a line, and changes nothing else: node tools/dela.mjs src/game.js. The game is built before and after, and the file is only written if both builds are the same to the letter.
import fs from 'node:fs'; import { transformSync } from 'esbuild';
const MAX = 160;
// the pieces of the text: strings, templates, regular expressions and comments whole, everything else sign by sign
function tokens(s) {
  const end = k => { if (k > s.length) throw Error('a text that goes on in the next line'); return true; };
  const T = []; let i = 0, last = '';
  const template = k => { for (k++; end(k) && s[k] !== '`'; k++) { if (s[k] === '\\') k++; else if (s[k] === '$' && s[k + 1] === '{') { let d = 1; for (k += 2; end(k) && d; k++) { if (s[k] === '`') k = template(k) - 1; else if (s[k] === "'" || s[k] === '"') { const q = s[k]; for (k++; end(k) && s[k] !== q; k++) if (s[k] === '\\') k++; } else if (s[k] === '{') d++; else if (s[k] === '}') d--; } k--; } } return k + 1; };
  while (i < s.length) {
    const c = s[i], a = i; let k = 'sign';
    if (/\s/.test(c)) { while (i < s.length && /\s/.test(s[i])) i++; k = 'space'; }
    else if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; k = 'line'; }
    else if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i + 2) + 2; if (i < 2) throw Error('an open comment'); k = 'note'; }
    else if (c === '`') { i = template(i); k = 'text'; }
    else if (c === "'" || c === '"') { for (i++; end(i) && s[i] !== c; i++) if (s[i] === '\\') i++; i++; k = 'text'; }
    else if (c === '/' && (/^[([{,;:=!&|?+\-*%<>~^]$/.test(last) || /^(return|typeof|case|in|of)$/.test(last) || !last)) { let set = false; for (i++; end(i) && (s[i] !== '/' || set); i++) { if (s[i] === '\\') i++; else if (s[i] === '[') set = true; else if (s[i] === ']') set = false; } for (i++; /[a-z]/.test(s[i]); i++); k = 'text'; }
    else if (/[\w$]/.test(c)) { while (i < s.length && /[\w$]/.test(s[i])) i++; k = 'word'; }
    else i++;
    const t = s.slice(a, i); T.push({ t, k }); if (k !== 'space' && k !== 'line' && k !== 'note') last = k === 'text' ? 'text' : t;
  }
  return T;
}
const JOIN = /^(else|catch|finally|while|instanceof|in|of)$/;
// one long line, or several that belong together, as lines of one statement each
function split(T, ind) {
  const out = [], len = t => t.reduce((n, q) => n + q.t.length, 0), trim = t => { let a = 0, b = t.length; while (a < b && t[a].k === 'space') a++; while (b > a && t[b - 1].k === 'space') b--; return t.slice(a, b); };
  const parts = []; let cur = [], d = 0; const next = i => { for (i++; i < T.length; i++) if (T[i].k !== 'space') return T[i]; return null; }, stack = [];
  const push = () => { cur = trim(cur); if (cur.length) parts.push(cur); cur = []; };
  T.forEach((q, i) => {
    cur.push(q); if (q.k === 'line') return push(); if (q.k !== 'sign') return;
    if ('([{'.includes(q.t)) { const p = T.slice(0, i).findLast(v => !['space', 'note', 'line'].includes(v.k)); stack.push(q.t === '{' && p && (p.t === ')' || /^(else|try|do|finally)$/.test(p.t)) ? 'block' : q.t); }
    else if (')]}'.includes(q.t)) { const was = stack.pop(), n = next(i); if (!stack.length && was === 'block' && n && (n.k === 'word' && !JOIN.test(n.t))) push(); }
    else if (q.t === ';' && !stack.length) { const n = next(i); if (n?.k === 'note' || n?.k === 'line') return; push(); }
  }); push();
  for (const p of parts) {
    const pad = '  '.repeat(ind), text = p.map(q => q.t).join(''); if (pad.length + text.length <= MAX || text.includes('\n')) { out.push(pad + text); continue; }
    // the last block with statements in it that is long enough to be worth opening
    let best = null; const st = []; p.forEach((q, i) => { if (q.k !== 'sign') return; if ('([{'.includes(q.t)) st.push({ c: q.t, i, semi: false }); else if (q.t === ';' && st.at(-1)?.c === '{') st.at(-1).semi = true; else if (')]}'.includes(q.t)) { const o = st.pop(); if (o?.c === '{' && o.semi && !st.some(v => v.c === '{' && v.semi) && (!best || i - o.i > best[1] - best[0])) best = [o.i, i]; } });
    // an outer block is only known to have statements when it ends, so look again for the widest one
    { const s2 = [], W = []; p.forEach((q, i) => { if (q.k !== 'sign') return; if ('([{'.includes(q.t)) s2.push({ c: q.t, i }); else if (q.t === ';' && s2.at(-1)?.c === '{') s2.at(-1).semi = 1; else if (')]}'.includes(q.t)) { const o = s2.pop(); if (o?.semi) W.push([o.i, i]); } }); best = W.sort((a, b) => len(p.slice(b[0], b[1])) - len(p.slice(a[0], a[1])))[0] || null; }
    if (best && len(p.slice(...best)) > 60) { const [a, b] = best, head = p.slice(0, a + 1), body = trim(p.slice(a + 1, b)), tail = p.slice(b); out.push(pad + head.map(q => q.t).join('')); out.push(...split(body, ind + 1)); const rest = split(tail, ind); out.push(...rest); continue; }
    // a long row of const a = .., b = ..
    if (/^(const|let)$/.test(p[0].t)) { let e = 0, c = []; const L = []; for (const q of p) { c.push(q); if (q.k !== 'sign') continue; if ('([{'.includes(q.t)) e++; else if (')]}'.includes(q.t)) e--; else if (q.t === ',' && !e) { L.push(trim(c)); c = []; } } L.push(trim(c)); if (L.length > 1) { let row = pad + L[0].map(q => q.t).join(''); for (const l of L.slice(1)) { const t = l.map(q => q.t).join(''); if (row.length + t.length < MAX) row += ' ' + t; else { out.push(row); row = pad + '  ' + t; } } out.push(row); continue; } }
    out.push(pad + text);
  }
  return out;
}
const f = process.argv[2], src = fs.readFileSync(f, 'utf8'), L = src.split('\n'), out = [], keep = new Set(); { let n = 0; for (const q of tokens(src)) { const m = q.t.split('\n').length - 1; if (m && (q.k === 'text' || q.k === 'note')) for (let i = n; i <= n + m; i++) keep.add(i); n += m; } } // a text of several lines, such as a shader, is left alone
for (const [n, l] of L.entries()) {
  if (l.length <= MAX || keep.has(n) || /^\s*(\/\/|import )/.test(l)) { out.push(l); continue; }
  let T; try { T = tokens(l); } catch { out.push(l); continue; } const deep = T.reduce((d, q) => q.k !== 'sign' ? d : '([{'.includes(q.t) ? d + 1 : ')]}'.includes(q.t) ? d - 1 : d, 0); let low = 0, d = 0; for (const q of T) if (q.k === 'sign') { if ('([{'.includes(q.t)) d++; else if (')]}'.includes(q.t)) low = Math.min(low, --d); }
  if (deep || low < 0) { out.push(l); continue; } out.push(...split(T, Math.floor(l.match(/^ */)[0].length / 2)));
}
const now = out.join('\n'), min = s => transformSync(s, { minify: true, legalComments: 'none' }).code, notes = s => tokens(s).filter(q => q.k === 'line' || q.k === 'note').map(q => q.t).join('\n');
if (min(src) !== min(now)) { const a = min(src), b = min(now); let i = 0; while (a[i] === b[i]) i++; console.error('NOT the same, nothing written:\n' + a.slice(i - 80, i + 80) + '\n' + b.slice(i - 80, i + 80)); process.exit(1); } if (notes(src) !== notes(now)) { console.error('a comment went missing, nothing written'); process.exit(1); }
const long = s => s.split('\n').filter(l => l.length > 400).length; fs.writeFileSync(f, now); console.log(f, 'lines', L.length, '->', out.length, 'over 400:', long(src), '->', long(now), 'longest', Math.max(...out.map(l => l.length)));

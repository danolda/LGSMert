// Kullanım: node tools/counts.js [--write] — her konunun sayfadaki soru sayısını (çıkmış + MEB + yeni nesil) hesaplar.
// --write: data/index.js'teki konu satırlarına n: değerini yazar (ana sayfa ve ders sayfası, konu hiç açılmamış cihazda da doğru toplamı gösterir).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('data/index.js');
const L = ctx.LGS;
for (const d of ['data/past', 'data/meb', 'data/topics']) for (const f of fs.readdirSync(path.join(root, d)).sort()) {
  if (!f.endsWith('.js')) continue;
  if (d === 'data/meb' && !/^(din|fen|ing|ink|mat|tr|mebi-|mebid-|ornek24-|ornek25-)/.test(f)) continue;
  if (d === 'data/meb' && /^(mebid|ornek24|ornek25)\.js$/.test(f)) continue;
  run(d + '/' + f);
}
const drop = new Set(L.pastDrop || []);
let src = fs.readFileSync(path.join(root, 'data/index.js'), 'utf8'), tot = 0;
L.subjects.forEach(s => s.topics.forEach(t => {
  const past = Object.keys(L.past).filter(k => L.past[k].t === t.id && !drop.has(k)).length;
  const meb = Object.keys(L.meb).filter(k => L.meb[k].t === t.id).length;
  const n = past + meb + ((L.topics[t.id] || {}).qs || []).length;
  tot += n;
  console.log(t.id.padEnd(20), n);
  const re = new RegExp("(\\{ id: '" + t.id + "', title: '[^']*')(, n: \\d+)?");
  src = src.replace(re, '$1, n: ' + n);
}));
console.log('toplam', tot);
if (process.argv.includes('--write')) fs.writeFileSync(path.join(root, 'data/index.js'), src);

/* LGS Kışlası · Günlük plan: Günün Denemesi (zayıf alt konulardan 25 soru), yarının ders ders soru hedefi (EXP ödüllü)
   ve kitap görevleri (serbest not, yalnız animasyon). Hepsi lgs2027:plan kaydında durur ve bulut yedeğiyle (cloud.js: plan) eşitlenir.
   plan = { v:1,
     g:  { gün: { s: { ders: hedef }, u: zaman } }                 yarın için belirlenen hedefler (gün = hedefin günü)
     n:  { id: { d: gün, t: metin, at, u, ok: zaman|0, x: 0|1 } } kitap görevleri (x: silindi)
     c:  { cihaz: { gün: { ders: sayı } } }                        ders ders çözülen soru sayısı (her cihaz kendi payını sayar)
     gd: { gün: { it: [...], min, sk, at, done, r: { 'konu|i': [doğru, yanlış] } } }   günün denemesi
   } */
(function () {
  var A = window.LGSApp; if (!A) return;
  var PK = A.KEY + 'plan', DEV = A.KEY + 'devId';
  var ORDER = ['tr', 'ink', 'din', 'ing', 'mat', 'fen'];
  var MPQ = { tr: 1.5, ink: 1.5, din: 1.5, ing: 1.5, mat: 2, fen: 2 };
  var GOAL_MAX = 200, XP_PER = 2, KEEP = 21;
  function esc(t) { return A.esc(t); }
  function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayOff(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return ymd(d); }
  function today() { return ymd(); }
  function subj(id) { for (var i = 0; i < LGS.subjects.length; i++) if (LGS.subjects[i].id === id) return LGS.subjects[i]; return null; }
  function dev() {                                  // cloud.js ile aynı cihaz kimliği
    var d = A.jget(DEV, '');
    if (!d) { d = Math.random().toString(16).slice(2, 10) + Date.now().toString(36); A.jset(DEV, d); }
    return d;
  }
  function get() {
    var p = A.jget(PK, null);
    if (!p || typeof p !== 'object') p = {};
    p.v = 1; p.g = p.g || {}; p.n = p.n || {}; p.c = p.c || {}; p.gd = p.gd || {};
    return p;
  }
  function prune(p) {
    var lim = dayOff(-KEEP), k, j;
    for (k in p.g) if (k < lim) delete p.g[k];
    for (k in p.gd) if (k < lim) delete p.gd[k];
    for (k in p.n) if (p.n[k].d < lim) delete p.n[k];
    for (k in p.c) { for (j in p.c[k]) if (j < lim) delete p.c[k][j]; var any = false; for (j in p.c[k]) { any = true; break; } if (!any) delete p.c[k]; }
    return p;
  }
  function put(p, quiet) { A.jset(PK, prune(p)); if (!quiet && window.LGSCloud) window.LGSCloud.push(); }

  /* ---------- ders ders soru sayısı ---------- */
  function count(tid) {
    var m = A.subjOf(tid); if (!m) return;
    var p = get(), d = today(), me = dev(), c = p.c[me] || (p.c[me] = {}), g = c[d] || (c[d] = {}), sid = m.s.id;
    g[sid] = (g[sid] || 0) + 1;
    put(p, true);
    var goal = p.g[d] && p.g[d].s[sid];
    if (goal && g[sid] && solved(d, sid, p) === goal) setTimeout(function () {
      A.toast('🎯 ' + subj(sid).name + ' hedefin tamam! Görevler’den ' + goalXP(goal) + ' EXP ödülünü al.');
      if (A.updateBadge) A.updateBadge();
    }, 900);
  }
  function solved(d, sid, p) { p = p || get(); var n = 0; for (var k in p.c) n += +((p.c[k][d] || {})[sid] || 0); return n; }
  function goalXP(n) { return Math.max(10, Math.round(n * XP_PER)); }

  /* ---------- görev tamamlama animasyonu ---------- */
  var actx = null;
  function boom(big) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(big ? 150 : 120, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.45);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.6);
      var o2 = actx.createOscillator(), g2 = actx.createGain();   // metal çınlaması
      o2.type = 'triangle'; o2.frequency.setValueAtTime(big ? 1320 : 990, t + 0.05);
      g2.gain.setValueAtTime(0.0001, t + 0.05); g2.gain.exponentialRampToValueAtTime(0.12, t + 0.07); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      o2.connect(g2); g2.connect(actx.destination); o2.start(t + 0.05); o2.stop(t + 1);
    } catch (e) {}
  }
  /* o = { kick: üst yazı, title: büyük yazı, sub: alt yazı, xp: ödül (yoksa EXP gösterilmez), icon, big: tüm hedefler } */
  function missionFx(o, done) {
    o = o || {};
    var el = document.createElement('div'), shards = '';
    el.className = 'msn' + (o.big ? ' big' : '');
    for (var i = 0; i < (o.big ? 34 : 22); i++) {
      var a = Math.random() * 360, d = 140 + Math.random() * (o.big ? 260 : 180);
      shards += '<i style="--a:' + a.toFixed(0) + 'deg;--d:' + d.toFixed(0) + 'px;--t:' + (0.55 + Math.random() * 0.6).toFixed(2) + 's;--w:' + (3 + Math.random() * 5).toFixed(1) + 'px"></i>';
    }
    el.innerHTML = '<div class="msn-flash"></div><div class="msn-stripe t"></div><div class="msn-stripe b"></div>' +
      '<div class="msn-wave w1"></div><div class="msn-wave w2"></div><div class="msn-wave w3"></div><div class="msn-shards">' + shards + '</div>' +
      '<div class="msn-core"><div class="msn-kick">' + esc(o.kick || 'GÖREV') + '</div>' +
      '<div class="msn-badge"><span>' + (o.icon || '✔') + '</span></div>' +
      '<div class="msn-title">' + esc(o.title || 'GÖREV TAMAMLANDI') + '</div>' +
      (o.sub ? '<div class="msn-sub">' + esc(o.sub) + '</div>' : '') +
      (o.xp ? '<div class="msn-xp">+<b data-to="' + o.xp + '">0</b> EXP</div>' : '') +
      '<div class="msn-tap">devam etmek için dokun</div></div>';
    document.body.appendChild(el);
    document.documentElement.classList.remove('msn-shake'); void document.documentElement.offsetWidth; document.documentElement.classList.add('msn-shake');
    setTimeout(function () { document.documentElement.classList.remove('msn-shake'); }, 600);
    boom(o.big);
    if (navigator.vibrate) try { navigator.vibrate(o.big ? [40, 30, 90, 40, 200] : [30, 30, 120]); } catch (e) {}
    var xb = el.querySelector('.msn-xp b');
    if (xb) { var to = +xb.getAttribute('data-to'), t0 = 0; setTimeout(function () { t0 = Date.now(); (function step() { var k = Math.min(1, (Date.now() - t0) / 700); xb.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(); }, 450); }
    var gone = false, close = function () { if (gone) return; gone = true; el.classList.add('out'); setTimeout(function () { el.remove(); if (done) done(); }, 300); };
    el.addEventListener('click', close);
    setTimeout(close, o.big ? 4200 : 3000);
  }

  /* ---------- hedefler ---------- */
  function goals(d, p) { p = p || get(); return (p.g[d] && p.g[d].s) || {}; }
  function goalRows(d, p) {
    var g = goals(d, p), out = [];
    ORDER.forEach(function (sid) { if (g[sid]) out.push({ sid: sid, n: g[sid], done: solved(d, sid, p), tag: 'hd:' + d + ':' + sid }); });
    return out;
  }
  function claimed(tag) { var x = A.xpGet(); return !!(x.cl && x.cl[tag]); }
  function ready() {     // alınmayı bekleyen hedef ödülü sayısı (rozet)
    var n = 0; goalRows(today()).forEach(function (r) { if (r.done >= r.n && !claimed(r.tag)) n++; }); return n;
  }

  /* ---------- kitap görevleri ---------- */
  function notesFor(d, p) {
    p = p || get(); var o = [];
    for (var k in p.n) { var x = p.n[k]; if (!x.x && x.d === d) o.push({ id: k, t: x.t, ok: x.ok, at: x.at, d: x.d }); }
    return o.sort(function (a, b) { return a.at - b.at; });
  }
  function carried(p) {   // son 7 günden kalan, yapılmamış görevler
    p = p || get(); var t = today(), lim = dayOff(-7), o = [];
    for (var k in p.n) { var x = p.n[k]; if (!x.x && !x.ok && x.d < t && x.d >= lim) o.push({ id: k, t: x.t, ok: 0, at: x.at, d: x.d }); }
    return o.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.at - b.at; });
  }
  function nid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  /* ---------- Görevler sayfası bölümleri ---------- */
  var GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  function dayName(d) { var x = new Date(d + 'T12:00:00'); return GUN[x.getDay()]; }
  function fmtShort(d) { var p = d.split('-'); return +p[2] + '.' + p[1]; }
  function questHtml() {
    var p = get(), t = today(), tm = dayOff(1), rows = goalRows(t, p), tg = goals(tm, p);
    var h = '<h2 class="pl-h2">🎯 Bugünün hedefleri</h2>';
    if (!rows.length) h += '<p class="small pl-empty">Bugün için hedef yok. Aşağıdan yarının hedefini koy; yarın burada çıkar ve tamamladığın her ders için EXP kazanırsın.</p>';
    else {
      var allOk = rows.every(function (r) { return r.done >= r.n; });
      h += '<div class="card qs pl-goals' + (allOk ? ' ok' : '') + '">' + rows.map(function (r) {
        var s = subj(r.sid), pc = Math.min(100, r.done * 100 / r.n), ok = r.done >= r.n, cl = claimed(r.tag), xp = goalXP(r.n);
        return '<div class="pl-g' + (ok ? ' ok' : '') + '" style="--c:' + s.color + '"><span class="pl-g-ic">' + s.icon + '</span><div class="pl-g-b"><b>' + esc(s.name) + '</b><small>' + Math.min(r.done, r.n) + ' / ' + r.n + ' soru' + (r.done > r.n ? ' (toplam ' + r.done + ')' : '') + '</small>' +
          '<div class="qs-bar"><i style="width:' + pc.toFixed(1) + '%"></i></div></div>' +
          (cl ? '<button class="btn qs-btn done" disabled>✓ Alındı</button>' : ok ? '<button class="btn primary qs-btn" data-goal="' + r.sid + '">🎁 ' + xp + ' EXP al</button>' : '<button class="btn qs-btn" disabled>🔒 ' + xp + ' EXP</button>') + '</div>';
      }).join('') + '</div>';
    }
    h += '<h2 class="pl-h2">📝 Yarının hedefi <small>' + dayName(tm) + ', ' + fmtShort(tm) + '</small></h2>' +
      '<div class="card pl-set"><p class="small">Yarın her dersten kaç soru çözeceğini seç. Gece yarısına kadar değiştirebilirsin, sonra kilitlenir. Her tamamlanan ders hedefi, hedeflediğin her soru için ' + XP_PER + ' EXP verir.</p>' +
      ORDER.map(function (sid) {
        var s = subj(sid), v = tg[sid] || 0;
        return '<div class="pl-row" style="--c:' + s.color + '"><span>' + s.icon + ' ' + esc(s.name) + '</span><span class="dn-step"><button data-gd="-5" data-gs="' + sid + '">−</button><input type="number" inputmode="numeric" min="0" max="' + GOAL_MAX + '" step="5" data-gi="' + sid + '" value="' + v + '"><button data-gd="5" data-gs="' + sid + '">＋</button></span></div>';
      }).join('') + '<p class="small pl-sum" id="plSum"></p></div>';
    var tn = notesFor(t, p), cr = carried(p), nn = notesFor(tm, p);
    h += '<h2 class="pl-h2">📚 Kitap görevlerin</h2><div class="card pl-notes">' +
      (tn.length || cr.length ? '<ul class="pl-list">' + cr.concat(tn).map(function (x) {
        return '<li class="' + (x.ok ? 'ok' : '') + '"><button class="pl-chk" data-nt="' + x.id + '" aria-label="Tamamlandı">' + (x.ok ? '✔' : '') + '</button><span>' + esc(x.t) + (x.d < t ? ' <em>' + fmtShort(x.d) + '’den kaldı</em>' : '') + '</span><button class="pl-x" data-nx="' + x.id + '" aria-label="Sil">×</button></li>';
      }).join('') + '</ul>' : '<p class="small pl-empty">Bugün için kitap görevin yok.</p>') +
      '<div class="pl-sub">Yarın için ekle <small>(' + dayName(tm) + ')</small></div>' +
      (nn.length ? '<ul class="pl-list next">' + nn.map(function (x) { return '<li><span class="pl-dot">•</span><span>' + esc(x.t) + '</span><button class="pl-x" data-nx="' + x.id + '" aria-label="Sil">×</button></li>'; }).join('') + '</ul>' : '') +
      '<form class="pl-add" id="plAdd"><input id="plIn" maxlength="120" placeholder="Örn. Paraf Fen, 3. ünite 40 soru" autocomplete="off"><button class="btn primary">Ekle</button></form>' +
      '<p class="small">Bunlar kendi kitapların için. EXP vermez, işaretleyince görev tamamlandı animasyonu çıkar.</p></div>';
    return h;
  }
  function bindQuest(root) {
    var tm = dayOff(1);
    function rerender() { var y = window.scrollY; root.innerHTML = questHtml(); sum(); window.scrollTo(0, y); }
    function sum() {
      var g = goals(tm), n = 0, xp = 0; for (var k in g) { n += g[k]; xp += goalXP(g[k]); }
      var el = document.getElementById('plSum'); if (el) el.innerHTML = n ? 'Yarın toplam <b>' + n + ' soru</b> · hepsini tamamlarsan <b>' + xp + ' EXP</b>' : 'Henüz hedef koymadın.';
    }
    function setGoal(sid, v) {
      v = Math.max(0, Math.min(GOAL_MAX, Math.round(+v || 0)));
      var p = get(), g = p.g[tm] || (p.g[tm] = { s: {} });
      if (v) g.s[sid] = v; else delete g.s[sid];
      g.u = Date.now(); put(p);
      var inp = root.querySelector('[data-gi="' + sid + '"]'); if (inp) inp.value = v;
      sum();
    }
    sum();
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-gd')) { var sid = b.getAttribute('data-gs'), inp = root.querySelector('[data-gi="' + sid + '"]'); setGoal(sid, (+inp.value || 0) + +b.getAttribute('data-gd')); return; }
      if (b.hasAttribute('data-goal')) {
        var gs = b.getAttribute('data-goal'), d = today(), row = goalRows(d).filter(function (r) { return r.sid === gs; })[0];
        if (!row || row.done < row.n || claimed(row.tag)) return;
        var xp = goalXP(row.n), last = goalRows(d).every(function (r) { return r.sid === gs || claimed(r.tag); });
        A.claimBonus(row.tag, b, xp, { kick: subj(gs).name.toLocaleUpperCase('tr') + ' HEDEFİ', title: last ? 'TÜM HEDEFLER TAMAM' : 'GÖREV TAMAMLANDI', sub: row.n + ' soruluk hedefini vurdun.', icon: last ? '🏆' : subj(gs).icon, big: last });
        b.outerHTML = '<button class="btn qs-btn done" disabled>✓ Alındı</button>';
        if (A.updateBadge) A.updateBadge();
        return;
      }
      if (b.hasAttribute('data-nt')) {
        var p = get(), x = p.n[b.getAttribute('data-nt')]; if (!x) return;
        x.ok = x.ok ? 0 : Date.now(); x.u = Date.now(); put(p);
        if (x.ok) missionFx({ kick: 'KİTAP GÖREVİ', title: 'GÖREV TAMAMLANDI', sub: x.t, icon: '📚' });
        rerender(); return;
      }
      if (b.hasAttribute('data-nx')) {
        var p2 = get(), y = p2.n[b.getAttribute('data-nx')]; if (!y) return;
        y.x = 1; y.u = Date.now(); put(p2); rerender(); return;
      }
    });
    root.addEventListener('change', function (e) { var t = e.target; if (t.hasAttribute('data-gi')) setGoal(t.getAttribute('data-gi'), t.value); });
    root.addEventListener('submit', function (e) {
      if (e.target.id !== 'plAdd') return; e.preventDefault();
      var inp = document.getElementById('plIn'), v = (inp.value || '').trim().slice(0, 120); if (!v) return;
      var p = get(), now = Date.now(); p.n[nid()] = { d: tm, t: v, at: now, u: now, ok: 0, x: 0 }; put(p);
      rerender(); var i2 = document.getElementById('plIn'); if (i2) i2.focus();
    });
  }

  /* ---------- Günün Denemesi: zayıf alt konulardan 5 ders × 5 soru ---------- */
  function rng(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function loadAlt(cb) {
    var left = ORDER.length;
    ORDER.forEach(function (sid) {
      if (!LGS.altSubj || !LGS.altSubj[sid] || LGS.altLoaded[sid]) { if (!--left) cb(); return; }
      A.loadScript('data/altkonu/' + sid + '.js', function () { LGS.altLoaded[sid] = true; if (!--left) cb(); });
    });
  }
  // alt konu başarısı: konu sayfasında işaretlenmiş cevaplar (günün denemesinin cevapları da buraya yazılır)
  function catStats(sid) {
    var s = subj(sid), out = [];
    s.topics.forEach(function (t, ti) {
      var AL = LGS.alt && LGS.alt[t.id]; if (!AL) return;
      var a = A.loadAns(t.id), started = false, per = AL.s.map(function () { return { ok: 0, n: 0, q: 0 }; });
      for (var k in AL.q) if (AL.q.hasOwnProperty(k)) {
        var v = AL.q[k], st = a[k];
        for (var j = 0; j < v.length; j++) { var c = per[+v.charAt(j)]; if (!c) continue; c.q++; if (st && st.c) { c.n++; if (st.ok) c.ok++; } }
      }
      for (var k2 in a) if (k2.charAt(0) !== '_' && a[k2] && a[k2].c) { started = true; break; }
      AL.s.forEach(function (x, i) { if (per[i].q >= 3) out.push({ tid: t.id, i: i, id: t.id + '|' + i, name: x[1], ti: ti, started: started, ok: per[i].ok, n: per[i].n, q: per[i].q }); });
    });
    return out;
  }
  function pickCats(sid, p, d) {
    var cs = catStats(sid); if (!cs.length) return [];
    var pool = cs.filter(function (c) { return c.started; });
    if (!pool.length) { var first = cs[0].tid; pool = cs.filter(function (c) { return c.tid === first; }); }   // hiç başlanmamış derste ilk konudan başla
    var y1 = p.gd[dayOff(-1)], y2 = p.gd[dayOff(-2)];
    pool.forEach(function (c) {
      c.sc = (c.ok + 1) / (c.n + 2);
      [y1, y2].forEach(function (g, gi) {
        if (!g || !g.r || !g.r[c.id]) return;
        var r = g.r[c.id];
        if (r[1] === 0 && r[0] > 0) c.sc += 1;              // hepsi doğru: bu alt konu güçlendi, birkaç gün dinlenir
        else if (gi === 0) c.sc += 0.12;                    // dün geldi: başka alt konulara da sıra gelsin
      });
    });
    pool.sort(function (a, b) { return a.sc - b.sc || b.n - a.n || a.ti - b.ti || a.i - b.i; });
    return pool;
  }
  // Aynı soru iki kaynakta olabilir (data/ayni.js: kopya → asıl). Bir günün setinde tek kopya; birinin cevabı ötekine de sayılır.
  function same(k) { return (LGS.ayni && LGS.ayni[k]) || k; }
  function uid(tid, k) { var c = same(k); return /^[mp]:/.test(c) ? c : tid + '|' + c; }   // m:/p: kimlikleri tüm sitede tek; ko:/or:/zr: konuya özel
  var TW = null;
  function twinsOf(k) {
    if (!TW) { TW = {}; var m = LGS.ayni || {}; for (var x in m) if (m.hasOwnProperty(x)) (TW[m[x]] = TW[m[x]] || [m[x]]).push(x); }
    return TW[same(k)] || [k];
  }
  function ansOf(tid, k, a) {
    if (a[k] && a[k].c) return a[k];
    var tw = twinsOf(k);
    for (var i = 0; i < tw.length; i++) {
      if (tw[i] === k) continue;
      var id = tw[i].slice(2), o = (tw[i].charAt(0) === 'p' ? LGS.past : LGS.meb)[id], t = o && o.t; if (!t) continue;
      var b = t === tid ? a : A.loadAns(t) || {};
      if (b[tw[i]] && b[tw[i]].c) return b[tw[i]];
    }
    return a[k];
  }
  function lvOf(k) { var g = { p: 'zor', m: 'zor', ko: 'kolay', or: 'orta', zr: 'zor', o: 'orta' }[String(k).split(':')[0]]; return g || 'orta'; }
  function buildDaily(cb) {
    var d = today(), p = get();
    if (p.gd[d] && p.gd[d].it && p.gd[d].it.length) return cb(null, p.gd[d]);
    loadAlt(function () {
      var R = rng(d), per = {};
      ORDER.forEach(function (sid) { per[sid] = pickCats(sid, p, d); });
      var y = p.gd[dayOff(-1)], ySk = y && y.sk;
      var cand = ORDER.filter(function (sid) { return per[sid].length; });
      var sk = null;
      if (cand.length > 5) {                                // en güçlü ders bugün dinlenir (dün dinlenen tekrar dinlenmez)
        var tie = {}; cand.forEach(function (sid) { tie[sid] = R(); });   // eşit puanda dinlenen ders güne göre değişir
        var byStr = cand.slice().sort(function (a, b) { return per[b][0].sc - per[a][0].sc || tie[a] - tie[b]; });
        sk = byStr[0] === ySk && byStr.length > 1 ? byStr[1] : byStr[0];
      }
      var use = cand.filter(function (s) { return s !== sk; }).slice(0, 5);
      var tids = []; use.forEach(function (sid) { per[sid].slice(0, 6).forEach(function (c) { if (tids.indexOf(c.tid) < 0) tids.push(c.tid); }); });
      var left = tids.length;
      function go() {
        var items = [], cats = [], taken = {};             // taken: günün setine giren sorular (kopyalar tek soru sayılır)
        use.forEach(function (sid) {
          var want = 5, got = [], list = per[sid];
          for (var ci = 0; ci < list.length && got.length < want; ci++) {
            var c = list[ci], t = LGS.topics[c.tid]; if (!t) continue;
            var AL = LGS.alt[c.tid], a = A.loadAns(c.tid), ch = String(c.i);
            var qs = A.buildList(t).filter(function (q) { var v = AL.q[q.key]; return v && v.indexOf(ch) >= 0 && !taken[uid(c.tid, q.key)]; });
            var st = {}; qs.forEach(function (q) { st[q.key] = ansOf(c.tid, q.key, a); });
            var fresh = shuffle(qs.filter(function (q) { return !(st[q.key] && st[q.key].c); }), R);
            var wrong = shuffle(qs.filter(function (q) { return st[q.key] && st[q.key].c && !st[q.key].ok; }), R);
            var old = qs.filter(function (q) { return st[q.key] && st[q.key].ok; }).sort(function (x, z) { return (+st[x.key].t || 0) - (+st[z.key].t || 0); });
            var order = fresh.concat(wrong, old), n = Math.min(want - got.length, ci === 0 ? 3 : 2), k0 = got.length;
            if (ci > 1) n = want - got.length;
            for (var j = 0; j < order.length && got.length - k0 < n; j++) {
              var q = order[j], qid = uid(c.tid, q.key); if (taken[qid]) continue;   // aynı sorunun öteki kopyası zaten seçildiyse atla
              taken[qid] = 1; got.push({ tid: c.tid, key: q.key, sid: sid, lv: lvOf(q.key), ak: c.id });
            }
            n = got.length - k0;
            if (n) cats.push({ id: c.id, sid: sid, name: c.name, n: n });
          }
          items = items.concat(got);
        });
        if (!items.length) return cb('Soru bulunamadı. İnternet bağlantını kontrol edip tekrar dene.');
        var min = 0; items.forEach(function (it) { min += MPQ[it.sid] || 1.5; });
        var g = { it: items, cats: cats, sk: sk, min: Math.max(10, Math.round(min)), at: Date.now() };
        var p2 = get(); if (p2.gd[d] && p2.gd[d].it) return cb(null, p2.gd[d]);
        p2.gd[d] = g; put(p2);
        cb(null, g);
      }
      if (!left) return go();
      tids.forEach(function (tid) { var m = A.subjOf(tid); A.loadTopic(m.s.id, tid, function () { if (!--left) go(); }); });
    });
  }
  function startDaily(btn) {
    var cur = A.jget(A.KEY + 'deneme:cur', null);
    if (cur && cur.gun === today()) { location.hash = '#/deneme/coz'; return; }
    if (cur && !confirm('Yarım kalmış bir denemen var. Günün Denemesi’ni başlatırsan o deneme silinir. Devam edilsin mi?')) return;
    if (btn) { btn.disabled = true; btn.textContent = 'Sorular hazırlanıyor…'; }
    buildDaily(function (err, g) {
      if (err) { A.toast(err); if (btn) { btn.disabled = false; btn.textContent = 'Başla'; } return; }
      if (!window.LGSDeneme || !window.LGSDeneme.start) { A.toast('Deneme modülü yüklenemedi.'); return; }
      window.LGSDeneme.start(g.it, g.min, { gun: today() });
    });
  }
  // deneme.js değerlendirmesinden çağrılır: cevaplar konu kayıtlarına ve alt konu sonucuna yazılır, yanlışlar hatırlatıcıya düşer
  function dailyDone(gun, items, S) {
    var p = get(), g = p.gd[gun]; if (!g) g = p.gd[gun] = { it: [], at: Date.now() };
    var r = {}, by = {};
    items.forEach(function (it) {
      if (!it.ak) return;
      var x = r[it.ak] || (r[it.ak] = [0, 0]);
      if (it.r === 'ok') x[0]++; else x[1]++;              // boş da yanlış sayılır: alt konu henüz güçlenmedi
      if (it.r === 'e') return;
      var a = by[it.tid] || A.loadAns(it.tid) || {};
      a[it.key] = { c: it.c, ok: it.r === 'ok', t: Date.now() };
      by[it.tid] = a;
      if (it.r === 'bad' && A.remAdd) A.remAdd(it.tid, it.key);
    });
    for (var tid in by) A.saveAns(tid, by[tid]);
    g.done = Date.now(); g.r = r; g.net = S.net; g.ok = S.ok; g.bad = S.bad; put(p);
  }
  function catName(id) { var x = id.split('|'), AL = LGS.alt && LGS.alt[x[0]]; return AL && AL.s[+x[1]] ? AL.s[+x[1]][1] : ''; }
  function dailyReport(gun) {   // rapor sayfası için: alt konu sonuçları
    var g = get().gd[gun]; if (!g || !g.r) return '';
    var rows = []; for (var k in g.r) rows.push({ id: k, ok: g.r[k][0], bad: g.r[k][1] });
    if (!rows.length) return '';
    loadAlt(function () {
      var el = document.getElementById('plRep'); if (!el) return;
      el.innerHTML = rows.map(function (x) {
        var m = A.subjOf(x.id.split('|')[0]), n = x.ok + x.bad, good = !x.bad;
        return '<div class="pl-rr' + (good ? ' ok' : '') + '"><i style="background:' + (m ? m.s.color : '#888') + '"></i><span>' + esc(catName(x.id) || m.t.title) + '<small>' + esc(m ? m.t.title : '') + '</small></span><b>' + x.ok + '/' + n + '</b><em>' + (good ? 'güçlendi, yarın başka alt konu' : 'tekrar gelecek') + '</em></div>';
      }).join('');
    });
    return '<div class="card pl-rep"><div class="dn-ch-h">🧩 Alt konu sonuçların</div><div id="plRep"><p class="small">Yükleniyor…</p></div><p class="small">Hepsini doğru yaptığın alt konular birkaç gün dinlenir, yerine en zayıf sıradaki gelir. Yanlışların Hatırlatıcı’ya eklendi.</p></div>';
  }

  /* ---------- ana sayfa kartı: Bugünün planı ---------- */
  function homeHtml() {
    var p = get(), d = today(), g = p.gd[d], ex = new Date((LGS.examDate || '2027-06-13') + 'T09:30:00+03:00');
    var left = Math.max(0, Math.ceil((ex - Date.now()) / 864e5)), due = A.remDue ? A.remDue().length : 0;
    var cur = A.jget(A.KEY + 'deneme:cur', null), running = cur && cur.gun === d;
    var rows = goalRows(d, p), gDone = rows.filter(function (r) { return r.done >= r.n; }).length;
    var nt = notesFor(d, p).concat(carried(p)), nDone = nt.filter(function (x) { return x.ok; }).length;
    var dn = g && g.done
      ? '<span class="pl-hc-v ok">✓ Bitti · ' + (g.ok || 0) + 'D ' + (g.bad || 0) + 'Y</span>'
      : '<button class="btn primary pl-hc-btn" id="plDaily">' + (running ? 'Devam et' : '25 soru · Başla') + '</button>';
    return '<section class="card pl-home"><div class="pl-hc-top"><div><div class="pl-hc-k">BUGÜNÜN PLANI</div><div class="pl-hc-t">LGS’ye <b>' + left + '</b> gün</div></div>' +
      '<a class="pl-hc-q" href="#/gorevler">Görevler ›</a></div>' +
      '<div class="pl-hc-row main"><span class="pl-hc-ic">⚔️</span><span class="pl-hc-l"><b>Günün Denemesi</b><small>En zayıf alt konularından 5 ders × 5 soru</small></span>' + dn + '</div>' +
      '<a class="pl-hc-row" href="#/hatirlatici"><span class="pl-hc-ic">🔁</span><span class="pl-hc-l"><b>Tekrar</b><small>Hatırlatıcı’da bugün</small></span><span class="pl-hc-v' + (due ? '' : ' ok') + '">' + (due ? due + ' soru' : '✓ Yok') + '</span></a>' +
      '<a class="pl-hc-row" href="#/gorevler"><span class="pl-hc-ic">🎯</span><span class="pl-hc-l"><b>Hedefler</b><small>' + (rows.length ? 'Dün koyduğun ders hedefleri' : 'Yarın için hedef koy') + '</small></span><span class="pl-hc-v' + (rows.length && gDone === rows.length ? ' ok' : '') + '">' + (rows.length ? gDone + ' / ' + rows.length : 'Koy ›') + '</span></a>' +
      (nt.length ? '<a class="pl-hc-row" href="#/gorevler"><span class="pl-hc-ic">📚</span><span class="pl-hc-l"><b>Kitap görevleri</b><small>Kendi kitapların</small></span><span class="pl-hc-v' + (nDone === nt.length ? ' ok' : '') + '">' + nDone + ' / ' + nt.length + '</span></a>' : '') +
      '</section>';
  }
  function bindHome(root) {
    var b = root.querySelector('#plDaily'); if (b) b.addEventListener('click', function () { startDaily(b); });
  }

  /* ---------- bulut eşitlemesi ---------- */
  function merge(srv, mode) {   // dönüş: { ch: yerel değişti, ahead: bulutta eksik var }
    var loc = mode === 'switch' ? {} : get(), s = srv && typeof srv === 'object' ? srv : {}, o = { v: 1, g: {}, n: {}, c: {}, gd: {} }, k, j, q;
    loc.g = loc.g || {}; loc.n = loc.n || {}; loc.c = loc.c || {}; loc.gd = loc.gd || {};
    function newer(a, b, f) { if (!a) return b; if (!b) return a; return (+b[f] || 0) > (+a[f] || 0) ? b : a; }
    for (k in s.g || {}) o.g[k] = s.g[k]; for (k in loc.g) o.g[k] = newer(o.g[k], loc.g[k], 'u');
    for (k in s.n || {}) o.n[k] = s.n[k]; for (k in loc.n) o.n[k] = newer(o.n[k], loc.n[k], 'u');
    for (k in s.gd || {}) o.gd[k] = s.gd[k];
    for (k in loc.gd) { var a = o.gd[k], b = loc.gd[k]; o.gd[k] = !a ? b : (b.done && !a.done) ? b : (a.done && !b.done) ? a : (+b.at || 0) < (+a.at || 0) ? b : a; }   // biten kazanır; ikisi de bitmediyse önce kurulan
    var me = dev();
    for (k in s.c || {}) o.c[k] = JSON.parse(JSON.stringify(s.c[k]));
    for (k in loc.c) { var m = o.c[k] || (o.c[k] = {}); for (j in loc.c[k]) { var dd = m[j] || (m[j] = {}); for (q in loc.c[k][j]) dd[q] = Math.max(+dd[q] || 0, +loc.c[k][j][q] || 0); } }
    if (mode === 'switch') delete o.c[me];
    prune(o);
    var before = JSON.stringify(mode === 'switch' ? {} : get()), after = JSON.stringify(o);
    var ch = before !== after; if (ch) A.jset(PK, o);
    var sv = JSON.stringify(prune(JSON.parse(JSON.stringify({ v: 1, g: s.g || {}, n: s.n || {}, c: s.c || {}, gd: s.gd || {} }))));
    return { ch: ch, ahead: sv !== JSON.stringify(o) };
  }

  window.LGSPlan = {
    count: count, ready: ready, missionFx: missionFx, questHtml: questHtml, bindQuest: bindQuest,
    homeHtml: homeHtml, bindHome: bindHome, startDaily: startDaily, dailyDone: dailyDone, dailyReport: dailyReport,
    data: function () { return get(); }, merge: merge
  };
  // app.js ilk yönlendirmeyi bu dosya yüklenmeden yapmış olabilir
  setTimeout(function () { var h = location.hash; if (A.route && (h === '' || h === '#' || h === '#/' || h === '#/gorevler') && !document.querySelector('.pl-home, #plQ')) A.route(); }, 0);
})();

/* LGSMert · kullanıcı sunucusu (Supabase REST) */
(function () {
  'use strict';
  var CFG = window.LGS_CLOUD || {};
  if (!CFG.url || !CFG.key || !window.LGSApp) return;
  var A = window.LGSApp, TKEY = A.KEY + 'cloudToken';
  function token() {
    var t = A.jget(TKEY, '');
    if (!t) {
      var b = new Uint8Array(24); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach(function (_, i) { b[i] = Math.random() * 256; });
      t = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      A.jset(TKEY, t);
    }
    return t;
  }
  function req(method, path, body, cb) {
    var x = new XMLHttpRequest();
    x.open(method, CFG.url + '/rest/v1/' + path);
    x.setRequestHeader('apikey', CFG.key);
    x.setRequestHeader('Content-Type', 'application/json');
    x.timeout = 15000;
    x.onload = function () { var d = null; try { d = JSON.parse(x.responseText); } catch (e) {} cb(x.status >= 200 && x.status < 300 ? null : (x.status || 'ağ'), d); };
    x.onerror = x.ontimeout = function () { cb('ağ', null); };
    x.send(body ? JSON.stringify(body) : null);
  }
  function save(name, cb) {
    var p = A.getProfile();
    req('POST', 'rpc/save_profile', {
      p_token: token(), p_username: name, p_photo: p.photo || null, p_thumb: p.thumb || null,
      p_stats: A.summaryFor(A.getStats()),
      p_xp: (function () { var x = A.xpGet(), t = A.istDay(), y = A.istDay(new Date(Date.now() - 864e5)), d = {}; d[t] = x.days[t] || 0; if (x.days[y] != null) d[y] = x.days[y]; return { total: x.total, days: d }; })()
    }, function (err, d) {
      if (err) return cb('Sunucuya ulaşılamadı, sonra tekrar denenecek.');
      if (d === 'taken') {
        if (A.jget(A.KEY + 'cloudName', '') === name) A.jset(A.KEY + 'cloudLost', 1);
        return cb('Bu kullanıcı adı alınmış. Bu profil seninse yukarıdan “Google ile giriş yap”a dokun; profilin geri gelir.');
      }
      if (d === 'bad_name') return cb('Kullanıcı adı 2-24 karakter olmalı.');
      if (d !== 'ok') return cb('Kaydedilemedi.');
      var first = A.jget(A.KEY + 'cloudName', '') !== name;
      A.jset(A.KEY + 'cloudName', name); localStorage.removeItem(A.KEY + 'cloudLost');
      cb(null);
      if (G.signedIn()) { if (first && !G.linked()) G.sync(); else G.backupSoon(3000); }
    });
  }

  /* ---------- Google ile giriş (Supabase Auth, implicit akış) ----------
     index.html başındaki küçük betik dönüşteki #access_token=… parçasını lgs2027:authNew'e yazar ve
     adresi girişten önceki sayfaya (#/profil) geri çevirir; burada oturum kurulup profil eşitlenir. */
  var AKEY = A.KEY + 'auth', LKEY = A.KEY + 'acctLinked';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sess() { return A.jget(AKEY, null); }
  function authReq(method, path, body, cb) {
    getAccess(function (at) {
      if (!at) return cb('no_auth', null);
      var x = new XMLHttpRequest();
      x.open(method, CFG.url + path);
      x.setRequestHeader('apikey', CFG.key);
      x.setRequestHeader('Authorization', 'Bearer ' + at);
      x.setRequestHeader('Content-Type', 'application/json');
      x.timeout = 20000;
      x.onload = function () { var d = null; try { d = JSON.parse(x.responseText); } catch (e) {} cb(x.status >= 200 && x.status < 300 ? null : (x.status || 'ağ'), d); };
      x.onerror = x.ontimeout = function () { cb('ağ', null); };
      x.send(body ? JSON.stringify(body) : null);
    });
  }
  function getAccess(cb) {
    var s = sess();
    if (!s || !s.access_token) return cb(null);
    if (s.expires_at && Date.now() / 1000 < s.expires_at - 90) return cb(s.access_token);
    if (!s.refresh_token) return cb(null);
    var x = new XMLHttpRequest();
    x.open('POST', CFG.url + '/auth/v1/token?grant_type=refresh_token');
    x.setRequestHeader('apikey', CFG.key);
    x.setRequestHeader('Content-Type', 'application/json');
    x.timeout = 20000;
    x.onload = function () {
      var d = null; try { d = JSON.parse(x.responseText); } catch (e) {}
      if (x.status === 200 && d && d.access_token) {
        s.access_token = d.access_token; s.refresh_token = d.refresh_token || s.refresh_token;
        s.expires_at = Math.floor(Date.now() / 1000) + (+d.expires_in || 3600);
        A.jset(AKEY, s); cb(s.access_token);
      } else if (x.status >= 400 && x.status < 500) { localStorage.removeItem(AKEY); localStorage.removeItem(LKEY); cb(null); repaint(); }
      else cb(null);                                   // ağ hatası: oturum kalsın, sonra yeniden denenir
    };
    x.onerror = x.ontimeout = function () { cb(null); };
    x.send(JSON.stringify({ refresh_token: s.refresh_token }));
  }
  function repaint() { if (/^#\/profil/.test(location.hash) && A.route) A.route(); }
  var busy = '', lastMsg = '', lastPull = 0, pulling = false;
  function setMsg(m) { lastMsg = m; var e = document.getElementById('acctMsg'); if (e) e.textContent = m; }

  // ---- yerel ilerleme ile buluttakini birleştir (EXP asla azalmaz) ----
  // Her cihaz kendi payını sayar (dv: bu cihazda kazanılan EXP ve doğru/yanlış). Yedekte tüm cihazların payı (dvs) durur.
  // Buluta henüz ulaşmamış pay U = Σ max(0, yerel payı − buluttaki payı); sonuç = max(bulut, yerel − U) + U.
  // Aynı yedek iki kez gelse de sonuç değişmez; telefonda ve bilgisayarda aynı anda kazanılanlar toplanır.
  var DEV = A.KEY + 'devId', DAYLIM = 40;
  function devId() {                                // cihaz kimliği: rastgele (hesap token'ı tüm cihazlarda aynı olduğu için ondan türetilmez)
    var d = A.jget(DEV, '');
    if (!d) {
      var b = new Uint8Array(8); if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (var i = 0; i < 8; i++) b[i] = Math.random() * 256;
      d = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('') + Date.now().toString(36);
      A.jset(DEV, d);
    }
    return d;
  }
  function recent(k) { return k >= A.istDay(new Date(Date.now() - DAYLIM * 864e5)); }
  function mergeQ(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) { var x = o[k], y = b[k]; o[k] = !x ? y : [Math.max(x[0] || 0, y[0] || 0), Math.max(x[1] || 0, y[1] || 0)]; } return o; }
  function mergeObj(a, b) { var o = {}, k; for (k in a || {}) o[k] = a[k]; for (k in b || {}) if (o[k] == null) o[k] = b[k]; return o; }
  function mergeDays(a, b) { var o = {}, k; for (k in a || {}) o[k] = +a[k] || 0; for (k in b || {}) o[k] = Math.max(o[k] || 0, +b[k] || 0); return o; }
  function withU(srv, loc, u) { return Math.max(+srv || 0, (+loc || 0) - (+u || 0)) + (+u || 0); }
  function same(a, b) {                              // anahtar sırasından bağımsız derin eşitlik
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) if (!b.hasOwnProperty(ka[i]) || !same(a[ka[i]], b[ka[i]])) return false;
    return true;
  }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function prune(v, key) { var o = clone(v) || {}; if (o[key]) for (var k in o[key]) if (!recent(k)) delete o[key][k]; return o; }

  // --- EXP ---
  function xpDevs(x) { var m = clone(x.dvs) || {}; if (x.dv) m[devId()] = prune(x.dv, 'd'); return m; }
  function mergeXP(d, bx, lx) {
    var v2 = !!bx.dvs, me = devId();
    var base = v2 ? +bx.total || 0 : Math.max(+d.xp_total || 0, +bx.total || 0);   // v2: yedeğin kendi toplamı payları ile tutarlı
    var sd = v2 ? clone(bx.days) || {} : mergeDays(d.xp_days, bx.days);
    var sv = bx.dvs || {}, lv = xpDevs(lx), dvs = {}, U = 0, Ud = {}, k, j;
    for (k in sv) dvs[k] = clone(sv[k]);
    for (k in lv) {
      var s1 = sv[k] || { tot: 0, d: {} }, l1 = lv[k];
      if (v2) {
        U += Math.max(0, (+l1.tot || 0) - (+s1.tot || 0));
        for (j in l1.d || {}) if (recent(j)) Ud[j] = (Ud[j] || 0) + Math.max(0, (+l1.d[j] || 0) - (+(s1.d || {})[j] || 0));
      }
      var m = dvs[k] || { tot: 0, d: {} }; m.tot = Math.max(+m.tot || 0, +l1.tot || 0); m.d = m.d || {};
      for (j in l1.d || {}) m.d[j] = Math.max(+m.d[j] || 0, +l1.d[j] || 0);
      dvs[k] = prune(m, 'd');
    }
    var ld = lx.days || {}, days = {};
    for (k in sd) days[k] = +sd[k] || 0;
    for (k in ld) days[k] = withU(days[k], ld[k], Ud[k]);
    var x = { v: 1, q: mergeQ(bx.q || {}, lx.q || {}), f: mergeObj(bx.f, lx.f), cl: mergeObj(bx.cl, lx.cl) };
    for (k in lx) if (!(k in x) && k !== 'total' && k !== 'days' && k !== 'dvs') x[k] = lx[k];
    for (k in bx) if (!(k in x) && k !== 'total' && k !== 'days' && k !== 'dvs' && k !== 'dv') x[k] = bx[k];
    x.total = v2 ? withU(base, lx.total, U) : Math.max(base, +lx.total || 0);
    x.days = days;
    x.dv = prune(lx.dv || { tot: 0, d: {} }, 'd');
    delete dvs[me]; x.dvs = dvs;
    var ud = 0; for (k in Ud) ud += Ud[k];
    x._ahead = U > 0 || ud > 0 || (!v2 && (+lx.total || 0) > base);
    return x;
  }
  // --- doğru/yanlış istatistiği ---
  function stDevs(s) { var m = clone(s.dvs) || {}; if (s.dv) m[devId()] = prune(s.dv, 'days'); return m; }
  function mergeStats(srvT, srvDays, srvDvs, ls) {
    var v2 = !!srvDvs, me = devId(), lv = stDevs(ls), sv = srvDvs || {}, Ut = {}, Ud = {}, dvs = {}, k, j, i;
    for (k in sv) dvs[k] = clone(sv[k]);
    function addU(U, l, s, g) { for (j in l[g] || {}) { if (g === 'days' && !recent(j)) continue; var a = l[g][j], b = (s[g] || {})[j] || [0, 0], u = U[j] || (U[j] = [0, 0]); for (i = 0; i < 2; i++) u[i] += Math.max(0, (+a[i] || 0) - (+b[i] || 0)); } }
    function mx(m, l, g) { m[g] = m[g] || {}; for (j in l[g] || {}) { var a = l[g][j], b = m[g][j] || [0, 0]; m[g][j] = [Math.max(+a[0] || 0, +b[0] || 0), Math.max(+a[1] || 0, +b[1] || 0)]; } }
    for (k in lv) {
      var s1 = sv[k] || {}, l1 = lv[k];
      if (v2) { addU(Ut, l1, s1, 't'); addU(Ud, l1, s1, 'days'); }
      var m = dvs[k] || { t: {}, days: {} }; mx(m, l1, 't'); mx(m, l1, 'days'); dvs[k] = prune(m, 'days');
    }
    function one(p, q, e) {
      p = p || { ok: 0, bad: 0 }; q = q || { ok: 0, bad: 0 }; e = e || [0, 0];
      return v2 ? { ok: withU(p.ok, q.ok, e[0]), bad: withU(p.bad, q.bad, e[1]) } : { ok: Math.max(+p.ok || 0, +q.ok || 0), bad: Math.max(+p.bad || 0, +q.bad || 0) };
    }
    var st = { v: 1, t: {}, days: {} }, ids = {};
    for (k in srvT) ids[k] = 1; for (k in ls.t || {}) ids[k] = 1;
    for (k in ids) st.t[k] = one(srvT[k], (ls.t || {})[k], Ut[k]);
    ids = {}; for (k in srvDays || {}) ids[k] = 1; for (k in ls.days || {}) ids[k] = 1;
    for (k in ids) st.days[k] = one((srvDays || {})[k], (ls.days || {})[k], Ud[k]);
    st.dv = prune(ls.dv || { t: {}, days: {} }, 'days');
    delete dvs[me]; st.dvs = dvs;
    var ah = !v2;
    [Ut, Ud].forEach(function (U) { for (j in U) if (U[j][0] || U[j][1]) ah = true; });
    st._ahead = ah;
    return st;
  }
  // konu cevapları: iki cihazın birleşimi; Temizle (_clr) daha eski işaretlemeleri her yerde siler; aynı soruda ilk verilen cevap geçerli
  function mergeTopic(a, b) {
    a = a || {}; b = b || {};
    var clr = Math.max(+a._clr || 0, +b._clr || 0), o = {}, k;
    if (clr) o._clr = clr;
    var tot = Math.max(+a._total || 0, +b._total || 0); if (tot) o._total = tot;
    function ok(v) { return v && typeof v === 'object' && v.c && (!clr || (+v.t || 0) > clr); }
    for (k in a) if (k.charAt(0) !== '_' && ok(a[k])) o[k] = a[k];
    for (k in b) if (k.charAt(0) !== '_' && ok(b[k]) && (!o[k] || (+b[k].t || 0) < (+o[k].t || 0))) o[k] = b[k];
    return o;
  }
  function localAns() {
    var o = {};
    A.topicIds().forEach(function (tid) {
      var a = A.loadAns(tid), any = false, c = {};
      for (var k in a) if (a.hasOwnProperty(k) && k !== '_total') { c[k] = a[k]; any = true; }
      if (any) o[tid] = c;
    });
    return o;
  }
  var ahead = false;
  function mergeAns(srv, mode) {
    var ch = {};
    if (!srv || typeof srv !== 'object') srv = {};
    A.topicIds().forEach(function (tid) {
      var l = mode === 'switch' ? {} : A.loadAns(tid), r = mergeTopic(l, srv[tid]);
      if (l._total && !r._total) r._total = l._total;
      if (!same(l, r) || mode === 'switch') { A.saveAns(tid, r); ch[tid] = 1; }
      var rs = {}, ss = {}, k;
      for (k in r) if (k !== '_total') rs[k] = r[k];
      for (k in srv[tid] || {}) if (k !== '_total') ss[k] = srv[tid][k];
      if (!same(rs, ss)) ahead = true;               // bulutta olmayan cevap var → yedek gönderilmeli
    });
    return ch;
  }
  // hatırlatıcı: soru bazında en son güncellenen kayıt; doğru çözülüp silinenler (remGone) her yerde silinir
  function mergeRem(srvList, srvGone, mode) {
    var RK = A.RKEY, GK = A.KEY + 'remGone';
    var ll = mode === 'switch' ? [] : A.jget(RK, []), lg = mode === 'switch' ? {} : A.jget(GK, {});
    var gone = {}, k, lim = Date.now() - 90 * 864e5;
    for (k in srvGone || {}) gone[k] = +srvGone[k] || 0;
    for (k in lg) gone[k] = Math.max(gone[k] || 0, +lg[k] || 0);
    for (k in gone) if (gone[k] < lim) delete gone[k];
    var by = {};
    function add(x, local) { if (!x || !x.tid || !x.key) return; var id = x.tid + '|' + x.key, c = by[id]; if (!c || (+x.u || 0) > (+c.u || 0) || ((+x.u || 0) === (+c.u || 0) && local)) by[id] = x; }
    (Array.isArray(srvList) ? srvList : []).forEach(function (x) { add(x, false); });
    ll.forEach(function (x) { add(x, true); });
    var out = [];
    for (k in by) if (!(gone[k] && gone[k] >= (+by[k].u || 0))) out.push(by[k]);
    var changed = !same(ll, out);
    if (changed) A.jset(RK, out);
    if (!same(out, Array.isArray(srvList) ? srvList : []) || !same(gone, srvGone || {})) ahead = true;
    A.jset(GK, gone);
    return changed;
  }
  function applyServer(d, mode) {
    // mode: 'same' (bu cihaz zaten bu profil), 'anon' (bu cihazda bulut profili yoktu → yerel ilerleme eklenir), 'switch' (başka profil → buluttaki alınır)
    var b = d.backup || {}, XK = A.KEY + 'xp', SK = A.KEY + 'stats', ch = {}, bx = b.xp || {}, bs = b.stats || {}, me = devId(), k;
    var lx = mode === 'switch' ? { v: 1, total: 0, q: {}, days: {} } : A.xpGet();
    var ls = mode === 'switch' ? { v: 1, t: {}, days: {} } : A.getStats();
    if (mode === 'anon') {                            // bu cihazdaki her şey bu cihazın payı → buluttakine eklenir
      lx.dv = { tot: +lx.total || 0, d: clone(lx.days) || {} }; lx.dvs = {};
      ls.dv = { t: {}, days: {} }; ls.dvs = {};
      for (k in ls.t || {}) ls.dv.t[k] = [ls.t[k].ok || 0, ls.t[k].bad || 0];
      for (k in ls.days || {}) ls.dv.days[k] = [ls.days[k].ok || 0, ls.days[k].bad || 0];
      if (!bx.dvs) bx = { total: (+bx.total || 0), days: bx.days, q: bx.q, f: bx.f, cl: bx.cl, dvs: {} };   // eski yedek: toplama kipine geç
      bx.total = Math.max(+bx.total || 0, +d.xp_total || 0);
      if (!bs.dvs) bs = { t: bs.t, days: bs.days, dvs: {} };
    }
    if (mode === 'switch') {                          // başka profile geçiş: bu cihazın o profildeki payı buluttaki kadardır
      lx.dv = clone((bx.dvs || {})[me]) || { tot: 0, d: {} };
      ls.dv = clone((bs.dvs || {})[me]) || { t: {}, days: {} };
    }
    ahead = false;
    var x = mergeXP(d, bx, lx);
    if (x._ahead) ahead = true; delete x._ahead;
    if (!same(x, A.jget(XK, null))) { A.jset(XK, x); ch.xp = 1; }
    // istatistik: tam yedek varsa onu, yoksa sunucu özetini kullan
    var srv = {}, srvDays = {};
    if (bs.t) { srv = bs.t; srvDays = bs.days || {}; }
    else for (var sj in d.stats || {}) for (var tid in (d.stats[sj].t || {})) { var a = d.stats[sj].t[tid]; srv[tid] = { ok: +a[0] || 0, bad: +a[1] || 0 }; }
    var st = mergeStats(srv, srvDays, bs.t ? bs.dvs : (mode === 'anon' ? {} : null), ls);
    if (st._ahead) ahead = true; delete st._ahead;
    if (!same(st, A.jget(SK, null))) { A.jset(SK, st); ch.stats = 1; }
    var tc = mergeAns(b.ans, mode); for (var t1 in tc) { ch.topics = tc; break; }
    if (mergeRem(b.rem, b.remGone, mode)) ch.rem = 1;
    if (window.LGSPlan) { var pm = window.LGSPlan.merge(b.plan, mode); if (pm.ch) ch.plan = 1; if (pm.ahead) ahead = true; }
    ch.ahead = ahead;
    return ch;
  }
  function applyProfile(d, mode) {
    var pr = A.getProfile();
    pr.name = d.username; if (d.photo) { pr.photo = d.photo; pr.thumb = d.thumb || pr.thumb; } else if (mode === 'switch') { pr.photo = ''; pr.thumb = ''; }
    A.jset(TKEY, d.token); A.jset(A.KEY + 'cloudName', d.username); localStorage.removeItem(A.KEY + 'cloudLost');
    A.setProfile(pr);                                  // menüdeki adı yeniler ve bulut push'u tetikler
    if (A.xpBarSet) A.xpBarSet(A.xpGet().total);
  }
  var G = {
    signedIn: function () { var s = sess(); return !!(s && s.access_token); },
    linked: function () { return !!A.jget(LKEY, ''); },
    email: function () { var s = sess(); return (s && s.email) || ''; },
    signIn: function () {
      A.jset(A.KEY + 'authRet', location.hash && !/access_token|error/.test(location.hash) ? location.hash : '#/profil');
      var back = location.origin + location.pathname;
      location.href = CFG.url + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(back);
    },
    signOut: function () {
      if (!confirm('Google hesabından çıkış yapılsın mı?\n\nProfilin bu cihazda kalır; ilerlemen Google hesabında da saklı. Başka bir cihazda Google ile girersen geri gelir.')) return;
      G.backupNow(function () {
        authReq('POST', '/auth/v1/logout', {}, function () {});
        setTimeout(function () { localStorage.removeItem(AKEY); localStorage.removeItem(LKEY); repaint(); }, 300);
      });
    },
    sync: function (cb) {
      busy = 'Profil eşitleniyor…'; setMsg(busy);
      authReq('POST', '/rest/v1/rpc/account_sync', { p_token: token() }, function (err, d) {
        busy = '';
        if (err || !d) { setMsg('Sunucuya ulaşılamadı, biraz sonra tekrar dene.'); return cb && cb(err || 'ağ'); }
        if (d.status === 'no_auth') { localStorage.removeItem(AKEY); setMsg('Oturum süresi dolmuş, tekrar giriş yap.'); repaint(); return cb && cb('no_auth'); }
        var s = sess(); if (s && d.email && !s.email) { s.email = d.email; A.jset(AKEY, s); }
        if (d.status === 'none') {
          localStorage.removeItem(LKEY);
          var pn = A.getProfile().name, pc = A.jget(A.KEY + 'cloudName', '');
          setMsg(!pn ? 'Şimdi bir kullanıcı adı seçip Kaydet’e bas; profilin bu Google hesabına bağlanacak.' :
            pc ? 'Bu cihazdaki “' + pc + '” profili başka bir Google hesabına bağlı.' : 'Profilin bağlanıyor…');
          if (pn && !A.jget(A.KEY + 'cloudName', '')) save(pn, function () {});   // kaydı bitince save() yeniden sync eder
          repaint(); return cb && cb(null);
        }
        var cn = A.jget(A.KEY + 'cloudName', ''), mode;
        if (cn && cn.toLocaleLowerCase('tr') === String(d.username).toLocaleLowerCase('tr')) mode = 'same';
        else if (cn && A.jget(TKEY, '') !== d.token) {
          if (!confirm('Bu cihazda “' + cn + '” profili açık. Google hesabına bağlı profil “' + d.username + '”.\n\n“' + d.username + '” profiline geçilsin mi? (“' + cn + '” sunucuda kalır.)')) {
            authReq('POST', '/auth/v1/logout', {}, function () {}); localStorage.removeItem(AKEY); repaint(); return cb && cb('cancel');
          }
          var olds = A.jget(A.KEY + 'oldTokens', []); olds.push({ name: cn, token: A.jget(TKEY, ''), at: Date.now() }); A.jset(A.KEY + 'oldTokens', olds.slice(-5));
          mode = 'switch';
        } else mode = cn ? 'same' : 'anon';
        lastMsg = '';
        var ch = applyServer(d, mode);
        applyProfile(d, mode);
        A.jset(LKEY, d.username);
        lastPull = Date.now();
        if (A.onCloudMerge) A.onCloudMerge(ch);
        A.toast && A.toast('✓ ' + d.username + ' profili Google hesabına bağlı. ' + (A.nf ? A.nf(A.xpGet().total) : A.xpGet().total) + ' EXP');
        save(d.username, function () {});
        G.backupSoon(1500);
        repaint(); cb && cb(null);
      });
    },
    // bulutta başka cihazdan gelen ilerlemeyi al ve buradakiyle birleştir (profil/ad değişmez)
    pull: function (cb, inBackup) {
      cb = cb || function () {};
      if (!G.signedIn() || !G.linked() || pulling) return cb('skip');
      pulling = true;
      authReq('POST', '/rest/v1/rpc/account_sync', { p_token: token() }, function (err, d) {
        pulling = false;
        if (err || !d || d.status !== 'ok') return cb(err || 'none');
        var cn = A.jget(A.KEY + 'cloudName', '');
        if (!cn || cn.toLocaleLowerCase('tr') !== String(d.username).toLocaleLowerCase('tr')) return cb('other');   // profil değişimi tam eşitlemede
        lastPull = Date.now();
        var ch = applyServer(d, 'same');
        if (A.onCloudMerge) A.onCloudMerge(ch);
        if (ch.ahead && !inBackup) G.backupSoon(1500);   // bu cihazda bulutta olmayan ilerleme var: hemen gönder
        cb(null);
      });
    },
    // önce buluttakini al, sonra birleşmiş hâli yaz: bir cihazın eski yedeği diğerinin çözdüklerini silemez
    backupNow: function (cb, quick) {
      cb = cb || function () {};
      if (!G.signedIn() || !G.linked()) return cb();
      var send = function () {
        var x = clone(A.xpGet()), s = clone(A.getStats());
        x.dvs = xpDevs(x); delete x.dv;                 // yedekte her cihazın payı (bu cihazınki dahil)
        s.dvs = stDevs(s); delete s.dv;
        var body = { v: 2, at: Date.now(), xp: x, stats: s, name: A.getProfile().name, ans: localAns(), rem: A.jget(A.RKEY, []), remGone: A.jget(A.KEY + 'remGone', {}) };
        if (window.LGSPlan) body.plan = window.LGSPlan.data();   // günün denemesi, hedefler, kitap görevleri
        authReq('POST', '/rest/v1/rpc/account_backup', { p_backup: body }, function () { cb(); });
      };
      if (quick && Date.now() - lastPull < 120000) send();
      else G.pull(function () { send(); }, true);
    },
    backupSoon: function (ms) {
      var due = Date.now() + (ms || 20000);
      if (G._bt && G._due <= due) return;              // daha erken planlanmış yedek varsa onu bekle
      clearTimeout(G._bt); G._due = due;
      G._bt = setTimeout(function () { G._bt = null; G.backupNow(); }, due - Date.now());
    },
    boot: function () {
      var nw = A.jget(A.KEY + 'authNew', null);
      if (nw) {
        localStorage.removeItem(A.KEY + 'authNew');
        if (nw.error) { setTimeout(function () { A.toast && A.toast('Google girişi tamamlanamadı: ' + (nw.error_description || nw.error)); }, 600); }
        else if (nw.access_token) {
          var em = '';
          try { em = JSON.parse(decodeURIComponent(escape(atob(nw.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))))).email || ''; } catch (e) {}
          A.jset(AKEY, { access_token: nw.access_token, refresh_token: nw.refresh_token, expires_at: +nw.expires_at || Math.floor(Date.now() / 1000) + (+nw.expires_in || 3600), email: em });
          G.sync();
          return;
        }
      }
      if (G.signedIn()) G.sync();
      // otomatik eşitleme: sayfa öne gelince, internet dönünce ve açıkken 30 sn'de bir buluttakini al
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') G.backupNow(null, true);
        else if (Date.now() - lastPull > 5000) G.pull();
      });
      window.addEventListener('focus', function () { if (Date.now() - lastPull > 5000) G.pull(); });
      window.addEventListener('online', function () { G.backupSoon(1000); });
      setInterval(function () { if (document.visibilityState !== 'hidden' && Date.now() - lastPull > 25000) G.pull(); }, 30000);
    },
    render: function (el) {
      if (!el) return;
      var lost = A.jget(A.KEY + 'cloudLost', 0), gi = '<svg class="g-ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
      var h;
      if (G.signedIn()) {
        h = '<div class="acct-row"><span class="acct-ok">✓</span><div class="acct-t"><b>Google hesabına bağlı</b><small>' + esc(G.email() || 'Google hesabı') + '</small>' +
          (G.linked() ? '<small>Profil: ' + esc(A.jget(LKEY, '')) + '</small>' : '') + '</div><button class="btn ghost" id="gOut">Çıkış</button></div>' +
          '<p class="small" id="acctMsg">' + esc(busy || lastMsg || (G.linked() ? 'Çözdüğün sorular, EXP’in ve istatistiklerin hesabında saklı ve bu hesapla girdiğin tüm cihazlarda otomatik eşitlenir. Telefon değişse ya da tarayıcı verisi silinse bile Google ile girince geri gelir.' : '')) + '</p>';
      } else {
        var named = !!A.getProfile().name && !lost;
        h = '<div class="acct-t"><b>🔐 ' + (named ? 'Hesabını koru' : 'Profiline Google ile gir') + '</b></div>' +
          (lost ? '<p class="small acct-warn">Bu cihazdaki profil bağlantısı kopmuş. Google ile giriş yaparsan profilin ve EXP’in geri gelir.</p>' :
            '<p class="small">' + (named ? 'Google hesabını bağla; çözdüğün sorular, EXP’in ve istatistiklerin hesabına kaydedilsin ve tüm cihazlarında eşitlensin.' :
              'Daha önce profil oluşturduysan Google ile giriş yap; EXP’in geri gelsin.') + '</p>') +
          '<button class="btn gbtn" id="gIn">' + gi + '<span>' + (named ? 'Google ile hesabını bağla' : 'Google ile giriş yap') + '</span></button>' +
          '<p class="small" id="acctMsg">' + esc(lastMsg) + '</p>';
      }
      el.innerHTML = '<div class="card acct">' + h + '</div>';
      var bi = document.getElementById('gIn'), bo = document.getElementById('gOut');
      if (bi) bi.addEventListener('click', function () { bi.disabled = true; bi.lastChild.textContent = 'Google’a yönlendiriliyor…'; G.signIn(); });
      if (bo) bo.addEventListener('click', G.signOut);
    }
  };

  var tmr = null;
  window.LGSCloud = {
    google: G,
    renderAcct: function (el) { G.render(el); },
    claim: save,
    push: function () {
      clearTimeout(tmr);
      tmr = setTimeout(function () {
        var p = A.getProfile(), n = A.jget(A.KEY + 'cloudName', '');
        if (p.name && (!n || p.name === n)) save(p.name, function () {});
      }, 2500);
    },
    rpc: function (name, body, cb) { req('POST', 'rpc/' + name, body, cb); },
    token: function () { return token(); },
    name: function () { return A.jget(A.KEY + 'cloudName', ''); },
    leaderboard: function (period, cb) {
      var n = A.jget(A.KEY + 'cloudName', '');
      req('POST', 'rpc/leaderboard', { p_period: period, p_token: n ? token() : null }, function (err, d) { cb(err ? null : d); });
    },
    champions: function (period, cb) {
      req('POST', 'rpc/champions', { p_period: period }, function (err, d) { cb(err ? null : d); });
    },
    search: function (q, cb) {
      var f = 'public_profiles?select=username,thumb,xp_total,updated_at&order=updated_at.desc&limit=25';
      if (q) f += '&username=ilike.' + encodeURIComponent('*' + q.replace(/[*,()]/g, '') + '*');
      req('GET', f, null, function (err, d) { cb(err ? [] : d || []); });
    },
    get: function (name, cb) {
      req('GET', 'public_profiles?select=username,photo,stats,xp_total,updated_at&username=ilike.' + encodeURIComponent(name.replace(/[*,()%_]/g, '')) + '&limit=1', null,
        function (err, d) { cb(!err && d && d[0] ? d[0] : null); });
    }
  };
  // sayfa açıldığında güncel istatistikleri gönder
  window.LGSCloud.push();
  G.boot();
  // profil sayfası bu dosya yüklenmeden çizildiyse kartı şimdi ekle
  var ab = document.getElementById('acctBox'); if (ab && !ab.firstChild) G.render(ab);
})();

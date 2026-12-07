// Mavis "try it" demo engine.
// Runs the real Mavis app with no login and no database: every read comes from a built-in
// demo data set (window.MV_DEMO_DATA), every change only lives in this browser tab and is
// gone after a refresh. Nothing is ever sent to the real Mavis database or server.
(function(){
  const D = window.MV_DEMO_DATA || {};
  const DB = {};
  Object.keys(D.tables || {}).forEach(t => { DB[t] = JSON.parse(JSON.stringify(D.tables[t] || [])); });
  const tbl = t => (DB[t] = DB[t] || []);
  const S = v => v == null ? v : (typeof v === 'object' ? JSON.stringify(v) : String(v));
  const uid = () => 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const nextId = rows => {
    const nums = rows.map(r => r.id).filter(x => typeof x === 'number');
    if (nums.length || !rows.length) return (nums.length ? Math.max.apply(null, nums) : 0) + 1;
    return (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : uid();
  };
  const getPath = (row, col) => {
    col = String(col).split('->>')[0].split('->')[0].trim();
    return row[col];
  };
  const cmp = (a, b) => {
    if (a == null && b == null) return 0; if (a == null) return -1; if (b == null) return 1;
    const na = Number(a), nb = Number(b);
    if (typeof a !== 'boolean' && a !== '' && b !== '' && !isNaN(na) && !isNaN(nb) && !/^\d{4}-\d\d-\d\d/.test(String(a))) return na - nb;
    return String(a).localeCompare(String(b));
  };
  const like = (v, pat, ci) => {
    const rx = new RegExp('^' + String(pat).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', ci ? 'i' : '');
    return rx.test(String(v == null ? '' : v));
  };
  const contains = (v, want) => {
    if (Array.isArray(v)) { const w = Array.isArray(want) ? want : [want]; return w.every(x => v.map(S).includes(S(x))); }
    if (v && typeof v === 'object' && want && typeof want === 'object') return Object.keys(want).every(k => S(v[k]) === S(want[k]));
    return S(v) === S(want);
  };
  function test(row, f){
    const v = getPath(row, f.col);
    let ok;
    switch (f.op) {
      case 'eq': ok = S(v) === S(f.val); break;
      case 'neq': ok = S(v) !== S(f.val); break;
      case 'gt': ok = cmp(v, f.val) > 0; break;
      case 'gte': ok = cmp(v, f.val) >= 0; break;
      case 'lt': ok = cmp(v, f.val) < 0; break;
      case 'lte': ok = cmp(v, f.val) <= 0; break;
      case 'in': ok = (f.val || []).map(S).includes(S(v)); break;
      case 'is': ok = f.val === null ? v == null : v === f.val; break;
      case 'like': ok = like(v, f.val, false); break;
      case 'ilike': ok = like(v, f.val, true); break;
      case 'contains': case 'cs': ok = contains(v, f.val); break;
      default: ok = true;
    }
    return f.not ? !ok : ok;
  }
  function parseList(s){ return String(s).replace(/^\(|\)$/g, '').split(',').map(x => x.trim().replace(/^"|"$/g, '')); }
  function orTest(row, expr){
    // e.g. "a.eq.1,b.is.null"
    return String(expr).split(/,(?![^(]*\))/).some(part => {
      const m = part.match(/^([\w>-]+)\.(not\.)?(\w+)\.(.*)$/); if (!m) return true;
      let val = m[4]; if (val === 'null') val = null; else if (m[3] === 'in') val = parseList(val);
      return test(row, { col: m[1], op: m[3], val, not: !!m[2] });
    });
  }
  // A one-off note the first time someone changes something themselves (not on background saves).
  let lastTouch = 0;
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { lastTouch = Date.now(); }, true));
  function demoNote(){ try { if (Date.now() - lastTouch < 4000 && typeof toast === 'function') { toast('Demo only: your changes are not saved'); noted = 1; } } catch (e) {} }
  let noted = 0;

  function Q(table){
    const st = { table, op: 'select', filters: [], ors: [], order: [], lim: null, rng: null, one: false, maybe: false, payload: null, ret: false, head: false, count: null, onConflict: null };
    const b = {
      select(cols, opts){ if (st.op !== 'select') st.ret = true; if (opts && opts.head) st.head = true; if (opts && opts.count) st.count = opts.count; return b; },
      insert(rows){ st.op = 'insert'; st.payload = rows; return b; },
      upsert(rows, o){ st.op = 'upsert'; st.payload = rows; st.onConflict = o && o.onConflict; return b; },
      update(obj){ st.op = 'update'; st.payload = obj; return b; },
      delete(){ st.op = 'delete'; return b; },
      eq(c, v){ st.filters.push({ col: c, op: 'eq', val: v }); return b; },
      neq(c, v){ st.filters.push({ col: c, op: 'neq', val: v }); return b; },
      gt(c, v){ st.filters.push({ col: c, op: 'gt', val: v }); return b; },
      gte(c, v){ st.filters.push({ col: c, op: 'gte', val: v }); return b; },
      lt(c, v){ st.filters.push({ col: c, op: 'lt', val: v }); return b; },
      lte(c, v){ st.filters.push({ col: c, op: 'lte', val: v }); return b; },
      in(c, v){ st.filters.push({ col: c, op: 'in', val: v }); return b; },
      is(c, v){ st.filters.push({ col: c, op: 'is', val: v }); return b; },
      like(c, v){ st.filters.push({ col: c, op: 'like', val: v }); return b; },
      ilike(c, v){ st.filters.push({ col: c, op: 'ilike', val: v }); return b; },
      contains(c, v){ st.filters.push({ col: c, op: 'contains', val: v }); return b; },
      match(o){ Object.keys(o || {}).forEach(k => st.filters.push({ col: k, op: 'eq', val: o[k] })); return b; },
      not(c, op, v){ if (op === 'in' && typeof v === 'string') v = parseList(v); if (v === 'null') v = null; st.filters.push({ col: c, op, val: v, not: true }); return b; },
      filter(c, op, v){ if (op === 'in' && typeof v === 'string') v = parseList(v); st.filters.push({ col: c, op, val: v }); return b; },
      or(expr){ st.ors.push(expr); return b; },
      order(c, o){ st.order.push({ col: c, asc: !(o && o.ascending === false) }); return b; },
      limit(n){ st.lim = n; return b; },
      range(a, z){ st.rng = [a, z]; return b; },
      single(){ st.one = true; return b; },
      maybeSingle(){ st.one = true; st.maybe = true; return b; },
      returns(){ return b; }, abortSignal(){ return b; }, throwOnError(){ return b; }, csv(){ return b; },
      textSearch(){ return b; }, overrideTypes(){ return b; },
      then(res, rej){ return Promise.resolve().then(run).then(res, rej); },
      catch(rej){ return Promise.resolve().then(run).catch(rej); },
      finally(f){ return Promise.resolve().then(run).finally(f); }
    };
    function match(r){ return st.filters.every(f => test(r, f)) && st.ors.every(e => orTest(r, e)); }
    function shape(rows){
      let out = rows.slice();
      st.order.slice().reverse().forEach(o => out.sort((x, y) => (o.asc ? 1 : -1) * cmp(getPath(x, o.col), getPath(y, o.col))));
      if (st.rng) out = out.slice(st.rng[0], st.rng[1] + 1);
      if (st.lim != null) out = out.slice(0, st.lim);
      out = JSON.parse(JSON.stringify(out));
      if (st.one) {
        if (!out.length) return st.maybe ? { data: null, error: null } : { data: null, error: { message: 'No rows', code: 'PGRST116' } };
        return { data: out[0], error: null };
      }
      return { data: st.head ? null : out, error: null, count: st.count ? rows.length : null };
    }
    function stamp(r){
      const rows = tbl(st.table);
      if (r.id == null) r.id = nextId(rows);
      if (!('created_at' in r)) r.created_at = new Date().toISOString();
      if (D.companyId && !('company_id' in r) && rows.length && 'company_id' in rows[0]) r.company_id = D.companyId;
      return r;
    }
    function run(){
      const rows = tbl(st.table);
      if (st.op === 'select') return shape(rows.filter(match));
      if (!noted) setTimeout(demoNote, 50);
      if (st.op === 'insert' || st.op === 'upsert') {
        const list = (Array.isArray(st.payload) ? st.payload : [st.payload]).map(x => Object.assign({}, x));
        const done = list.map(r => {
          if (st.op === 'upsert') {
            const keys = st.onConflict ? String(st.onConflict).split(',').map(s => s.trim()) : ['id'];
            const hit = rows.find(x => keys.every(k => r[k] != null && S(x[k]) === S(r[k])));
            if (hit) { Object.assign(hit, r); return hit; }
          }
          const nr = stamp(r); rows.push(nr); return nr;
        });
        return st.ret ? shape(done) : { data: null, error: null };
      }
      if (st.op === 'update') {
        const hit = rows.filter(match); hit.forEach(r => Object.assign(r, st.payload));
        return st.ret ? shape(hit) : { data: null, error: null };
      }
      if (st.op === 'delete') {
        const hit = rows.filter(match); DB[st.table] = rows.filter(r => !hit.includes(r));
        return st.ret ? shape(hit) : { data: null, error: null };
      }
      return { data: null, error: null };
    }
    return b;
  }

  const me = D.me || {};
  const session = { access_token: 'demo', refresh_token: 'demo', user: { id: me.user_id || 'demo-user', user_metadata: { pw: 1 } } };
  const chan = () => { const c = { on(){ return c; }, subscribe(cb){ try { cb && cb('SUBSCRIBED'); } catch (e) {} return c; }, unsubscribe(){ return Promise.resolve('ok'); }, send(){ return Promise.resolve('ok'); }, track(){ return Promise.resolve('ok'); }, presenceState(){ return {}; } }; return c; };
  const rpcs = {
    chat_direct: a => { // open (or make) the 1:1 thread between me and someone else
      const other = a && a.other; const th = tbl('chat_threads'), mem = tbl('chat_members');
      const found = th.find(t => t.kind === 'direct' && mem.some(m => m.thread_id === t.id && m.profile_id === other) && mem.some(m => m.thread_id === t.id && m.profile_id === me.id));
      if (found) return found.id;
      const id = uid(); th.push({ id, kind: 'direct', name: null, company_id: D.companyId, created_at: new Date().toISOString() });
      mem.push({ thread_id: id, profile_id: me.id }, { thread_id: id, profile_id: other }); return id;
    },
    analytics_pin_check: a => String(a && (a.pin || a.p)) === String(D.analyticsPin || '1111'),
    analytics_pin_is_set: () => true,
    req_handler_ids: () => []
  };
  window.MV_DEMO_SB = {
    from: t => Q(t),
    rpc: (name, args) => {
      const fn = rpcs[name];
      const p = Promise.resolve().then(() => ({ data: fn ? fn(args || {}) : null, error: null }));
      return { then: (a, b) => p.then(a, b), catch: c => p.catch(c), finally: f => p.finally(f), single(){ return this; } };
    },
    auth: {
      getSession: async () => ({ data: { session }, error: null }),
      getUser: async () => ({ data: { user: session.user }, error: null }),
      setSession: async () => ({ data: { session }, error: null }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe(){} } } }),
      refreshSession: async () => ({ data: { session }, error: null })
    },
    storage: { from: () => ({
      upload: async (path, file) => { try { (window.__mvDemoFiles = window.__mvDemoFiles || {})[path] = URL.createObjectURL(file); } catch (e) {} return { data: { path }, error: null }; },
      remove: async () => ({ data: [], error: null }),
      createSignedUrl: async path => ({ data: { signedUrl: (window.__mvDemoFiles || {})[path] || path }, error: null }),
      createSignedUrls: async paths => ({ data: (paths || []).map(p => ({ path: p, signedUrl: (window.__mvDemoFiles || {})[p] || p })), error: null }),
      getPublicUrl: path => ({ data: { publicUrl: (window.__mvDemoFiles || {})[path] || path } }),
      list: async () => ({ data: [], error: null }),
      download: async () => ({ data: null, error: { message: 'demo' } })
    }) },
    channel: () => chan(),
    removeChannel: () => Promise.resolve('ok'),
    removeAllChannels: () => Promise.resolve([])
  };

  // The app's own server calls (/api/...) are answered here too - nothing leaves the page.
  const realFetch = window.fetch.bind(window);
  const J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'Content-Type': 'application/json' } });
  window.fetch = function(u, opts){
    const url = typeof u === 'string' ? u : (u && u.url) || '';
    const own = !/^https?:\/\//.test(url) || url.indexOf(location.origin + '/') === 0;   // only this site's own /api, never other websites
    const path = url.replace(/^https?:\/\/[^/]+/, '');
    if (own && /^\/api\//.test(path)) {
      if (/^\/api\/login/.test(path)) return Promise.resolve(J({ ok: true, ready: true }));
      if (/^\/api\/people/.test(path)) return Promise.resolve(J({ ok: true, people: tbl('profiles') }));
      if (/^\/api\/(owner|setup|account)/.test(path)) return Promise.resolve(J({ ok: false, message: 'This is a demo, so settings are locked.' }, 403));
      return Promise.resolve(J({ ok: false, demo: true }));
    }
    if (/supabase\.co\//.test(url)) return Promise.resolve(new Response('', { status: 404 }));
    if (own && /^\/sw\.js/.test(path)) return Promise.resolve(new Response('', { status: 404 }));
    return realFetch(u, opts);
  };
  // No service worker, no push notifications in the demo.
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('demo')); } catch (e) {}
  try { if (window.Notification) Object.defineProperty(window.Notification, 'permission', { get: () => 'denied' }); } catch (e) {}
  window.MV_DEMO = true;
})();

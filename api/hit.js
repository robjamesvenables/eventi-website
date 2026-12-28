// Tiny visit counter for private pages (proposal, demo sites).
// Stores page, country, city and a short device type in public.page_visits (RLS on, no policies -
// only the service key can write/read). No cookies, no IP stored.
// Falls back to the app's public (publishable) key: page_visits has an insert-only policy for anon, so it can add rows but never read them.
const URL_ = (process.env.MAVIS_SUPABASE_URL || 'https://qjxcpmkiyfrukxicdwkl.supabase.co').replace(/\/+$/, '');
const SERVICE = process.env.MAVIS_SUPABASE_SERVICE_KEY || '';
const KEY = SERVICE || 'sb_publishable_bHRgdmEZPalEJSMBBr8prQ_Qhu_h1X9';
function hdr(){ const o = { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }; if (SERVICE) o.Authorization = 'Bearer ' + SERVICE; return o; }

function device(ua){
  ua = String(ua || '');
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (/Mobi|iPhone|Android/i.test(ua)) return 'phone';
  return 'computer';
}


// Telegram alert to Rob's phone for every demo visit - sent via the app (app.getmavis.co), where the bot key lives.
// Rob's own phone/laptop is skipped once he opens /api/hit?me=1 (sets a "me" cookie for a year).
async function tg(row, h){
  if (/(^|;\s*)mavis_me=1/.test(String(h.cookie || ''))) return;
  const u = 'https://app.getmavis.co/api/gp?a=walert&p=' + encodeURIComponent(row.page) + '&city=' + encodeURIComponent(row.city) + '&cc=' + encodeURIComponent(row.country) + '&d=' + encodeURIComponent(row.device);
  const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 3000);
  try { await fetch(u, { signal: ac.signal }); } catch (e) {}
  clearTimeout(tm);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET' && req.query && req.query.me === '1') {   // mark this phone/laptop as Rob's: no alerts for my own visits
    res.setHeader('Set-Cookie', 'mavis_me=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.status(200).end('Done - visits from this browser will not send you alerts.'); return;
  }
  if (req.method === 'GET' && req.query && req.query.check === '1') {
    const out = { url: !!URL_, key: !!KEY, project: URL_ ? URL_.replace(/^https?:\/\//, '').split('.')[0] : '' };
    if (URL_ && KEY) {
      try {
        const r = await fetch(URL_ + '/rest/v1/page_visits', { method: 'POST', headers: hdr(), body: JSON.stringify({ page: 'test (check)', country: String(req.headers['x-vercel-ip-country'] || ''), city: '', device: 'check' }) });
        out.save = r.status; if (!r.ok) out.why = (await r.text()).slice(0, 200);
      } catch (e) { out.save = 'error'; out.why = String(e).slice(0, 200); }
    }
    res.setHeader('Content-Type', 'application/json'); res.status(200).end(JSON.stringify(out)); return;
  }
  if (req.method !== 'POST' || !URL_ || !KEY) { res.status(204).end(); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const page = String((body && body.p) || '').slice(0, 80);
  if (!page) { res.status(204).end(); return; }
  const h = req.headers;
  const ua = String(h['user-agent'] || '');
  if (/bot|crawl|spider|preview|facebookexternalhit|WhatsApp|Slack|Telegram|HeadlessChrome|Playwright/i.test(ua)) { res.status(204).end(); return; }
  let city = String(h['x-vercel-ip-city'] || '');
  try { city = decodeURIComponent(city); } catch (e) {}
  // ?for=greg on the link the visitor opened -> "BASK website demo · Greg" in HQ (from the page address the browser sends along)
  let who = '';
  try { who = (new URL(String(h.referer || h.referrer || ''))).searchParams.get('for') || ''; } catch (e) {}
  who = who.replace(/[^A-Za-z0-9 _-]/g, '').trim().slice(0, 24);
  if (who) who = who.charAt(0).toUpperCase() + who.slice(1);
  const row = {
    page: who ? (page + ' · for ' + who).slice(0, 110) : page,
    country: String(h['x-vercel-ip-country'] || '').slice(0, 4),
    city: city.slice(0, 60),
    device: device(ua)
  };
  try {
    await fetch(URL_ + '/rest/v1/page_visits', {
      method: 'POST',
      headers: hdr(),
      body: JSON.stringify(row)
    });
  } catch (e) {}
  await tg(row, h);
  res.status(204).end();
};

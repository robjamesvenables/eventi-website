// Tiny visit counter for private pages (proposal, demo sites).
// Stores page, country, city and a short device type in public.page_visits (RLS on, no policies -
// only the service key can write/read). No cookies, no IP stored.
const URL_ = (process.env.MAVIS_SUPABASE_URL || '').replace(/\/+$/, '');
const KEY = process.env.MAVIS_SUPABASE_SERVICE_KEY || '';

function device(ua){
  ua = String(ua || '');
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (/Mobi|iPhone|Android/i.test(ua)) return 'phone';
  return 'computer';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !URL_ || !KEY) { res.status(204).end(); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const page = String((body && body.p) || '').slice(0, 80);
  if (!page) { res.status(204).end(); return; }
  const h = req.headers;
  const ua = String(h['user-agent'] || '');
  if (/bot|crawl|spider|preview|facebookexternalhit|WhatsApp|Slack|Telegram/i.test(ua)) { res.status(204).end(); return; }
  let city = String(h['x-vercel-ip-city'] || '');
  try { city = decodeURIComponent(city); } catch (e) {}
  const row = {
    page,
    country: String(h['x-vercel-ip-country'] || '').slice(0, 4),
    city: city.slice(0, 60),
    device: device(ua)
  };
  try {
    await fetch(URL_ + '/rest/v1/page_visits', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row)
    });
  } catch (e) {}
  res.status(204).end();
};

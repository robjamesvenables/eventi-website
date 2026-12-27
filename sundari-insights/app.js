/* Mavis Intelligence — demo. All numbers are made up but consistent with each other. */
(function(){
'use strict';
var IMG = 'https://app.getmavis.co/demo-guest/';
function rng(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var $ = function(id){ return document.getElementById(id); };
var MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var TODAY = new Date(); TODAY.setHours(12,0,0,0);
function addD(d, n){ var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function dk(d){ return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate(); }
function rp(n, d){ var a = Math.abs(n), s = n < 0 ? '-' : '';
  if (a >= 1e9) return s + (a/1e9).toFixed(a >= 1e11 ? 0 : 1) + 'B';
  if (a >= 1e6) return s + (a/1e6).toFixed(d != null ? d : (a >= 1e8 ? 0 : a >= 1e7 ? 1 : 2)).replace(/\.0+$/,'') + 'M';
  if (a >= 1e3) return s + Math.round(a/1e3) + 'k';
  return s + Math.round(a); }
function lc(n){ return /^[A-Z][a-z]/.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : n; }
function num(n){ return Math.round(n).toLocaleString('en-US'); }
function pct(a, b){ return b ? (a - b) / b * 100 : 0; }
function chg(p, suffix){ var u = p >= 0; return '<span class="' + (u ? 'up' : 'dn') + '">' + (u ? '↑ ' : '↓ ') + Math.abs(p).toFixed(0) + '%</span>' + (suffix ? ' ' + suffix : ''); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }


/* Mavis icons (same weather set as the Mavis app forecast) */
function wxIcon(k, size){ var s2 = size || 40;
  var sun = '<circle cx="12" cy="12" r="5" fill="#FCD34D"/>', cloud = '<path d="M17.5 19H9a5 5 0 1 1 4.8-6.4h1.7a3.2 3.2 0 1 1 0 6.4Z" fill="#CBD5E1"/>', dark = '<path d="M17.5 17H9a5 5 0 1 1 4.8-6.4h1.7a3.2 3.2 0 1 1 0 6.4Z" fill="#94A3B8"/>', drops = '<path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2" stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round"/>';
  var body = k === 'sun' ? sun : k === 'part' ? '<circle cx="9" cy="10" r="4" fill="#FCD34D"/>' + cloud : k === 'cloud' ? cloud : dark + drops;
  return '<svg width="' + s2 + '" height="' + s2 + '" viewBox="0 0 24 24" style="display:inline-block;vertical-align:middle">' + body + '</svg>'; }
function ic(path, col, size){ return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="' + (col || 'currentColor') + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-3px">' + path + '</svg>'; }
var IC = {cake:'<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 12V8M12 5.5v.01"/>', plate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>', link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};

/* ---------------- venues ---------------- */
var V = {
 a: {id:'a', name:'Sundari Wellness', area:'Seminyak', short:'SW', col:'#1E3A5F', grad:'#1E3A5F', base:88, spend:860000, rating:4.9, reviews:7700, newRev:120, unrep:2, members:420, food:.78, photo:''},
 b: {id:'b', name:'Suenyo Eco Retreat', area:'Tabanan', short:'SE', col:'#2E7D6B', grad:'#2E7D6B', base:0, spend:0, rating:4.9, reviews:210, newRev:6, unrep:0, members:0, food:0, photo:''},
 c: {id:'c', name:'Villa Navaho', area:'Bumbak', short:'VN', col:'#B08A3E', grad:'#B08A3E', base:0, spend:0, rating:4.9, reviews:95, newRev:3, unrep:1, members:0, food:0, photo:''}
};
var VIDS = ['a'], ALL = ['a','b','c'], STAYS = {b:1, c:1};
var JAVA = {};

/* treatments: [name, section, sold per month, price (k), therapist pay + products %, -, photo] · real Sundari prices */
var MENU = {
 a: [['Traditional Balinese Massage','Treatments',520,650,30,'k','p-sun-ig-massage'],['Deep Muscle Healing Massage','Treatments',260,650,32,'k','p-sun-ig-leg'],['SUNDARI Bamboo Massage','Treatments',150,750,31,'k','p-sun-bamboo'],
     ['Hot Lava Stone Massage','Treatments',170,800,33,'k','p-sun-massage'],['Dry Recovery Massage','Treatments',90,550,34,'r',''],['Detox Flow Massage','Treatments',40,850,30,'p',''],
     ['Tension Relief Therapy','Treatments',110,700,32,'k',''],['Foot Reflexology','Treatments',380,350,38,'r','p-sun-reflex'],
     ['Signature Body Polish','Treatments',70,600,36,'k','p-sun-ig-scrub'],['Botanical Body Polish','Treatments',30,450,40,'t',''],['Volcanic Body Mask','Treatments',22,450,41,'t',''],['Organic Aloe Vera Body Wrap','Treatments',35,600,38,'p','p-sun-ig-green'],
     ['SUNDARI Deep Hydration Facial','Treatments',140,800,34,'k','p-sun-ig-wand'],['Collagen Induction Therapy','Treatments',35,1200,36,'p',''],['Oxygen Facial with Stem Cell Technology','Treatments',30,1100,37,'p',''],['Anti-Aging Diamond Microdermabrasion','Treatments',18,1400,38,'p',''],
     ['Sundari Manicure','Treatments',160,300,42,'r','p-sun-hands'],['Sundari Pedicure','Treatments',170,380,42,'r','p-sun-pedi'],
     ['SUNDARI Shakti Ritual','Rituals',75,1600,30,'k','p-sun-kaya'],['SUNDARI Kayasiddhi Ritual','Rituals',55,1350,31,'k',''],['SUNDARI Chitta Suddhi Ritual','Rituals',20,2300,30,'p',''],
     ['SUNDARI Bhakti Couple Ritual for Two','Rituals',40,3700,29,'k','p-sun-couples'],['SUNDARI Sun Recovery Ritual','Rituals',45,1250,33,'k',''],['SUNDARI Travel Recovery Ritual','Rituals',60,1350,32,'k','p-sun-travel'],
     ['SUNDARI Punyata Men\u2019s Ritual','Rituals',14,1300,34,'t',''],['Thermal Reset Ritual','Rituals',120,500,22,'k','p-sun-ig-sauna'],['Romantic Flower Bath','Rituals',45,1000,28,'k','p-sun-bath'],
     ['Herbal Detox Bath','Rituals',18,750,30,'t','p-sun-ig-bath'],['Botanical Milk Bath','Rituals',16,750,31,'t',''],
     ['Amala Ritual (3 hours)','Rituals',38,1700,34,'k',''],['Lakshmana Ritual (4 hours)','Rituals',30,2100,33,'k',''],['Sundari Experience (5 hours)','Rituals',14,2500,33,'p','']]
};
// what guests book next: [booked, then booked within 30 days, %] · from Mavis Bookings
var PAIRS = {a:[['Traditional Balinese Massage','Foot Reflexology',36],['Thermal Reset Ritual','Hot Lava Stone Massage',29],['SUNDARI Deep Hydration Facial','Signature Body Polish',24]]};
var ACT = {k:['Keep','Sells a lot and makes good money','#2DB3A6'], p:['Push','Makes good money, but doesn\'t sell much','#E0B252'], r:['Raise price','Sells loads, but makes little per treatment','#8FA6C2'], t:['Rethink','Doesn\'t sell, doesn\'t make much','#E5765F']};

/* ---------------- daily history (2 years) ---------------- */
var SEAS = [.9,.78,.74,.8,.86,.94,1.1,1.14,.96,.88,.82,1.08];   // Bali tourism: Jul-Aug and December busiest, Feb-Mar quietest
var DOW = [1.12,.84,.86,.9,.96,1.12,1.22];   // Sun..Sat: weekends busiest
// Demo: this week's Thursday (Mon-Sun week) spikes, as the same week did on the same week in each of the last 3 years (something happens that week)
var SPK = {}; (function(){ var t = addD(TODAY, 3 - (TODAY.getDay() + 6) % 7); SPK[t.toDateString()] = 1; for (var n = 1; n <= 3; n++){ var x = new Date(t.getFullYear() - n, t.getMonth(), t.getDate(), 12), df = (4 - x.getDay() + 7) % 7; if (df > 3) df -= 7; SPK[addD(x, df).toDateString()] = 1; } })();
function spk(d){ return 1; }   // no spike weeks for the venues
// Australian school holidays start mid-December every year, so past years were busier from then
function sch(d){ return 1; }
function hol(d){ var m = d.getMonth(), x = d.getDate();
  if (m === 11) { if (x === 31) return .85; if (x === 24) return 1.12; if (x === 25) return 1.15; if (x >= 20) return 1.15; }
  if (m === 0 && x === 1) return 1.05; return 1; }   // spa: busy over the Christmas holidays
var H = {}; // H[v] = [{d, cov, tk, food}]
VIDS.forEach(function(id, vi){
  var v = V[id], r = rng(91 + vi * 17), out = [];
  for (var i = 730; i >= 1; i--) {
    var d = addD(TODAY, -i), ago = i / 365;
    var cov = v.base * SEAS[d.getMonth()] * DOW[d.getDay()] * hol(d) * sch(d) * spk(d) / (1 + .12 * ago) * (1 + (r() - .5) * .22);
    var sp = v.spend * (d.getMonth() === 11 ? 1.05 : 1) / (1 + .04 * ago) * (1 + (r() - .5) * .1);
    out.push({d:d, cov:Math.round(cov), tk:Math.round(cov) * sp, food:v.food + (r() - .5) * .04});
  }
  var r3 = rng(500 + vi * 13), old = [];
  for (i = 1120; i >= 731; i--) { d = addD(TODAY, -i); ago = i / 365;
    cov = v.base * SEAS[d.getMonth()] * DOW[d.getDay()] * hol(d) * sch(d) * spk(d) / (1 + .12 * ago) * (1 + (r3() - .5) * .22); sp = v.spend * (d.getMonth() === 11 ? 1.05 : 1) / (1 + .04 * ago) * (1 + (r3() - .5) * .1);
    old.push({d:d, cov:Math.round(cov), tk:Math.round(cov) * sp, food:v.food + (r3() - .5) * .04}); }
  H[id] = old.concat(out);
});
function monthLY(id, y, m){ var t = 0; H[id].forEach(function(x){ if (x.d.getFullYear() === y - 1 && x.d.getMonth() === m) t += x.tk; }); return t; }
// Forecast, the same way as Mavis Team: the average of the same day over the last 3 years
// (nearest same weekday; fixed-date holidays like Christmas and New Year's Eve use the same date). No growth added.
var FCM = {};
function fcMap(id){ if (!FCM[id]){ FCM[id] = {}; FCM[id].tk = {}; H[id].forEach(function(x){ FCM[id][x.d.toDateString()] = x.cov; FCM[id].tk[x.d.toDateString()] = x.tk; }); } return FCM[id]; }
function fcPast(id, d){ var m = fcMap(id), cv = [], tk = [], ys = [];
  for (var n = 1; n <= 3; n++){ var t = new Date(d.getFullYear() - n, d.getMonth(), d.getDate(), 12);
    if (hol(d) === 1){ var df = (d.getDay() - t.getDay() + 7) % 7; if (df > 3) df -= 7; t = addD(t, df); }
    var k2 = t.toDateString(); if (m[k2] != null){ cv.push(m[k2]); tk.push(m.tk[k2]); ys.unshift(t.getFullYear()); } }
  var av = function(a){ return a.length ? a.reduce(function(x, y){ return x + y; }, 0) / a.length : null; };
  return {cov:cv.length ? Math.round(av(cv)) : null, tk:av(tk), years:ys, vals:cv}; }
function forecastDay(id, d){ var p = fcPast(id, d); return p.cov != null ? p.cov : Math.round(V[id].base * SEAS[d.getMonth()] * DOW[d.getDay()] * hol(d)); }
// Example weather for the wet season (live in the real app)
var GEO = {'Tabanan':[-8.540, 115.125], 'Bumbak':[-8.655, 115.160], 'Pererenan':[-8.645, 115.125], 'Kerobokan':[-8.660, 115.150], 'Renon':[-8.675, 115.233], 'Semarang':[-6.990, 110.420], 'Purwokerto':[-7.424, 109.239], 'Gili Meno':[-8.350, 116.057], 'Canggu':[-8.650, 115.138], 'Uluwatu':[-8.815, 115.088], 'Seminyak':[-8.690, 115.165], 'Petitenget':[-8.678, 115.153], 'Sanur':[-8.693, 115.262]};
var LIVE = {};
function wmo(c){ return c <= 1 ? 'sun' : c === 2 ? 'part' : c <= 48 ? 'cloud' : 'rain'; }
function wmoTxt(c, night){ return c <= 1 ? (night ? 'Clear' : 'Sunny') : c === 2 ? 'Partly cloudy' : c === 3 ? 'Cloudy' : c <= 48 ? 'Misty' : c >= 95 ? 'Thunderstorms' : c >= 80 ? 'Showers' : 'Rain'; }
function isoD(d){ return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function wxLoad(area){ if (!GEO[area] || LIVE[area]) return; LIVE[area] = {loading:true};
  var key = 'mvwx:' + area; try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.at < 30 * 60000){ LIVE[area] = c.d; return; } } catch(e){}
  var g = GEO[area];
  fetch('https://api.open-meteo.com/v1/forecast?latitude=' + g[0] + '&longitude=' + g[1] + '&current=temperature_2m,weather_code,is_day,wind_speed_10m&daily=weather_code,temperature_2m_max,precipitation_sum,precipitation_probability_max,sunrise,sunset&past_days=7&forecast_days=8&timezone=Asia%2FMakassar')
    .then(function(r){ return r.json(); }).then(function(j){ if (!j || !j.daily) throw 0; var D = {}, dl = j.daily;
      dl.time.forEach(function(t, k){ D[t] = {c:dl.weather_code[k], t:Math.round(dl.temperature_2m_max[k]), mm:Math.round(dl.precipitation_sum[k] || 0), pp:dl.precipitation_probability_max[k], sr:(dl.sunrise[k] || '').slice(11, 16), ss:(dl.sunset[k] || '').slice(11, 16)}; });
      var d = {days:D, cur:j.current ? {t:Math.round(j.current.temperature_2m), c:j.current.weather_code, day:j.current.is_day === 1, wind:Math.round(j.current.wind_speed_10m)} : null};
      LIVE[area] = d; try { localStorage.setItem(key, JSON.stringify({at:Date.now(), d:d})); } catch(e){}
      if (S.tab === 'forecast') render(); })
    .catch(function(){ LIVE[area] = {failed:true}; if (S.tab === 'forecast') render(); }); }
function fcWx(d, area){ var L = LIVE[area], x = L && L.days && L.days[isoD(d)];
  if (!x) return {none:true, k:'cloud', t:'', wet:false, mm:0};
  return {k:wmo(x.c), c:x.c, t:x.t, wet:x.mm >= 1, mm:x.mm, pp:x.pp, sr:x.sr, ss:x.ss}; }
(function(){ var s = document.createElement('style'); s.textContent = '.fqh.sky-day{background:linear-gradient(160deg,#1F78B4 0%,#3F95CF 55%,#79BDE6 100%)}.fqh.sky-cloud{background:linear-gradient(160deg,#465C73 0%,#6F869C 100%)}.fqh.sky-rain{background:linear-gradient(160deg,#2C3A4A 0%,#506276 100%)}.fqh.sky-night{background:linear-gradient(160deg,#0B1530 0%,#1B2B55 60%,#2E3B73 100%)}'
  + '.fqh.sky-day .fqglow{display:block;position:absolute;right:24%;top:-80px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,232,140,.95) 0,rgba(252,211,77,.5) 38%,rgba(252,211,77,0) 70%);pointer-events:none}'
  + '.fqh.sky-night .fqglow{display:block;position:absolute;inset:0;pointer-events:none;opacity:.8;background-image:radial-gradient(1.6px 1.6px at 12% 22%,#fff,transparent),radial-gradient(1.2px 1.2px at 34% 12%,#fff,transparent),radial-gradient(1.6px 1.6px at 58% 26%,#fff,transparent),radial-gradient(1.2px 1.2px at 47% 78%,#fff,transparent),radial-gradient(1.6px 1.6px at 66% 64%,#fff,transparent),radial-gradient(1.2px 1.2px at 22% 84%,#fff,transparent),radial-gradient(1.2px 1.2px at 88% 12%,#fff,transparent)}'
  + '.fqh>div:not(.fqglow){position:relative;z-index:1}.fqh .fqw2{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.22)}.fqh .fqw2 .row div{background:rgba(255,255,255,.16)}.wxlive{font-size:11px;font-weight:700;color:#B9F6DD;letter-spacing:.3px}'
  + '.day .wx svg{width:46px!important;height:46px!important}.day .rn{min-height:14px}@media(max-width:860px){.fqh.sky-day .fqglow{right:-70px;top:-100px}}';
  document.head.appendChild(s); })();

/* ---------------- state ---------------- */
var S = { v:'a', tab:'overview', range:'m', dish:'Treatments', guestList:null, q:'', sel:null };
var RANGE = {w:{n:7, lbl:'7 days', name:'7 days'}, m:{n:30, lbl:'30 days', name:'30 days'}, y:{n:365, lbl:'12 months', name:'12 months'}};
function per(id, n, off){ var h = H[id], e = h.length - (off || 0), s = Math.max(0, e - n), cov = 0, tk = 0, food = 0;
  for (var i = s; i < e; i++){ cov += h[i].cov; tk += h[i].tk; food += h[i].tk * h[i].food; } return {cov:cov, tk:tk, avg:tk / (cov || 1), food:food}; }
// Came back: of the members who came in, how many had been before
function cameBack(id, a, b){ var x = (G[id] || []).filter(function(g){ return g.last >= a && g.last < b; }); return x.length ? Math.round(x.filter(function(g){ return g.v > 1; }).length / x.length * 100) : 0; }
function stats(id){ var n = RANGE[S.range].n, c = per(id, n), p = per(id, n, n), ly = per(id, n, 364); // same days last year, lined up by weekday (like Sales)
  var mult = n / 30;
  return {c:c, p:p, ly:ly, back: cameBack(id, 0, n), backCh: cameBack(id, 0, n) - cameBack(id, n, 2 * n),
    newM: Math.round(V[id].members * (1 - Math.pow(1 - .084, mult))), mult:mult}; } // new members can never be more than all members

/* ---------------- guests ---------------- */
var FIRST = ['Sarah','James','Kenji','Anna','Rizky','Mia','Tom','Daniel','Putri','Marco','Lena','Hiroshi','Chloe','Wayan','Olivia','Raj','Emma','Ben','Sinta','Lucas','Jiwoo','Minjun','Grace','Oliver','Aisha','Ethan','Sophie','Jack','Hannah','Liam','Yuki','Dewi','Noah','Ava','Seo-yeon','Ryan','Zoe','Arjun','Isla','Max','Nadia','Leo','Freya','Kai','Ruby','Hugo','Mei','Sam','Lily','Dimas'];
var LAST = 'KMTLPDWRANBSCHFGJY';
var COUNTRY = [['Australia',30,['Sydney','Melbourne','Perth','Brisbane']],['Indonesia',22,['Jakarta','Bali','Surabaya']],['South Korea',12,['Seoul','Busan']],['Singapore',9,['Singapore']],['UK',7,['London','Manchester']],['Japan',6,['Tokyo','Osaka']],['Other',14,['Amsterdam','Berlin','Paris','Mumbai','New York','Shanghai']]];
var SRC = [['Instagram',34,'#8E3E8C',1.21],['Google',28,'#2F7D4F',1.62],['Walk-in',18,'#5B6573',1.30],['Friend',12,'#C4973B',1.55],['Website',5,'#33506F',1.47],['Booking',3,'#B3412F',1.44]];
var CCOL = ['#0D9488','#C4973B','#33506F','#8E3E8C','#2F7D4F','#B3412F','#9AA6B5'];
var AVC = ['#8E3E8C','#33506F','#2F7D4F','#B3412F','#C4973B','#0D9488','#5B6573'];
function pick(r, arr){ var t = 0, x; arr.forEach(function(a){ t += a[1]; }); x = r() * t; for (var i = 0; i < arr.length; i++){ x -= arr[i][1]; if (x <= 0) return arr[i]; } return arr[0]; }
var G = {};
VIDS.forEach(function(id, vi){
  var r = rng(7 + vi * 101), v = V[id], foods = MENU[id].filter(function(m){ return m[1] === 'Treatments'; }), drinks = MENU[id].filter(function(m){ return m[1] === 'Rituals'; }), out = [];
  for (var i = 0; i < v.members; i++){
    var c = pick(r, COUNTRY), visits = r() < .25 ? 1 : 1 + Math.floor(Math.pow(r(), 1.8) * 15), party = 1;
    var last = Math.floor(Math.pow(r(), 1.6) * 140), src = pick(r, SRC);
    var vs = v.spend * 1.6 * (.75 + r() * .5) * (src[0] === 'Google' ? 1.15 : src[0] === 'Instagram' ? .9 : 1);
    var f = foods[Math.floor(r() * Math.min(foods.length, 6))], dr = drinks[Math.floor(r() * drinks.length)];
    var bd = r() < 7 / 365 ? Math.floor(r() * 7) : null;
    out.push({i:i, n:FIRST[(i + vi * 7) % FIRST.length] + ' ' + LAST[Math.floor(r() * LAST.length)] + '.', country:c[0], city:c[2][Math.floor(r() * c[2].length)],
      v:visits, party:party, spent:vs * visits, last:last, src:src[0], love:f[0], drink:dr[0], bd:bd,
      since:MN[(TODAY.getMonth() + 12 - Math.min(11, Math.floor(visits * 1.3 + r() * 3))) % 12],
      note:[ 'Prefers morning treatments','Always asks for the same therapist','Comes with a friend','Couples room only','Comes every Bali trip','Evening massage after work','Books on WhatsApp','First time at Sundari','Likes firm pressure','Buys gift vouchers for friends' ][Math.floor(r() * 10)]});
  }
  out.forEach(function(g){ g.vip = g.v >= 10; }); // demo: the VIP level is set by the team in membership
  out[0].n = id === 'a' ? 'Sarah K.' : out[0].n; out.forEach(function(g, i){ if (i && g.n === out[0].n) g.n = g.n.split(' ')[0] + ' W.'; }); out[0].bd = 5; out[0].last = 3; out[0].v = 6; out[0].spent = 9.4e6 * (v.spend / 1380000); out[0].country = 'Australia'; out[0].city = 'Sydney'; out[0].src = 'Instagram';
  out[1].n = id === 'a' ? 'James M.' : out[1].n; out[1].v = {a:14, b:12, c:11, d:12, e:13, f:10, g:11}[id] || 14; out[1].spent = 31.2e6 * (v.spend / 1380000); out[1].last = {a:1, b:2, c:4, d:3, e:1, f:5, g:2}[id] || 1; out[1].bd = null;
  G[id] = out;
});
function gTag(g, sh){
  if (g.bd !== null) return '<span class="tg t-bd">' + (sh ? 'Birthday' : 'Birthday ' + dayName(g.bd)) + '</span>';
  if (g.vip) return '<span class="tg t-vip">VIP</span>';
  if (g.v >= 2 && g.last >= 60) return '<span class="tg t-slip">Slipping</span>';
  if (g.v === 1) return '<span class="tg t-new">' + (g.last > 14 ? 'Came once' : 'New') + '</span>';
  return '<span class="tg t-reg">Regular</span>'; }
function dayName(o){ return o === 0 ? 'Today' : o === 1 ? 'Tomorrow' : DN[addD(TODAY, o).getDay()]; }
function ago(d){ return d === 0 ? 'Today' : d === 1 ? 'Yesterday' : d < 7 ? d + ' days ago' : d < 14 ? '1 week ago' : d < 60 ? Math.round(d / 7) + ' weeks ago' : d + ' days ago'; }
function ini(n){ return n.replace(/[^A-Za-z -]/g,'').split(/[ -]/).filter(Boolean).map(function(x){ return x[0]; }).join('').slice(0,2).toUpperCase(); }
function dshort(o){ var d = addD(TODAY, o); return d.getDate() + ' ' + MN[d.getMonth()]; }
function gPhone(g){ var cc = {Australia:'+61 4', Indonesia:'+62 81', UK:'+44 7', Singapore:'+65 9', Japan:'+81 90', 'South Korea':'+82 10'}[g.country] || '+1 4', d = String(10000000 + (g.i * 7919) % 89999999); return cc + d.slice(1, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(5, 8); }
function bigT(id){ return Math.max(5e6, Math.round(25e6 * (V[id].spend / 1380000) / 5e6) * 5e6); }
function lists(id){ var n = function(f){ return G[id].filter(f).length; }, F = [function(g){ return g.bd !== null; }, function(g){ return g.v >= 2 && g.last >= 60; }, function(g){ return g.v === 1 && g.last > 14; }, function(g){ return g.spent >= bigT(id); }];
  return [['bd', ic(IC.cake, '#7D3478', 18) + ' ' + n(F[0]), 'Birthdays this week', F[0]],
    ['slip', num(n(F[1])), "Haven't booked in 60 days", F[1]],
    ['once', num(n(F[2])), 'One treatment, never back', F[2]],
    ['big', num(n(F[3])), 'Big spenders (' + rp(bigT(id)) + '+)', F[3]]]; }

/* ---------------- menu maths ---------------- */
function menuRows(id, sec){ var mult = RANGE[S.range].n / 30;
  return MENU[id].filter(function(m){ return !sec || sec === 'All' || m[1] === sec; }).map(function(m){
    var sold = Math.max(1, Math.round(m[2] * mult)), price = m[3] * 1000, margin = 100 - m[4];
    return {n:m[0], sec:m[1], sold:sold, price:price, margin:margin, profit:sold * price * margin / 100, act:menuAct(id, m), ph:m[6]}; }); }
// The rule: compare each item with the middle of its own section (group with group, private with private).
// Sells at or above the middle and margin at or above the middle = Keep; good margin, sells less = Push; sells a lot, low margin = Raise price; below on both = Take off.
function menuAct(id, m){ var sec = MENU[id].filter(function(x){ return x[1] === m[1]; }), mid = function(a){ a = a.slice().sort(function(x, y){ return x - y; }); var k = a.length >> 1; return a.length % 2 ? a[k] : (a[k - 1] + a[k]) / 2; };
  var ms = mid(sec.map(function(x){ return x[2] * x[3]; })), mm = mid(sec.map(function(x){ return 100 - x[4]; })), hiS = m[2] * m[3] >= ms,   // venues: sells = what it brings in, so a 10-pack counts for its size
    hiM = 100 - m[4] >= mm;
  return hiS && hiM ? 'k' : hiM ? 'p' : hiS ? 'r' : 't'; }
function phImg(p, cls){ return p ? '<img class="ph' + (cls ? ' ' + cls : '') + '" src="' + (p.charAt(0) === '/' ? '' : IMG) + p + '.jpg" alt="" loading="lazy">' : (function(){ return '<span class="ph tile' + (cls ? ' ' + cls : '') + '" style="background:rgba(45,212,191,.16)">' + ic('<path d="' + ICON.menu + '"/>', '#2DD4BF', 22) + '</span>'; })(); }

/* ---------------- charts (SVG) ---------------- */
function bars(o){
  var W = innerWidth < 600 ? Math.min(o.w || 640, 400) : o.w || 640, Hh = o.h || 200, pad = {l:o.noAxis ? 4 : 42, r:6, t:10, b:24}, n = o.labels.length, ns = o.series.length;
  var max = 0; for (var i = 0; i < n; i++){ var s = 0; o.series.forEach(function(se){ s = o.stacked ? s + se.vals[i] : Math.max(s, se.vals[i]); }); max = Math.max(max, s); }
  max = max * 1.08 || 1; var iw = W - pad.l - pad.r, ih = Hh - pad.t - pad.b, gw = iw / n, bw = o.stacked ? Math.min(gw * .42, 26) : Math.min(gw * .74 / ns, o.maxBw || 1e9), out = '';
  for (var g = 0; g <= 3; g++){ var y = pad.t + ih - ih * g / 3; out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + y + '" y2="' + y + '" stroke="' + (o.dark ? 'rgba(255,255,255,.08)' : '#EEF1F4') + '"/>';
    if (!o.noAxis) out += '<text class="ax" x="' + (pad.l - 6) + '" y="' + (y + 3) + '" text-anchor="end">' + (o.fmt || rp)(max * g / 3) + '</text>'; }
  for (i = 0; i < n; i++){ var base = 0;
    var last = -1; o.series.forEach(function(se, si){ if (se.vals[i] > 0) last = si; });
    o.series.forEach(function(se, si){ var v = se.vals[i], bh = ih * v / max, x = pad.l + gw * i + (o.stacked ? (gw - bw) / 2 : (gw - bw * ns) / 2 + bw * si), y = pad.t + ih - bh - (o.stacked ? base : 0);
      var col = typeof se.color === 'function' ? se.color(i) : se.color, gap = o.stacked && si < last ? 0 : 0, hh = Math.max(0, bh - (o.stacked && si > 0 ? 2 : 0));
      var title = '<title>' + o.labels[i] + ': ' + (o.fmt || rp)(v) + '</title>';
      if (o.stacked && si !== last) out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hh.toFixed(1) + '" fill="' + col + '">' + title + '</rect>';
      else { var r = Math.min(4, bw / 2, hh); out += '<path d="M' + x.toFixed(1) + ' ' + (y + hh).toFixed(1) + 'V' + (y + r).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + r).toFixed(1) + ' ' + y.toFixed(1) + 'H' + (x + bw - r).toFixed(1) + 'Q' + (x + bw).toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + bw).toFixed(1) + ' ' + (y + r).toFixed(1) + 'V' + (y + hh).toFixed(1) + 'Z" fill="' + col + '">' + title + '</path>'; }
      if (o.top && !o.stacked && v > 0 && (!o.topOnly || o.topOnly.indexOf(i) >= 0)) out += '<text class="ax bv" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" style="font-weight:700;fill:#0F1E2E">' + (o.topFmt || o.fmt || rp)(v) + '</text>';
      if (o.stacked) base += bh; });
    if (!o.skip || i % o.skip === 0) out += '<text class="ax" x="' + (pad.l + gw * i + gw / 2) + '" y="' + (Hh - 6) + '" text-anchor="middle">' + o.labels[i] + '</text>'; }
  return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="100%">' + out + '</svg>'; }
function line(o){ var W = innerWidth < 600 ? Math.min(o.w || 640, 400) : o.w || 640, Hh = o.h || 200, cols = o.cols && innerWidth >= 600, pad = cols ? {l:0, r:0, t:22, b:4} : {l:42, r:o.pr || 8, t:10, b:24}, n = o.labels.length, max = 0, min = Infinity;
  o.series.forEach(function(se){ se.vals.forEach(function(v){ if (v != null){ max = Math.max(max, v); min = Math.min(min, v); } }); });
  min = o.zero ? 0 : min * .85; max = max * 1.06; var iw = W - pad.l - pad.r, ih = Hh - pad.t - pad.b, out = '';
  function X(i){ return cols ? W * (i + .5) / n : pad.l + iw * i / (n - 1); } function Y(v){ return pad.t + ih - ih * (v - min) / (max - min || 1); }
  for (var g = 0; g <= 3; g++){ var vv = min + (max - min) * g / 3, y = Y(vv); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + y + '" y2="' + y + '" stroke="#EEF1F4"/>' + (cols ? '' : '<text class="ax" x="' + (pad.l - 6) + '" y="' + (y + 3) + '" text-anchor="end">' + (o.fmt || rp)(vv) + '</text>'); }
  function smooth(P){ var k = P.length; if (k < 3) return P.map(function(p, i){ return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
    var dx = [], m = [], t = []; for (var i = 0; i < k - 1; i++){ dx[i] = P[i+1][0] - P[i][0]; m[i] = (P[i+1][1] - P[i][1]) / dx[i]; }
    t[0] = m[0]; t[k-1] = m[k-2]; for (i = 1; i < k - 1; i++) t[i] = m[i-1] * m[i] <= 0 ? 0 : (m[i-1] + m[i]) / 2;
    for (i = 0; i < k - 1; i++){ if (m[i] === 0){ t[i] = t[i+1] = 0; continue; } var a = t[i] / m[i], b = t[i+1] / m[i], h = a * a + b * b; if (h > 9){ var r = 3 / Math.sqrt(h); t[i] = r * a * m[i]; t[i+1] = r * b * m[i]; } }
    var d = 'M' + P[0][0].toFixed(1) + ' ' + P[0][1].toFixed(1);
    for (i = 0; i < k - 1; i++){ var c = dx[i] / 3; d += 'C' + (P[i][0] + c).toFixed(1) + ' ' + (P[i][1] + t[i] * c).toFixed(1) + ' ' + (P[i+1][0] - c).toFixed(1) + ' ' + (P[i+1][1] - t[i+1] * c).toFixed(1) + ' ' + P[i+1][0].toFixed(1) + ' ' + P[i+1][1].toFixed(1); }
    return d; }
  o.series.forEach(function(se){ var a = '', P = []; se.vals.forEach(function(v, i){ if (v != null) P.push([X(i), Y(v)]); }); var d = smooth(P);
    if (se.fill){ a = d + 'L' + X(n - 1) + ' ' + (pad.t + ih) + 'L' + X(0) + ' ' + (pad.t + ih) + 'Z'; out += '<path d="' + a + '" fill="' + se.color + '" opacity=".1"/>'; }
    if (!se.noLine) out += '<path d="' + d + '" fill="none" stroke="' + se.color + '" stroke-width="2.4"' + (se.dash ? ' stroke-dasharray="5 5"' : '') + ' stroke-linejoin="round"/>';
    if (se.dots) se.vals.forEach(function(v, i){ if (v != null && se.dots[i]) out += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="' + (se.noLine ? 6.5 : 5.5) + '" fill="' + se.dots[i] + '" stroke="#fff" stroke-width="2"/>' + (se.tags && (se.tags === true || se.tags[i]) ? '<text x="' + X(i) + '" y="' + (Y(v) - 12) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '" style="font:700 12px Inter,sans-serif;fill:#0F1E2E">' + v + '</text>' : ''); }); });
  if (!cols) for (var i = 0; i < n; i++) if (!o.skip || i % o.skip === 0 || i === n - 1) out += '<text class="ax" x="' + X(i) + '" y="' + (Hh - 6) + '" text-anchor="' + (i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle') + '">' + o.labels[i] + '</text>';
  return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="100%">' + out + '</svg>'; }
function donut(parts, center, sub){ var tot = 0, off = 0, out = ''; parts.forEach(function(p){ tot += p[1]; });
  parts.forEach(function(p, i){ var l = p[1] / tot * 100; out += '<circle cx="21" cy="21" r="15.9" fill="none" stroke="' + (p[2] || CCOL[i]) + '" stroke-width="6.5" stroke-dasharray="' + l.toFixed(2) + ' ' + (100 - l).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 21 21)"/>'; off += l; });
  return '<svg viewBox="0 0 42 42" width="150" height="150" style="flex:none"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#EEF1F4" stroke-width="6.5"/>' + out +
    '<text x="21" y="21" text-anchor="middle" font-size="5.6" font-weight="800" fill="#0F1E2E">' + center + '</text><text x="21" y="26.4" text-anchor="middle" font-size="2.9" fill="#5B6573">' + sub + '</text></svg>'; }
function hbar(lbl, w, col, right){ return '<div class="hb"><b>' + lbl + '</b><div class="trk"><i style="width:' + Math.max(1.5, w).toFixed(1) + '%;background:' + col + '"></i></div><span>' + right + '</span></div>'; }

function skyCls(area){ var c = (LIVE[area] || {}).cur; return !c ? '' : !c.day ? 'sky-night' : c.c >= 51 ? 'sky-rain' : c.c >= 3 ? 'sky-cloud' : 'sky-day'; }
function wxBox(area){ var LW = LIVE[area] || {}, cur = LW.cur, td = fcWx(TODAY, area), tm = fcWx(addD(TODAY, 1), area);
  if (!cur) return '<div class="fqw2"><div class="big"><div><div class="d">' + (LW.failed ? 'Weather not available right now' : 'Getting the weather for ' + area + '…') + '</div></div></div></div>';
  var night = !cur.day, wet = cur.c >= 51;
  var SUN = '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="#FCD34D" stroke="#FCD34D"/><g stroke="#FCD34D"><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>';
  var MOON = '<svg width="64" height="64" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="#E2E8F0"/><g fill="#FCD34D"><circle cx="17.5" cy="4.5" r=".9"/><circle cx="21" cy="8.5" r=".6"/><circle cx="14.5" cy="8" r=".5"/></g></svg>';
  var icon = wet ? wxIcon('rain', 64) : cur.c <= 1 ? (night ? MOON : SUN) : wxIcon(night && cur.c === 2 ? 'cloud' : wmo(cur.c), 64);
  var txt = wmoTxt(cur.c, night) + (night ? ' tonight' : ' now') + ' in ' + area, rn = night ? tm : td;
  return '<div class="fqw2"><div class="big">' + icon + '<div><div class="t">' + cur.t + '°</div><div class="d">' + txt + '</div></div></div><div class="row"><div>' + (night ? 'Rain tmrw' : 'Rain today') + '<b>' + (rn.pp != null ? rn.pp + '%' : '–') + '</b></div><div>Wind<b>' + cur.wind + ' km/h</b></div><div>' + (night ? 'Sunrise<b>' + (tm.sr || '–') : 'Sunset<b>' + (td.ss || '–')) + '</b></div></div><div class="wxlive">● Live weather</div></div>'; }
(function(){ var s = document.createElement('style'); s.textContent = '.fqh.sky-day{background:linear-gradient(160deg,#1F78B4 0%,#3F95CF 55%,#79BDE6 100%)}.fqh.sky-cloud{background:linear-gradient(160deg,#465C73 0%,#6F869C 100%)}.fqh.sky-rain{background:linear-gradient(160deg,#2C3A4A 0%,#506276 100%)}.fqh.sky-night{background:linear-gradient(160deg,#0B1530 0%,#1B2B55 60%,#2E3B73 100%)}'
  + '.fqh.sky-day .fqglow{display:block;position:absolute;right:24%;top:-80px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,232,140,.95) 0,rgba(252,211,77,.5) 38%,rgba(252,211,77,0) 70%);pointer-events:none}'
  + '.fqh.sky-night .fqglow{display:block;position:absolute;inset:0;pointer-events:none;opacity:.8;background-image:radial-gradient(1.6px 1.6px at 12% 22%,#fff,transparent),radial-gradient(1.2px 1.2px at 34% 12%,#fff,transparent),radial-gradient(1.6px 1.6px at 58% 26%,#fff,transparent),radial-gradient(1.2px 1.2px at 47% 78%,#fff,transparent),radial-gradient(1.6px 1.6px at 66% 64%,#fff,transparent),radial-gradient(1.2px 1.2px at 22% 84%,#fff,transparent),radial-gradient(1.2px 1.2px at 88% 12%,#fff,transparent)}'
  + '.fqh>div:not(.fqglow){position:relative;z-index:1}.fqh .fqw2{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.22)}.fqh .fqw2 .row div{background:rgba(255,255,255,.16)}.wxlive{font-size:11px;font-weight:700;color:#B9F6DD;letter-spacing:.3px}'
  + '.day .wx svg{width:46px!important;height:46px!important}.day .rn{min-height:14px}@media(max-width:860px){.fqh.sky-day .fqglow{right:-70px;top:-100px}}';
  document.head.appendChild(s); })();

/* ---------------- STAYS: Suenyo + Navaho (booking data) ---------------- */
/* ---------------- VILLAS (booking data from your bookings + charge-to-villa from the till) ---------------- */
var VT, NV, VH, VTI, CHAN, PPL = 2;
var VSEAS = [.86,.7,.66,.74,.8,.9,1.04,1.08,.94,.84,.78,1.02];
var STAY = {
 b:{VT:[['Bamboo villa', 5, 3.4e6, .7]], CHAN:[['Your website', 38, 0, '#0D9488'], ['Booking.com', 30, .15, '#33506F'], ['Airbnb', 22, .15, '#8E3E8C'], ['Travel agents', 10, .1, '#C4973B']], seed:4242, ppl:2.1},
 c:{VT:[['The villa (3 bedrooms)', 1, 7.5e6, .66]], CHAN:[['Your website', 30, 0, '#0D9488'], ['Airbnb', 44, .15, '#8E3E8C'], ['Booking.com', 18, .15, '#33506F'], ['Travel agents', 8, .1, '#C4973B']], seed:5151, ppl:5}
};
Object.keys(STAY).forEach(function(id){ var x = STAY[id], r = rng(x.seed), vh = [];
  for (var i = 1120; i >= -120; i--){ var d = addD(TODAY, -i), ago = Math.max(0, i) / 365, y = {d:d, sold:[], rev:[]};
    x.VT.forEach(function(t){ var o = t[3] * VSEAS[d.getMonth()] * (d.getDay() === 5 || d.getDay() === 6 ? 1.05 : .98) * (hol(d) > 1.2 ? 1.12 : 1) / (1 + .05 * ago) * (1 + (r() - .5) * .14);
      var s = t[1] === 1 ? (r() < Math.min(.97, o) ? 1 : 0) : Math.max(0, Math.min(t[1], Math.round(o * t[1]))), rate = t[2] * (d.getMonth() === 11 || d.getMonth() === 6 || d.getMonth() === 7 ? 1.12 : 1) / (1 + .06 * ago) * (1 + (r() - .5) * .06);
      y.sold.push(s); y.rev.push(s * rate); });
    vh.push(y); }
  x.VH = vh; x.VTI = vh.length - 122; x.NV = x.VT.reduce(function(a, t){ return a + t[1]; }, 0); });
function useStay(id){ var x = STAY[id]; VT = x.VT; NV = x.NV; VH = x.VH; VTI = x.VTI; CHAN = x.CHAN; PPL = x.ppl; }
function nvTxt(n){ return n + ' of ' + NV + (NV === 1 ? ' villa' : ' villas'); }
function vSum(a, b, f){ var t = 0; for (var i = Math.max(0, a); i <= b; i++) t += f(VH[i]); return t; }
function vPer(n, off){ var e = VTI - (off || 0), s = e - n + 1, sold = vSum(s, e, function(x){ return x.sold.reduce(function(p, q){ return p + q; }, 0); }), rev = vSum(s, e, function(x){ return x.rev.reduce(function(p, q){ return p + q; }, 0); });
  return {sold:sold, rev:rev, occ:sold / (NV * n), adr:rev / (sold || 1)}; }
// on the books: what's booked so far for a future night, by how far ahead it is (people book about 38 days out)
function otb(i, ly){ var o0 = otb0(i, ly); return NV === 1 ? (o0 >= .5 ? 1 : 0) : o0; }
function otb0(i, ly){ var x = VH[i], lead = i - VTI; if (lead <= 1 && !ly) return x.sold.reduce(function(p, q){ return p + q; }, 0) / NV; var f = Math.max(.25, 1 - .62 * Math.min(1, lead / 110)), j = ly ? 1.03 : 1, w = rng(i * 31 + (ly ? 7 : 0))();
  return Math.min(1, x.sold.reduce(function(p, q){ return p + q; }, 0) / NV * f * j * (.96 + w * .08)); }
function vTonight(){ return VH[VTI + 1].sold.reduce(function(p, q){ return p + q; }, 0); }
// staying guests who book Sundari treatments (matched from Mavis Bookings)
function vSpend(n){ var p = vPer(n), sh = S.v === 'c' ? .62 : .36, per = S.v === 'c' ? 2.6e6 : 1.2e6; return {sh:sh, perN:per, tot:p.sold * sh * per}; }
function vMem(n){ var m = n / 30; return {stay:Math.round(vTonight() * .27), su:Math.max(1, Math.round(NV * 1.4 * m)), mNights:4.6, nNights:3.4, mSpend:2.3e6, nSpend:1.7e6}; }
var VTABS = [['overview','Overview'],['forecast','Forecast'],['guests','Guests'],['analytics','Sales'],['data','Data']];

function vOverview(){ var R = RANGE[S.range], n = R.n, c = vPer(n), ly = vPer(n, 364), tn = vTonight();
  var b90 = 0; for (var i = 1; i <= 90; i++) b90 += otb(VTI + i); b90 /= 90;
  var h = head('OVERVIEW · ' + V[S.v].name.toUpperCase() + ' · LAST ' + R.name.toUpperCase(), (NV === 1 ? 'Your villa at a glance' : 'Your villas at a glance'));
  h += '<div class="hero">' + k('FULL TONIGHT', Math.round(tn / NV * 100) + '%', nvTxt(tn)) + k('AVERAGE PRICE A NIGHT', 'Rp ' + rp(c.adr), chg(pct(c.adr, ly.adr), 'on last year')) +
    k('VILLA REVENUE', 'Rp ' + rp(c.rev), chg(pct(c.rev, ly.rev), 'on last year')) + k('BOOKED NEXT 90 DAYS', Math.round(b90 * 100) + '%', 'already on the books') + '</div>';
  h += '<div class="grid g2">' + vWeeks(12) + vChan(n) + '</div>';
  h += '<div class="grid g2">' + vTypes(n) + vGuestSpend(n) + '</div>';
  var m = vMem(n);
  h += '<div class="grid g2"><div class="card"><h3>Members</h3><div class="sub">Last ' + R.lbl + ' · from the keyring scans and your bookings</div><div class="vmini">' +
    '<div><small>STAYING TONIGHT</small><b>' + m.stay + '</b><span>members in a villa</span></div><div><small>JOINED</small><b>' + m.su + '</b><span>signed up during their stay</span></div><div><small>MEMBERS STAY</small><b>' + m.mNights + ' nights</b><span>others ' + m.nNights + '</span></div></div>' +
    '<div class="ins">Members stay longer and book more Sundari treatments during their stay than other guests.</div><span class="srcp">From: keyring scans + your bookings</span></div>' +
    '<div class="card"><h3>How guests book and stay</h3><div class="sub">Last 90 days</div><div class="vmini"><div><small>BOOK AHEAD</small><b>38 days</b><span>on average</span></div><div><small>STAY</small><b>3.7 nights</b><span>on average</span></div><div><small>COME BACK</small><b>17%</b><span>have stayed before</span></div></div><span class="srcp">From: your bookings</span></div></div>';
  return h; }
function vWeeks(nw){ var lab = [], v = [], col = [], start = VTI + 1 + (7 - addD(TODAY, 0).getDay() + 1) % 7, low = [];
  for (var w = 0; w < nw; w++){ var a = 0, l = 0; for (var d = 0; d < 7; d++){ a += otb(start + w * 7 + d); l += otb(start + w * 7 + d, 1); } a /= 7; l /= 7;
    var dd = VH[start + w * 7].d; lab.push(dd.getDate() + (w === 0 || dd.getDate() <= 7 ? ' ' + MN[dd.getMonth()] : '')); v.push(Math.round(a * 100)); col.push(a > l * 1.02 ? '#0D9488' : a >= .6 ? '#2DB3A6' : '#B9E3DF'); if (a < .5) low.push(dd); }
  return '<div class="card"><h3>How full we\'ll be</h3><div class="sub">Next ' + nw + ' weeks, from bookings already made. Dark = busier than last year.</div>' +
    bars({w:560, labels:lab, series:[{vals:v, color:function(i){ return col[i]; }}], h:220, fmt:function(x){ return Math.round(x) + '%'; }, maxBw:40}) +
    '<div class="ins">' + (low.length ? 'The weeks from ' + low[0].getDate() + ' ' + MN[low[0].getMonth()] + ' are under 50%, so a members\' offer or a push on your own website would help fill them.' : 'Every week is over half full already.') + '</div><span class="srcp">From: your bookings</span></div>'; }
function vChan(n){ var c = vPer(n), com = 0; CHAN.forEach(function(x){ com += c.rev * x[1] / 100 * x[2]; });
  return '<div class="card"><h3>Where bookings come from</h3><div class="sub">Last ' + RANGE[S.range].lbl + ', share of nights</div>' + CHAN.map(function(x){ return hbar(x[0], x[1] / 44 * 100, x[3], x[1] + '%'); }).join('') +
    '<div class="ins">About Rp ' + rp(com) + ' in commission went to booking sites. Every booking moved to your own website keeps that money.</div><span class="srcp">From: your bookings</span></div>'; }
function vTypes(n){ if (NV === 1) return ''; var e = VTI, s = e - n + 1;
  return '<div class="card"><h3>By villa type</h3><div class="sub">Last ' + RANGE[S.range].lbl + '</div><table><tr><th>VILLA</th><th>FULL</th><th>AVG NIGHT</th><th>VILLA REVENUE</th></tr>' + VT.map(function(t, ti){
    var so = vSum(s, e, function(x){ return x.sold[ti]; }), rv = vSum(s, e, function(x){ return x.rev[ti]; });
    return '<tr><td><b>' + t[0] + '</b></td><td>' + Math.round(so / (t[1] * n) * 100) + '%</td><td>Rp ' + rp(rv / so) + '</td><td><b>Rp ' + rp(rv) + '</b></td></tr>'; }).join('') + '</table><span class="srcp">From: your bookings</span></div>'; }
function vGuestSpend(n){ var g = vSpend(n);
  return '<div class="card vhi"><h3>Guests booking Sundari treatments</h3><div class="sub">Last ' + RANGE[S.range].lbl + ', from Mavis Bookings</div><div class="vmini">' +
    '<div><small>BOOK A TREATMENT</small><b>' + Math.round(g.sh * 100) + '%</b><span>of stays</span></div><div><small>SPEND A STAY</small><b>Rp ' + rp(g.perN) + '</b><span>on Sundari treatments</span></div><div><small>SUNDARI REVENUE</small><b>Rp ' + rp(g.tot) + '</b><span>from staying guests</span></div></div>' +
    '<div class="ins">' + (S.v === 'c' ? 'Most Navaho groups book a Sundari therapist to the villa. Adding a massage to every booking of 3+ nights would lift it further.' : 'Guests staying 3+ nights book Sundari twice as often. A Sundari treatment in longer stays keeps them with you.') + '</div><span class="srcp">From: Mavis Bookings + your bookings</span></div>'; }
function vForecast(){ var h = head('FORECAST · ' + V[S.v].name.toUpperCase(), (NV === 1 ? 'When the villa is booked' : 'How full the villas will be'), ''), v = V[S.v];
  wxLoad(v.area);
  var eve = (function(){ var n = new Date(); return n.getHours() * 60 + n.getMinutes() >= 18 * 60 + 31; })(), hi = eve ? 2 : 1, hdD = VH[VTI + hi].d, ho = otb(VTI + hi), hb = Math.round(ho * NV);
  var lvl = NV === 1 ? (ho ? 'Booked' : 'Free') : ho >= .9 ? 'Nearly full' : ho >= .75 ? 'Busy' : ho >= .5 ? 'Steady' : 'Quiet';
  var n7 = 0, left = 0; for (var i = 1; i <= 14; i++){ var oo = otb(VTI + i); if (i <= 7) n7 += oo; left += NV - Math.round(oo * NV); } n7 = n7 / 7;
  var cm = TODAY.getMonth(), nxt = (cm + 1) % 12, sch = null, DL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var mS = [0,0,0,0,0,0,0,0,0,0,0,0], mN = mS.slice(); for (var q = 0; q < VTI; q++){ mS[VH[q].d.getMonth()] += otb(q); mN[VH[q].d.getMonth()]++; }
  var mA = mS.map(function(t, k){ return mN[k] ? t / mN[k] : 0; }), LVL = []; mA.map(function(a, k){ return k; }).sort(function(a, b){ return mA[b] - mA[a]; }).forEach(function(k, r){ LVL[k] = r < 4 ? 'Busy' : r < 8 ? 'Steady' : 'Quiet'; });
  for (var j = 1; j <= 7 && !sch; j++){ var dj = addD(TODAY, j), kk = schStarts(dj); if (kk.length) sch = {d:dj, k:kk[0]}; }
  h += '<div class="fqh ' + skyCls(v.area) + '"><div class="fqglow"></div><div><div class="fqd">' + (eve ? 'TOMORROW · ' : 'TONIGHT · ') + DL[hdD.getDay()].toUpperCase() + ' ' + hdD.getDate() + ' ' + MN[hdD.getMonth()].toUpperCase() + '</div><div class="fqv"><em>' + lvl + '</em>: ' + nvTxt(hb) + ' booked.</div>' +
    '<div class="fqc"><span>' + MN[cm] + ': ' + LVL[cm].toLowerCase() + ' month</span><span>' + MN[nxt] + ': ' + LVL[nxt].toLowerCase() + '</span>' + (sch ? '<span>' + SCHOOL[sch.k].who + ' holidays from ' + DN[sch.d.getDay()] + '</span>' : '') + '</div></div>' + wxBox(v.area) + '</div>';
  h += '<div class="fqn"><div class="card mini"><div class="ml">BOOKED ' + (eve ? 'TOMORROW' : 'TONIGHT') + '</div><div class="mv">' + hb + ' of ' + NV + '</div><div class="ms' + (ho >= .75 ? ' up' : '') + '">' + Math.round(ho * 100) + '% full</div></div>' +
    '<div class="card mini"><div class="ml">NEXT 7 NIGHTS</div><div class="mv">' + Math.round(n7 * 100) + '% full</div><div class="ms">From bookings already made</div></div>' +
    '<div class="card mini"><div class="ml">LEFT TO SELL</div><div class="mv">' + left + ' villa nights</div><div class="ms">In the next 14 nights</div></div></div>';
  h += '<div class="grid g2">' + vWeeks(12);
  var rows = ''; for (var i = 1; i <= 14; i++){ var d = VH[VTI + i].d, o = otb(VTI + i), b = Math.round(o * NV);
    rows += '<tr><td><b>' + DN[d.getDay()] + ' ' + d.getDate() + ' ' + MN[d.getMonth()] + '</b></td><td>' + b + ' of ' + NV + '</td><td><b>' + Math.round(o * 100) + '%</b></td><td>' + (o >= .9 ? '<span class="tg t-vip">' + (NV === 1 ? 'Booked' : 'Nearly full') + '</span>' : o < .6 ? '<span class="tg t-slip">Room to sell</span>' : '') + '</td></tr>'; }
  h += '<div class="card"><h3>The next 14 nights</h3><div class="sub">' + (NV === 1 ? 'The villa' : 'Villas') + ' booked so far</div><table><tr><th>NIGHT</th><th>BOOKED</th><th>FULL</th><th></th></tr>' + rows + '</table><span class="srcp">From: your bookings</span></div></div>';
  return h; }
function vgList(){ var r = rng(77 + S.v.charCodeAt(0) * 13), out = [], i, c, nts, inn;
  function mk(i, inn, nts){ c = pick(r, COUNTRY); return {n:FIRST[(i * 3 + 5) % FIRST.length] + ' ' + LAST[Math.floor(r() * LAST.length)] + '.', from:c[0] === 'Other' || c[0] === 'Singapore' ? c[2][Math.floor(r() * c[2].length)] : c[2][Math.floor(r() * c[2].length)] + ', ' + c[0], villa:'', nights:nts, inD:inn, mem:r() < .3, ch:pick(r, CHAN.map(function(x){ return [x[0], x[1]]; }))[0]}; }
  if (NV === 1){ var day = -1 - Math.floor(r() * 2); i = 0; while (day < 14){ nts = 3 + Math.floor(r() * 4); out.push(mk(i++, day, nts)); day += nts + (r() < .4 ? 1 : 0); } return out; }
  for (i = 0; i < 70; i++){ nts = 2 + Math.floor(r() * 6); inn = Math.floor(r() * 10) - 3; out.push(mk(i, inn, nts)); }
  return out; }
function vGuests(){ var h = head('GUESTS · ' + V[S.v].name.toUpperCase(), 'Who\'s staying', '');
  var VG = vgList(), now = VG.filter(function(g){ return g.inD <= 0 && g.inD + g.nights > 0; }), soon = VG.filter(function(g){ return g.inD > 0 && g.inD <= 7; });
  function row(g){ return '<tr><td><b>' + g.n + '</b>' + (g.mem ? ' <span class="tg t-vip">Member</span>' : '') + '<br><small style="color:var(--mu)">' + g.from + '</small></td><td>' + VT[0][0] + '</td><td>' + (g.inD > 0 ? 'Arrives ' + dshort(g.inD) : 'Leaves ' + dshort(g.inD + g.nights)) + '</td><td>' + g.ch + '</td></tr>'; }
  h += '<div class="hero">' + k('STAYING TONIGHT', nvTxt(vTonight()), 'about ' + Math.round(vTonight() * PPL) + ' guests') + k('MEMBERS STAYING', vMem(30).stay, 'with a Sundari keyring') + k('ARRIVING THIS WEEK', num(Math.max(1, Math.round(NV * 1.6))), 'bookings') + k('STAYED BEFORE', '17%', 'of guests this month') + '</div>';
  h += '<div class="grid g2"><div class="card"><h3>In house now</h3><div class="sub">Example guests · from your bookings</div><table class="vgt"><tr><th>GUEST</th><th>VILLA</th><th>STAY</th><th>BOOKED ON</th></tr>' + now.slice(0, NV === 1 ? 1 : 8).map(row).join('') + '</table></div>' +
    '<div class="card"><h3>Arriving in the next 7 days</h3><div class="sub">Send a welcome before they land</div><table class="vgt"><tr><th>GUEST</th><th>VILLA</th><th>STAY</th><th>BOOKED ON</th></tr>' + soon.slice(0, NV === 1 ? 2 : 8).map(row).join('') + '</table>' +
    '<div class="ins">' + (function(){ var n = soon.slice(0, NV === 1 ? 2 : 8).filter(function(g){ return !g.mem; }).length; return n + (n === 1 ? ' arriving guest isn\'t a member' : ' arriving guests aren\'t members') + ' yet.'; })() + ' A pre-arrival WhatsApp with the member page gets them signed up before day one.</div></div></div>';
  return h; }
function vSales(){ var h = head('SALES · ' + V[S.v].name.toUpperCase(), 'Villa revenue', ''), lab = [], v = [], lyv = [];
  for (var i = 11; i >= 0; i--){ var mm = new Date(TODAY.getFullYear(), TODAY.getMonth() - i, 1), t = 0, l = 0; lab.push(MN[mm.getMonth()]);
    VH.forEach(function(x, j){ if (j > VTI) return; if (x.d.getMonth() === mm.getMonth() && x.d.getFullYear() === mm.getFullYear()) t += x.rev.reduce(function(p, q){ return p + q; }, 0); if (x.d.getMonth() === mm.getMonth() && x.d.getFullYear() === mm.getFullYear() - 1) l += x.rev.reduce(function(p, q){ return p + q; }, 0); });
    v.push(t); lyv.push(l); }
  h += '<div class="card"><h3>Villa revenue by month</h3><div class="sub">Last 12 months · this month is so far · grey = last year</div>' + bars({w:820, labels:lab, series:[{vals:lyv, color:'#D9DEE5'}, {vals:v, color:'#0D9488'}], h:260}) + '<span class="srcp">From: your bookings</span></div>';
  h += '<div class="grid g2">' + vTypes(RANGE[S.range].n) + vChan(RANGE[S.range].n) + '</div>';
  return h; }
function vData(){ var yd = addD(TODAY, -1), I = {cal:'M3 4h18v17H3zM3 9h18M8 2v4M16 2v4', till:'M4 2h16v20H4zM8 6h8M8 10h8M8 14h5', qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 20h1', up:'M12 16V4M7 9l5-5 5 5M4 20h16'};
  var src = [['cal','#C4973B','Bookings (website, Airbnb, Booking.com)','Every booking: dates, price, where it came from','night','Nightly upload','Last upload ' + DN[yd.getDay()] + ' 23:55 · direct link if the API works out'],
    ['till','#B3412F','Mavis Bookings (Sundari)','Sundari treatments booked by staying guests','live','Live','Last booking today'],
    ['qr','#0F1E2E','Member sign-up','Keyring scans and sign-ups, matched to the villa booking','live','Live','Last sign-up today'],
    ['up','#1E3A5F','Past years (spreadsheet)','Nights and revenue for the last 3 years · uploaded once','live','Loaded','3 years · Dec 2023 to yesterday']];
  var h = head('DATA · ' + V[S.v].name.toUpperCase(), 'Where the numbers come from', '');
  h += '<div class="card"><h3>Connected sources</h3><div class="sub">Everything the villa pages read from</div>' + src.map(function(x){ return '<div class="src"><div class="ic" style="background:' + x[1] + '"><svg viewBox="0 0 24 24"><path d="' + I[x[0]] + '"/></svg></div><div><div class="t">' + x[2] + '</div><div class="d">' + x[3] + '</div></div><div class="stt"><span class="pill ' + x[4] + '">' + x[5].toUpperCase() + '</span><br>' + x[6] + '</div></div>'; }).join('') + '</div>';
  return h; }

/* ---------------- shell ---------------- */
var ICON = {group:'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6', overview:'M3 12l9-8 9 8M5 10v10h14V10', guests:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5.5',
  menu:'M3 4h18v17H3zM3 9h18M8 2v4M16 2v4M7 13h3M14 13h3M7 17h3', marketing:'M3 11l16-6v14L3 13zM7 13v5', forecast:'M3 17l6-6 4 4 8-8M15 7h6v6', analytics:'M4 20V10M10 20V4M16 20v-7M22 20H2', data:'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6'};
var TABS = [['overview','Overview'],['forecast','Forecast'],['guests','Guests'],['menu','Treatments'],['marketing','Marketing'],['analytics','Sales'],['data','Data']];
function shell(){
  var VSUB = {a:'Day spa · Seminyak', b:'5 bamboo pavilions · Tabanan', c:'Private 3-bedroom villa · Bumbak'};
  document.body.style.setProperty('--vc', S.v === 'all' ? '' : V[S.v].col); document.body.classList.toggle('vcol', S.v !== 'all');
  var VLG = {a:IMG + 'p-sundari-icon-192.png', b:IMG + 'p-suenyo-logo.png', c:IMG + 'p-navaho-logo.png'};
  function tile(id){ if (id === 'all') return '<span class="vt lg all">' + ALL.map(function(x){ return '<i style="background:' + V[x].col + '"></i>'; }).join('') + '</span>';
    return '<span class="vt lg" style="background:' + V[id].col + '"><img src="' + VLG[id] + '" alt=""></span>'; }
  var cur = S.v;
  if ($('vnav')) $('vnav').innerHTML = [['all','All venues']].concat(ALL.map(function(id){ return [id, V[id].name]; })).map(function(x){
    return '<button class="nv vnv' + (cur === x[0] ? ' on' : '') + '" data-v="' + x[0] + '">' + (x[0] === 'all' ? '<span class="vdots">' + ALL.map(function(id){ return '<i style="background:' + V[id].col + '"></i>'; }).join('') + '</span>' : '<span class="vsq" style="background:' + V[x[0]].col + '"></span>') + x[1] + '</button>'; }).join('');
  $('vsel').innerHTML = tile(cur) + '<span class="vn"><b>' + (cur === 'all' ? 'All venues' : V[cur].name) + '</b><small>' + (cur === 'all' ? 'Group view' : VSUB[cur]).toUpperCase() + '</small></span><svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
  $('vdd').innerHTML = [['all','All venues','Group view']].concat(ALL.map(function(id){ return [id, V[id].name, VSUB[id]]; })).map(function(x){
    return '<button class="vo' + (cur === x[0] ? ' on' : '') + '" data-v="' + x[0] + '">' + tile(x[0]) + '<span class="vn"><b>' + x[1] + '</b><small>' + x[2].toUpperCase() + '</small></span>' + (cur === x[0] ? '<svg class="tick" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>' : '') + '</button>'; }).join('');
  $('nav').innerHTML = (STAYS[S.v] ? VTABS : TABS).map(function(t){ var on = S.v !== 'all' && S.tab === t[0];
    return '<button class="nv' + (on ? ' on' : '') + '" data-t="' + t[0] + '"><svg viewBox="0 0 24 24"><path d="' + ICON[t[0]] + '"/></svg>' + t[1] + (t[0] === 'guests' && !STAYS[S.v] ? '<span class="soon">Preview</span>' : '') + '</button>'; }).join('');
  $('nav2').innerHTML = BOT.map(function(t){ var on = S.v !== 'all' && S.tab === t[0];
    return '<button class="nv' + (on ? ' on' : '') + '" data-t="' + t[0] + '"><svg viewBox="0 0 24 24"><path d="' + BOICON[t[0]] + '"/></svg>' + t[1] + (t[0] === 'quest' ? '<span class="soon">Preview</span>' : '') + '</button>'; }).join('');
  if ($('nav3')) $('nav3').innerHTML = ADD.map(function(t){ var on = S.v !== 'all' && S.tab === t[0];
    return '<button class="nv later' + (on ? ' on' : '') + '" data-t="' + t[0] + '"><svg viewBox="0 0 24 24"><path d="' + ADDICON[t[0]] + '"/></svg>' + t[1] + '<span class="soon">' + 'Own app' + '</span></button>'; }).join('');
  var LOGO = {a:[IMG + 'p-sundari-icon-192.png', 46], b:[IMG + 'p-suenyo-logo.png', 46], c:[IMG + 'p-navaho-logo.png', 46]};
  if ($('brand')) $('brand').innerHTML = S.v === 'all' ? '<div class="bgrp">SUNDARI GROUP</div><div class="bsub">SPA · RETREAT · VILLA</div>'
    : '<div class="bgrp">' + V[S.v].name.toUpperCase() + '</div><div class="bsub">' + VSUB[S.v].toUpperCase() + '</div>';
  if ($('nav4')) $('nav4').innerHTML = CLUB.map(function(t){ var on = S.v !== 'all' && S.tab === t[0]; return '<button class="nv later' + (on ? ' on' : '') + '" data-t="' + t[0] + '"><svg viewBox="0 0 24 24"><path d="' + ADDICON[t[0]] + '"/></svg>' + t[1] + '<span class="soon">To agree</span></button>'; }).join('');
  if ($('nav5')) $('nav5').innerHTML = MODE ? '<div class="nv later nvoff" aria-disabled="true"><svg viewBox="0 0 24 24"><path d="' + ADDICON.settings + '"/></svg>Settings<span class="soon">To design</span></div>' : '';
  if ($('gh')){ $('gh').className = 'gh' + (S.v === 'all' ? ' on' : ''); $('gh').querySelectorAll('i').forEach(function(x, k){ x.style.background = V[ALL[k] || 'a'].col; }); }
  ['nav2','nav3','nav5'].forEach(function(n){ var el = $(n); if (el && el.parentNode) el.parentNode.style.display = STAYS[S.v] ? 'none' : ''; });
  $('vtop').textContent = S.v === 'all' ? 'All venues' : V[S.v].name;
}
function go(v, tab){ var h = '#' + v + '/' + (v === 'all' ? 'group' : tab || S.tab); if (location.hash !== h) location.hash = h; else route(); }
function route(){ var m = (location.hash || '').replace('#','').split('/');
  var pv0 = S.v;
  S.v = (V[m[0]] && ALL.indexOf(m[0]) >= 0) || m[0] === 'all' ? m[0] : 'a';
  if (S.v !== pv0) S.sel = null;
  S.tab = (STAYS[S.v] ? VTABS : TABS.concat(BOT, ADD, CLUB, SETS)).some(function(t){ return t[0] === m[1]; }) ? m[1] : 'overview';
  closeAll(true); shell(); render(); window.scrollTo(0, 0); }
$('vdd').addEventListener('click', function(e){ var b = e.target.closest('[data-v]'); if (b){ closeAll(); overlayOpen = null; go(b.dataset.v, S.v === 'all' ? 'overview' : S.tab); } });
function navGo(e){ var b = e.target.closest('[data-t]'); if (!b) return; var t = b.dataset.t; drawer(false);
  if (S.v === 'all'){ if (['team','bookings','club','app'].indexOf(t) < 0) setTimeout(function(){ toast('Showing ' + V.a.name + '. Pick another spa under Venues'); }, 150); go('a', t); return; }
  go(S.v, t); }
['nav','nav2','nav3','nav4','nav5'].forEach(function(n){ if ($(n)) $(n).addEventListener('click', navGo); });
if ($('gh')) $('gh').addEventListener('click', function(){ drawer(false); go('all'); });
document.querySelectorAll('.wm').forEach(function(w){ w.addEventListener('click', function(e){ e.preventDefault(); drawer(false); go('all'); }); });
$('burger').onclick = function(){ drawer(true); };
function venueMenu(){ if (overlayOpen === 'vdd'){ history.back(); return; } closeAll(); $('vdd').classList.add('on'); $('vdd').classList.toggle('m', innerWidth <= 860); overlayOpen = 'vdd'; history.pushState({ov:1}, ''); }
$('vsel').onclick = $('vtop').onclick = venueMenu; if ($('vnav')) $('vnav').addEventListener('click', function(e){ var b = e.target.closest('[data-v]'); if (!b) return; drawer(false); var v = b.dataset.v; go(v, v === 'all' ? 'group' : (S.v === 'all' ? 'overview' : S.tab)); });
document.addEventListener('click', function(e){ if (overlayOpen === 'vdd' && !e.target.closest('#vdd,#vsel,#vtop')) history.back(); });
function fitAx(){ document.querySelectorAll('main svg[viewBox]').forEach(function(sv){ var vb = sv.viewBox.baseVal, w = sv.getBoundingClientRect().width; if (!vb || !vb.width || !w) return; var k = vb.width / w; sv.style.overflow = 'visible'; sv.querySelectorAll('.ax').forEach(function(t){ t.style.fontSize = ((t.getAttribute('text-anchor') === 'end' ? 10.5 : 11.5) * k).toFixed(1) + 'px'; t.style.display = ''; });
    var rows = {}; sv.querySelectorAll('text.ax').forEach(function(t){ if (!t.textContent.trim()) return; var y = t.getAttribute('y'); (rows[y] = rows[y] || []).push(t); });
    Object.keys(rows).forEach(function(y){ var r = rows[y]; if (r.length < 4) return; var bx = r.map(function(t){ return t.getBBox(); }), mw = 0, sp = (bx[bx.length - 1].x + bx[bx.length - 1].width / 2 - bx[0].x - bx[0].width / 2) / (r.length - 1);
      bx.forEach(function(b){ mw = Math.max(mw, b.width); }); var step = Math.max(1, Math.ceil((mw + 8 * k) / sp)); r.forEach(function(t, i){ t.style.display = i % step === 0 ? '' : 'none'; }); });
    var xs = [].slice.call(sv.querySelectorAll('text.ax[text-anchor="middle"]')).filter(function(t){ return t.style.display !== 'none' && t.textContent.trim(); });
    sv.querySelectorAll('text.ax[text-anchor="end"]').forEach(function(t){ var a = t.getBBox(); xs.some(function(x){ var b = x.getBBox(); return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height; }) && (t.style.display = 'none'); }); }); }
var fitT; addEventListener('resize', function(){ clearTimeout(fitT); fitT = setTimeout(fitAx, 120); });
var overlayOpen = null;
function drawer(on){ $('side').classList.toggle('open', on); $('dim').classList.toggle('on', on); if (on){ overlayOpen = 'drawer'; history.pushState({ov:1}, ''); } else if (overlayOpen === 'drawer') { overlayOpen = null; } }
function openSheet(html, cls){ $('sheet').className = 'sheet' + (cls ? ' ' + cls : ''); $('sheet').innerHTML = html; $('sheet').querySelectorAll('[data-toast]').forEach(function(b){ b.onclick = function(){ toast(b.dataset.toast); }; }); var au = $('wauto'); if (au) au.onclick = function(){ au.classList.toggle('on'); toast(au.classList.contains('on') ? 'Demo: it will now go out on its own every Monday at 8am' : 'Automatic sending off. You check it first'); }; $('sheet').classList.add('on'); $('dim').classList.add('on'); overlayOpen = 'sheet'; history.pushState({ov:1}, ''); }
function closeAll(silent){ $('vdd').classList.remove('on'); $('side').classList.remove('open'); $('sheet').classList.remove('on'); $('dim').classList.remove('on'); var p = document.querySelector('.prof.open'); if (p) p.classList.remove('open'); overlayOpen = null; }
$('dim').onclick = function(){ if (overlayOpen) history.back(); };
addEventListener('popstate', function(){ if (overlayOpen) { closeAll(); } });
addEventListener('hashchange', route);
document.addEventListener('click', function(e){ var c = e.target.closest('[data-close]'); if (c && overlayOpen) history.back(); });
var tt; function toast(m){ var t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function(){ t.classList.remove('on'); }, 2800); }

function seg(){ return '<div class="seg" id="seg">' + ['w','m','y'].map(function(k){ return '<button data-r="' + k + '"' + (S.range === k ? ' class="on"' : '') + '>' + RANGE[k].name + '</button>'; }).join('') + '</div>'; }
function head(ey, title, right){ return '<div class="hd"><div><div class="ey">' + ey + '</div><h1>' + title + '</h1></div>' + (right == null ? seg() : right) + '</div>'; }
function k(l, v, s, sm){ return '<div class="k"><div class="l">' + l + '</div><div class="v' + (sm ? ' sm' : '') + '">' + v + '</div><div class="s">' + s + '</div></div>'; }
function render(){ var m = $('main');
  if (STAYS[S.v]) useStay(S.v);
  m.innerHTML = S.v === 'all' ? pGroup() : STAYS[S.v] ? (({overview:vOverview, forecast:vForecast, guests:vGuests, analytics:vSales, data:vData})[S.tab] || vOverview)() : ({overview:pOverview, guests:pGuests, menu:pMenu, marketing:pMarketing, forecast:pForecast, analytics:pAnalytics, data:pData, offers:pOffers, rewards:pRewards, members:pMembers, send:pSend, team:pAdd, bookings:pAdd, membership:pAdd, club:pClub, settings:pSet, quest:pQuest, app:pApp, design:pDesign})[S.tab]();
  m.oninput = null; fitAx();
  var wk = m.querySelector('.fcw .days'), td = wk && wk.querySelector('.day.today'); if (wk && td && wk.scrollWidth > wk.clientWidth) wk.scrollLeft = Math.max(0, td.offsetLeft - wk.offsetLeft - (wk.clientWidth - td.offsetWidth) / 2);
  var sg = $('seg'); if (sg) sg.onclick = function(e){ var b = e.target.closest('[data-r]'); if (b){ S.range = b.dataset.r; render(); } };
  if (S.tab === 'guests' && S.v !== 'all' && !STAYS[S.v]) bindGuests();
  if (S.tab === 'menu' && S.v !== 'all') { var ms = $('mseg'); if (ms) ms.onclick = function(e){ var b = e.target.closest('[data-s]'); if (b){ S.dish = b.dataset.s; render(); } }; }
  m.querySelectorAll('[data-go]').forEach(function(b){ b.onclick = function(){ var p = b.dataset.go.split('/'); go(p[0], p[1]); }; });
  m.querySelectorAll('[data-toast]').forEach(function(b){ b.onclick = function(){ toast(b.dataset.toast); }; });
  var wa = $('waBtn'); if (wa) wa.onclick = function(){ openSheet(whatsapp(), 'wide'); $('wImg').onclick = function(){ saveRep('png', this); }; $('wPdf').onclick = function(){ saveRep('pdf', this); }; };
  if (S.v !== 'all' && !STAYS[S.v] && BOT.some(function(t){ return t[0] === S.tab; })) boBind();
}

/* ---------------- 3 things to do (rules) ---------------- */
// Same rule as the Forecast's "What to do": the two biggest days left this week plus any spike day
function staffDays(id){ var L = H[id].length, wdl = 6 - (TODAY.getDay() + 6) % 7, ds = [];
  for (var i = 0; i <= wdl; i++){ var d = addD(TODAY, i), p = fcPast(id, d), xs = H[id].slice(L - 56).filter(function(x){ return x.d.getDay() === d.getDay() && hol(x.d) === 1; }), mean = xs.reduce(function(a, x){ return a + x.cov; }, 0) / (xs.length || 1), pc = p.cov != null ? (p.cov - mean) / mean * 100 : 0;
    if (pc >= 10) ds.push({d:d, cov:p.cov, spike:pc >= 40}); }
  var top2 = ds.slice().sort(function(a, b){ return b.cov - a.cov; }).slice(0, 2); return ds.filter(function(x){ return top2.indexOf(x) >= 0 || x.spike; }); }
function actions(id){
  var v = V[id], out = [], menu = menuRows(id, 'All').sort(function(a, b){ return a.profit - b.profit; }), off = menu.filter(function(x){ return x.act === 't'; });
  var L = lists(id), slip = +L[1][1].replace(/,/g,''), bdays = G[id].filter(L[0][3]).length;
  if (off.length) out.push({ty:'menu', v:4, t:'<b>Rethink the ' + off[0].n + '.</b> Only ' + off[0].sold + ' sold, and it makes the least of any ' + (off[0].sec === 'Treatments' ? 'treatment' : 'ritual') + ' on the menu.', go:id + '/menu', lbl:'See Treatments'});
  if (slip > 0) out.push({ty:'slip', v:2, m:slip, t:'<b>' + num(slip) + ' guests haven\'t booked for 60 days.</b> Worth a "we miss you" treatment offer.', go:id + '/guests', lbl:'See Guests'});
  // extra staff: exactly the Forecast's rule and wording
  var sd = staffDays(id), DNL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], dn = function(x){ return DNL[x.d.getDay()]; }; // day names, never 'today', so the to-do reads right in a downloaded report
  if (sd.length){ var names = sd.map(dn), lst = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    out.push({ty:'busy', v:1, m:sd.length, t:'<b>Add an extra therapist on ' + lst + '.</b> ' + sd.map(function(x){ return dn(x).replace(/^./, function(c){ return c.toUpperCase(); }) + ' around ' + x.cov + ' bookings' + (x.spike ? ' (a spike)' : ''); }).join(', ') + '.', go:id + '/forecast', lbl:'See Forecast'}); }
  if (bdays) out.push({ty:'bd', v:3, m:bdays, t:'<b>' + bdays + ' ' + (bdays === 1 ? 'member has' : 'members have') + ' a birthday this week.</b> Send them a free birthday treatment.', go:id + '/guests', lbl:'See Guests'});
  if (v.unrep) out.push({ty:'rev', v:6, t:'<b>' + v.unrep + ' Google review' + (v.unrep > 1 ? 's are' : ' is') + ' still waiting for a reply.</b> Replying within a day helps your ranking.', go:id + '/marketing', lbl:'See Marketing'});
  var raise = menu.filter(function(x){ return x.act === 'r'; }).sort(function(a, b){ return b.sold - a.sold; })[0];
  if (raise) out.push({ty:'raise', v:5, t:'<b>Put the ' + raise.n + ' up 10% (Rp ' + rp(raise.price * .1) + ').</b> It sells ' + num(raise.sold) + ' every ' + RANGE[S.range].lbl + ' but makes little per treatment.', go:id + '/menu', lbl:'See Treatments'});
  return out.sort(function(a, b){ return a.v - b.v; }).slice(0, 3);
}

/* ---------------- GROUP ---------------- */
function pGroup(){
  var st = {}, tot = {tk:0, cov:0, ptk:0, pcov:0, mem:0};
  VIDS.forEach(function(id){ st[id] = stats(id); tot.tk += st[id].c.tk; tot.cov += st[id].c.cov; tot.ptk += st[id].ly.tk; tot.pcov += st[id].ly.cov; tot.mem += V[id].members; });
  var R = RANGE[S.range];
  var h = head('ALL VENUES · LAST ' + R.name.toUpperCase() + ' TO YESTERDAY', 'Your group at a glance');
  var sv = {}; ['b','c'].forEach(function(id){ useStay(id); sv[id] = {c:vPer(R.n), ly:vPer(R.n, 364), tn:vTonight(), nv:NV}; });
  var srev = sv.b.c.rev + sv.c.c.rev, slyr = sv.b.ly.rev + sv.c.ly.rev;
  h += '<div class="hero">' + k('SPA TAKINGS', rp(tot.tk), chg(pct(tot.tk, tot.ptk), 'on last year')) + k('STAYS REVENUE', rp(srev), chg(pct(srev, slyr), 'Suenyo and Navaho')) + k('TREATMENTS BOOKED', num(tot.cov), chg(pct(tot.cov, tot.pcov), 'on last year'))  + k('MEMBERS', num(tot.mem), '<span class="up">↑ ' + num(VIDS.reduce(function(a, id){ return a + st[id].newM; }, 0)) + '</span> new') + k('GOOGLE RATING', (VIDS.reduce(function(a, id){ return a + V[id].rating * V[id].reviews; }, 0) / VIDS.reduce(function(a, id){ return a + V[id].reviews; }, 0)).toFixed(1) + ' ★', num(VIDS.reduce(function(a, id){ return a + Math.round(V[id].newRev * st[id].mult); }, 0)) + ' new reviews') + '</div>';
  h += '<div class="grid g3">' + VIDS.map(function(id){ var s = st[id], v = V[id];
    return '<div class="vc" style="background:' + v.grad + '"><div class="vn">' + v.name + '</div><div class="va">' + v.area + '</div><div class="vs">' +
      '<div><b>' + rp(s.c.tk) + '</b><span>takings · ' + (pct(s.c.tk, s.ly.tk) >= 0 ? '↑' : '↓') + Math.abs(pct(s.c.tk, s.ly.tk)).toFixed(0) + '%</span></div><div><b>' + num(s.c.cov) + '</b><span>booked</span></div>' +
      '<div><b>' + rp(s.c.avg) + '</b><span>per guest</span></div><div><b>' + v.rating + ' ★</b><span>Google</span></div></div><button class="go" data-go="' + id + '/overview" style="color:' + v.col + '">Open ' + v.name + ' →</button></div>'; }).join('') +
    ['b','c'].map(function(id){ var x = sv[id], v = V[id]; return '<div class="vc" style="background:' + v.grad + '"><div class="vn">' + v.name + '</div><div class="va">' + (x.nv === 1 ? 'Private villa' : x.nv + ' villas') + ' · ' + v.area + '</div><div class="vs">' +
      '<div><b>' + rp(x.c.rev) + '</b><span>revenue · ' + (pct(x.c.rev, x.ly.rev) >= 0 ? '↑' : '↓') + Math.abs(pct(x.c.rev, x.ly.rev)).toFixed(0) + '%</span></div><div><b>' + Math.round(x.c.occ * 100) + '%</b><span>full</span></div>' +
      '<div><b>' + rp(x.c.adr) + '</b><span>avg night</span></div><div><b>' + v.rating + ' ★</b><span>Google</span></div></div><button class="go" data-go="' + id + '/overview" style="color:' + v.col + '">Open ' + v.name + ' →</button></div>'; }).join('') + '</div>';
  // takings by month stacked
  var labels = [], ser = ALL.map(function(id){ return {vals:[], color:V[id].col}; });
  for (var i = 11; i >= 0; i--){ var mm = new Date(TODAY.getFullYear(), TODAY.getMonth() - i, 1); labels.push(MN[mm.getMonth()]);
    var s0 = 0; H.a.forEach(function(x){ if (x.d.getMonth() === mm.getMonth() && x.d.getFullYear() === mm.getFullYear()) s0 += x.tk; }); ser[0].vals.push(s0);
    ['b','c'].forEach(function(id, k2){ var x = STAY[id], t = 0; x.VH.forEach(function(y, j){ if (j <= x.VTI && y.d.getMonth() === mm.getMonth() && y.d.getFullYear() === mm.getFullYear()) t += y.rev.reduce(function(p, q){ return p + q; }, 0); }); ser[k2 + 1].vals.push(t); }); }
  h += '<div style="margin:16px 0"><div class="card"><h3>Revenue by month</h3><div class="sub">Last 12 months · this month is so far · spa takings and stays</div>' + bars({w:820, labels:labels, series:ser, stacked:true, h:260}) +
    '<div class="lg">' + ALL.map(function(id){ return '<span><i style="background:' + V[id].col + '"></i>' + V[id].name + '</span>'; }).join('') + '</div>' +
    (function(){ var sp = tot.tk, all3 = sp + srev, gb = pct(sv.b.c.rev, sv.b.ly.rev), gc = pct(sv.c.c.rev, sv.c.ly.rev), fast = gb > gc ? 'b' : 'c';
      return '<div class="ins">Sundari Wellness brings in ' + Math.round(sp / all3 * 100) + '% of the group\'s revenue. ' + V[fast].name + ' is growing fastest, up ' + Math.round(Math.max(gb, gc)) + '% on last year.</div>'; })() + '</div>';
  // rankings
  function rk(t, f, fmt){ var a = VIDS.slice().sort(function(x, y){ return f(y) - f(x); });
    return '<div class="sec">' + t + '</div>' + a.map(function(id, i){ return '<div class="rank"><span class="rkn' + (i === 0 ? ' g' : '') + '">' + (i + 1) + '</span><span><i class="vdot" style="background:' + V[id].col + '"></i>' + V[id].name + '</span><b>' + fmt(f(id)) + '</b><span></span></div>'; }).join(''); }
  h += '</div>';
  // group to-do
  var all = []; VIDS.forEach(function(id){ actions(id).forEach(function(a){ a.vn = V[id].name; a.id = id; all.push(a); }); });
  all.sort(function(a, b){ return a.v - b.v || (b.m || 0) - (a.m || 0); }); var seen = {}; all = all.filter(function(a){ if (seen[a.ty]) return false; seen[a.ty] = 1; return true; });
  h += '<div class="grid g2"><div class="card todo"><h3>Top ' + Math.min(5, all.length) + ' things to do across the group</h3><div class="sub">Worked out from your numbers</div>' +
    all.slice(0, 5).map(function(a, i){ return '<div class="td"><span class="n">' + (i + 1) + '</span><div><small style="color:var(--mu);font-weight:700">' + a.vn.toUpperCase() + '</small><br>' + a.t + '</div><button class="gobtn" data-go="' + a.go + '">' + a.lbl.replace(/^See /, 'Open ') + '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>'; }).join('') + '</div>';
  // best across group
  h += '<div class="card"><h3>Most loyal Sundari members</h3><div class="sub">Most treatments, still coming in · from Mavis Bookings and the keyring scans</div>' +
    G.a.filter(function(x){ return x.last <= 30; }).sort(function(a, b){ return b.v - a.v || a.last - b.last; }).slice(0, 5).map(function(g, i){ var id = 'a'; return '<div class="lb"><span class="r' + (i === 0 ? ' g' : '') + '">' + (i + 1) + '</span><div><b>' + g.n + '</b><small>' + V[id].name + ' · last treatment ' + (g.last === 0 ? 'today' : g.last === 1 ? 'yesterday' : g.last + ' days ago') + '</small></div><b>' + g.v + ' treatments</b></div>'; }).join('') + '</div></div>';
  h += '';
  return h;
}

/* ---------------- OVERVIEW ---------------- */
function pOverview(){
  var id = S.v, v = V[id], s = stats(id), R = RANGE[S.range];
  var h = head('OVERVIEW · ' + DN[TODAY.getDay()].toUpperCase() + ' ' + TODAY.getDate() + ' ' + MN[TODAY.getMonth()].toUpperCase(), v.name + ' at a glance');
  // target: month to date
  var mtd = 0, md = TODAY.getDate() - 1; H[id].slice(-md).forEach(function(x){ mtd += x.tk; });
  var dim = new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, 0).getDate(), t1 = monthLY(id, TODAY.getFullYear(), TODAY.getMonth()) * 1.1, target = TGT[id] || t1, exp = 0;
  H[id].slice(-md - 364, -364).forEach(function(x){ exp += x.tk * 1.1 * target / t1; });
  h += '<div class="hero">' + k('TAKINGS', rp(s.c.tk), chg(pct(s.c.tk, s.ly.tk), 'on last year')) + k('TREATMENTS BOOKED', num(s.c.cov), chg(pct(s.c.cov, s.ly.cov), '· ' + num(s.c.cov / R.n) + ' a day')) +
    k('AVG PER GUEST', rp(s.c.avg), chg(pct(s.c.avg, s.ly.avg), 'on last year')) + k('MEMBERS', num(v.members), '<span class="up">↑ ' + num(s.newM) + '</span> new') + k('GOOGLE RATING', v.rating + ' ★', Math.round(v.newRev * s.mult) + ' new reviews') +
    '<div class="tgt" style="grid-column:1/-1"><div class="row"><span>' + MN[TODAY.getMonth()] + ' target <b>' + rp(target) + '</b></span><span>So far <b>' + rp(mtd) + '</b> · ' + (mtd >= exp ? '<span class="up">on track</span>' : '<span class="dn">' + rp(exp - mtd) + ' behind</span>') + '</span></div><div class="bar"><i style="width:' + Math.min(100, mtd / target * 100).toFixed(1) + '%"></i><u style="left:' + (md / dim * 100).toFixed(1) + '%"></u></div></div></div>';
  h += '<div class="card todo" style="margin-top:16px"><div class="ch"><div><h3>3 things to do this week</h3><div class="sub">Worked out from your numbers</div></div><button class="btnwa" id="waBtn"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.22-8.23 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>Weekly WhatsApp report</button></div>' +
    actions(id).map(function(a, i){ return '<div class="td"><span class="n">' + (i + 1) + '</span><div>' + a.t + '</div><button class="gobtn" data-go="' + a.go + '">' + a.lbl.replace(/^See /, 'Open ') + '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>'; }).join('') + '</div>';
  // takings charts: last 30 days (each day) and last 12 months (each month), always shown (no toggle)
  function tchart(MODE, W2){ var h = '';
  // 7 days = each day, 30 days = each week, 12 months = each month. All from Mavis Bookings.
  var bx = -1, L0 = H[id].length, CT = '#0D9488', CN = '#E8CF9A', CQ = '#D9DEE5', CG = '#C4973B', ml = [], mv = [], mc = [], ttl, sub, lgd, tip;
  if (MODE === 'w' || MODE === 'm'){
    var per7 = 1, nb = MODE === 'w' ? 7 : 30;
    for (var b = nb - 1; b >= 0; b--){
      var e = L0 - b * per7, st = e - per7, t = 0; for (var j = st; j < e; j++) t += H[id][j].tk;
      // normal = the same slot over the 8 weeks before it (Forecast rule): busy 10%+ above, quiet 10%+ below
      var nm = 0, nn = 0; for (var w = 1; w <= 8; w++){ var t2 = 0; for (j = st - w * 7; j < e - w * 7; j++) if (j >= 0) t2 += H[id][j].tk; nm += t2; nn++; } nm /= nn;
      var pc = pct(t, nm), d0 = H[id][st].d, d1 = H[id][e - 1].d;
      ml.push(nb === 30 ? d0.getDate() + ' ' + MN[d0.getMonth()] : per7 === 1 ? DN[d0.getDay()].slice(0, 3) + ' ' + d0.getDate() : d0.getDate() + (d0.getMonth() !== d1.getMonth() ? ' ' + MN[d0.getMonth()] : '') + '–' + d1.getDate() + ' ' + MN[d1.getMonth()]);
      mv.push(t); mc.push(pc >= 10 ? CT : pc <= -10 ? CQ : CN);
    }
    ttl = 'Takings by day'; sub = 'Last ' + nb + ' days to yesterday';
    lgd = [[CT, 'Busy'], [CN, 'Normal'], [CQ, 'Quiet']];
    bx = 0; mv.forEach(function(x, i){ if (x > mv[bx]) bx = i; });
    tip = 'Best ' + (per7 === 1 ? 'day' : 'week') + ': <b>' + ml[bx] + '</b> (Rp ' + rp(mv[bx]) + '). Compared with a normal day like it over the last 8 weeks.';
  } else {
    for (var i = 11; i >= 0; i--){ var mm = new Date(TODAY.getFullYear(), TODAY.getMonth() - i, 1), tt = 0; ml.push(MN[mm.getMonth()]);
      H[id].forEach(function(x){ if (x.d.getMonth() === mm.getMonth() && x.d.getFullYear() === mm.getFullYear()) tt += x.tk; }); mv.push(tt); }
    // colour = busy / steady / quiet, exactly the Forecast "Your year" rule (top 4, middle 4, bottom 4 months by average day)
    var yS = [0,0,0,0,0,0,0,0,0,0,0,0], yN = yS.slice(), y0 = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    H[id].forEach(function(x){ if (x.d < y0){ yS[x.d.getMonth()] += x.tk; yN[x.d.getMonth()]++; } });
    var yA = yS.map(function(t, k){ return yN[k] ? t / yN[k] : 0; }), yR = yA.map(function(a, k){ return k; }).sort(function(a, b){ return yA[b] - yA[a]; }), YL = [];
    yR.forEach(function(k, r){ YL[k] = r < 4 ? CT : r < 8 ? CN : CQ; });
    for (i = 0; i < 12; i++) mc.push(i === 11 ? CG : YL[new Date(TODAY.getFullYear(), TODAY.getMonth() - 11 + i, 1).getMonth()]);
    var bi = 0; for (i = 0; i < 11; i++) if (mv[i] > mv[bi]) bi = i;
    ttl = 'Takings by month'; sub = 'Last 12 months · this month is so far'; lgd = [[CT, 'Busy'], [CN, 'Steady'], [CQ, 'Quiet'], [CG, 'This month so far']];
    tip = 'Best month: <b>' + ml[bi] + '</b> (Rp ' + rp(mv[bi]) + '). ' + ml[11] + ' so far: Rp ' + rp(mv[11]) + '.';
  }
  h += '<div class="card"><h3>' + ttl + '</h3><div class="sub">' + sub + (innerWidth < 600 && ml.length === 12 ? ' · Rp billions' : '') + '</div>' +
    bars({w:W2, labels:ml, series:[{vals:mv, color:function(i){ return mc[i]; }}], h:260, top:true, maxBw:52, topOnly:ml.length === 30 ? [bx] : null, skip:ml.length === 30 ? 5 : 0, topFmt:innerWidth < 600 && ml.length === 12 ? function(x){ return (x / 1e9).toFixed(1); } : null}) +
    '<div class="lg">' + lgd.map(function(x){ return '<span><i style="background:' + x[0] + '"></i>' + x[1] + '</span>'; }).join('') + '</div>' +
    '<div class="ins">' + tip + '</div></div>'; return h; }
  h += '<div style="margin:16px 0">' + tchart('m', 820) + '</div>';
  h += '<div style="margin:16px 0">' + tchart('y', 820) + '</div>';
  h += '';
  return h;
}
// Weekly report download: turns the report card into one image or a one-page PDF
function loadJs(src){ return new Promise(function(ok, no){ if (document.querySelector('script[src="' + src + '"]')) return ok(); var e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); }); }
function saveRep(kind, btn){ var el = $('wrep'); if (!el || btn.disabled) return; var lbl = btn.textContent; btn.disabled = true; btn.textContent = 'Getting it ready...';
  var name = (el.querySelector('h2').textContent.replace(' at a glance', '').replace(/[^A-Za-z0-9]+/g, '') || 'Venue') + '-report-' + TODAY.getDate() + '-' + MN[TODAY.getMonth()];
  var done = function(){ btn.disabled = false; btn.textContent = lbl; };
  var libs = [loadJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js')]; if (kind === 'pdf') libs.push(loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'));
  Promise.all(libs).then(function(){ return window.html2canvas(el, { scale: 2, backgroundColor: '#ffffff', useCORS: true, onclone: function(d){ var c = d.getElementById('wrep'); c.style.borderRadius = '0'; c.style.boxShadow = 'none'; c.style.margin = '0'; var sh = d.getElementById('sheet'); if (sh) { sh.style.maxHeight = 'none'; sh.style.overflow = 'visible'; } } }); })
  .then(function(cv){ if (kind === 'png') { var a = document.createElement('a'); a.download = name + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); toast('Saved: ' + name + '.png. Send it on WhatsApp'); }
    else { var w = 210, h = w * cv.height / cv.width, pdf = new window.jspdf.jsPDF({ unit: 'mm', format: [w, h] }); pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, w, h); pdf.save(name + '.pdf'); toast('Saved: ' + name + '.pdf'); } done(); })
  .catch(function(){ done(); toast('Could not save it. Check your internet and try again'); }); }
function whatsapp(){ var id = S.v === 'all' ? 'a' : S.v, v = V[id], R = RANGE[S.range], d1 = addD(TODAY, -R.n), d2 = addD(TODAY, -1), m = document.querySelector('main');
  // the report IS the Overview: same top numbers, target, 3 things to do and charts, laid out to read (and send) as one page
  var hero = m.querySelector('.hero'), cards = [].slice.call(m.querySelectorAll('.card')).filter(function(c){ return /Takings by/.test(c.querySelector('h3') ? c.querySelector('h3').textContent : ''); });
  var todo = actions(id).map(function(a){ return '<li>' + a.t + '</li>'; }).join('');
  return '<div class="wrp"><div class="wrh"><b>Report</b><button class="wx2" data-close aria-label="Close">×</button></div>' +
    '<div class="wrc" id="wrep"><div class="wrt"><div><small>' + v.name.toUpperCase() + ' · REPORT</small><h2>' + v.name + ' at a glance</h2><span>Last ' + R.lbl + ' · ' + d1.getDate() + ' ' + MN[d1.getMonth()] + ' – ' + d2.getDate() + ' ' + MN[d2.getMonth()] + ' ' + d2.getFullYear() + '</span></div></div>' +
    '<div class="wrhero">' + (hero ? hero.innerHTML : '') + '</div>' +
    '<div class="wrd"><small>3 THINGS TO DO THIS WEEK</small><ol>' + todo + '</ol></div>' +
    cards.map(function(c){ var cl = c.cloneNode(true); return '<div class="wrch">' + cl.innerHTML + '</div>'; }).join('') +
    '<div class="wrf"><span class="wlogo"><i></i><i></i><i></i></span>Mavis Insights · ' + TODAY.getDate() + ' ' + MN[TODAY.getMonth()] + ' ' + TODAY.getFullYear() + '</div></div>' +
    '<div class="wrb"><button class="wgo" id="wImg">Download image</button><button class="wgo2" id="wPdf">Download PDF</button></div></div>'; }

/* ---------------- GUESTS ---------------- */
function pGuests(){
  var id = S.v, v = V[id], s = stats(id), L = lists(id), R = RANGE[S.range];
  var h = head('CLIENTS · MEMBERS · PREVIEW', v.name + ' guests');
  h += '<div class="hero">' + k('MEMBERS', num(v.members), '<span class="up">↑ ' + num(s.newM) + '</span> new in the last ' + R.lbl) + k('CAME BACK', s.back + '%', chg(s.backCh, 'on the ' + R.lbl + ' before')) +
    (function(){ var reg = G[id].filter(function(g){ return g.v >= 3; }).length, av = G[id].reduce(function(a, g){ return a + g.v; }, 0) / G[id].length; return k('REGULARS (3+ TREATMENTS)', num(reg), Math.round(reg / G[id].length * 100) + '% of members') + k('TREATMENTS PER MEMBER', av.toFixed(1), 'since they joined'); })() + '</div>';
  h += '<div class="chips c3" id="lists">' + L.filter(function(l){ return l[0] !== 'big'; }).map(function(l, i){ return '<button class="chip' + (S.guestList === l[0] ? ' on' : '') + '" data-l="' + l[0] + '"><b>' + l[1] + '</b><span>' + l[2] + '</span></button>'; }).join('') + '</div>';
  var nm = s.newM;
  // how members found you, counted from the member list; spend per guest per visit
  var allV = G[id].reduce(function(a, g){ return a + g.v * g.party; }, 0), allS = G[id].reduce(function(a, g){ return a + g.spent; }, 0), sc = s.c.avg / (allS / allV);
  h += '<div class="grid" style="grid-template-columns:minmax(0,1fr)">';
  h += '<div class="card bkc"><h3>Bookings</h3><div class="sub">From Mavis Bookings · last ' + R.lbl + '</div>' +
    (function(){ var bk = {a:[72, 5.4], b:[68, 4.6], c:[55, 6.8], d:[58, 6.1], e:[62, 5.2], f:[54, 6.6], g:[50, 5.8]}[id], empty = Math.round(s.c.cov * bk[0] / 100 * bk[1] / 100);
      return '<div class="bkr"><div class="bkl"><b>' + bk[0] + '%</b><span>booked online in Mavis Bookings</span></div>' + '<div class="trk bkt"><i style="width:' + bk[0] + '%;background:#0D9488"></i></div>' + '</div>' +
        '<div class="bkr"><div class="bkl"><b>' + (100 - bk[0]) + '%</b><span>booked on WhatsApp</span></div>' + '<div class="trk bkt"><i style="width:' + (100 - bk[0]) + '%;background:#9AA6B5"></i></div>' + '</div>' +
        '<div class="bkr"><div class="bkl"><b>' + bk[1] + '%</b><span>didn\'t show or cancelled late</span></div>' + '<div class="trk bkt"><i style="width:' + Math.max(2, bk[1]) + '%;background:#B3412F"></i></div>' + '</div>' +
        '<div class="bkn">That\'s about <b>' + num(empty) + ' empty treatment slots</b>, up to <b>Rp ' + rp(empty * s.c.avg) + '</b> if nobody took them at short notice.</div>'; })() + '</div></div>';
  // list + profile
  h += '<div class="grid g21"><div class="card"><div class="ch"><div><h3 id="lt">All guests</h3><div class="sub">Tap a guest to see their profile</div></div><button class="lnk" id="clr" style="display:none">Show all</button></div>' +
    '<input class="srch" id="q" placeholder="Find a guest by name or phone" value="' + esc(S.q) + '"><div class="tw"><table><thead><tr><th>CLIENT</th><th>TREATMENTS</th><th>LAST VISIT</th><th></th></tr></thead><tbody id="tb"></tbody></table></div>' +
    '</div><div class="card prof" id="prof"></div></div>';
  return h;
}
function bindGuests(){ var id = S.v, L = lists(id);
  function rows(){ var q = S.q.trim().toLowerCase(), f = L.filter(function(l){ return l[0] === S.guestList; })[0];
    document.querySelectorAll('#lists .chip').forEach(function(c){ c.classList.toggle('on', c.dataset.l === S.guestList); });
    $('lt').textContent = f ? f[2] : 'All guests'; $('clr').style.display = f ? '' : 'none';
    var rs = G[id].filter(function(g){ return (!f || f[3](g)) && (!q || g.n.toLowerCase().indexOf(q) >= 0 || (q.replace(/\D/g, '').length >= 3 && gPhone(g).replace(/\D/g, '').indexOf(q.replace(/\D/g, '')) >= 0)); });
    rs.sort(function(a, b){ return f && f[0] === 'bd' ? a.bd - b.bd : f && f[0] === 'big' ? b.spent - a.spent : a.last - b.last; });
    $('tb').innerHTML = rs.length ? rs.map(function(g){ return '<tr class="g' + (g.i === S.sel ? ' sel' : '') + '" data-i="' + g.i + '"><td><div class="nm"><span class="av" style="background:' + AVC[g.i % 7] + '">' + ini(g.n) + '</span><div><b>' + g.n + '</b><small>Member since ' + g.since + '</small></div></div></td><td>' + g.v + '</td><td>' + ago(g.last) + '</td><td>' + gTag(g, 1) + '</td></tr>'; }).join('') : '<tr><td colspan="4" class="empty">No guests match.</td></tr>'; }
  $('lists').onclick = function(e){ var c = e.target.closest('.chip'); if (!c) return; S.guestList = S.guestList === c.dataset.l ? null : c.dataset.l; rows(); };
  $('clr').onclick = function(){ S.guestList = null; rows(); };
  $('q').oninput = function(){ S.q = this.value; rows(); };
  $('tb').onclick = function(e){ var r = e.target.closest('tr.g'); if (!r) return; S.sel = +r.dataset.i; rows(); prof(true); };
  rows(); if (S.sel !== null) prof(false); else $('prof').innerHTML = '<div class="pempty"><b>Look anyone up</b><p>Tap a guest to see how often they come, their birthday, contact and notes for the therapists.</p><p>Handy before a regular comes in for treatment.</p></div>';
}
function prof(open){ var id = S.v, g = G[id][S.sel], pv = g.spent / g.v, vis = [], d = g.last;
  for (var j = 0; j < Math.min(4, g.v); j++){ vis.push('<div><b>' + dshort(-d) + '</b> <span>· treatment booked in Mavis Bookings</span></div>'); d += g.last >= 60 ? 41 : 16 + j * 9; }
    var good = (g.bd !== null ? ['Birthday ' + dayName(g.bd) + ' ' + dshort(g.bd)] : []).concat([g.note]);
  $('prof').innerHTML = '<div class="top"><span class="av" style="background:' + AVC[g.i % 7] + '">' + ini(g.n) + '</span><div><h2>' + g.n + '</h2><div class="m">Member since ' + g.since + '</div></div><button class="pclose" data-close aria-label="Close">×</button></div>' +
    '<div class="st"><div><b>' + g.v + '</b><span>' + (g.v === 1 ? 'treatment' : 'treatments') + '</span></div><div><b>' + ago(g.last) + '</b><span>last treatment</span></div><div><b>' + (g.vip ? 'VIP' : 'Member') + '</b><span>level</span></div></div>' +
    '<div class="sec">GOOD TO KNOW</div><div class="fav">' + good.map(function(x){ return '<span>' + x + '</span>'; }).join('') + '</div>' +
    '<div class="sec">CONTACT · FROM SIGN-UP</div><div class="pct">' + (function(){ var nm = g.n.split(' '), ok = g.i % 3 !== 0;
      return '<div><span>Phone</span><b>' + gPhone(g) + '</b></div><div><span>Email</span><b>' + nm[0].toLowerCase() + '.' + nm[1].charAt(0).toLowerCase() + (g.i % 90 + 10) + '@gmail.com</b></div><div><span>Happy to get offers</span><b class="' + (ok ? 'y' : 'n') + '">' + (ok ? 'Yes' : 'No') + '</b></div>'; })() + '</div>' +
    '<div class="sec">LAST TREATMENTS</div><div class="tl">' + vis.join('') + '</div>' +
    '<button class="btn2" data-toast="Demo: notes are not saved">Add a note</button>';
  $('prof').querySelectorAll('[data-toast]').forEach(function(b){ b.onclick = function(){ toast(b.dataset.toast); }; });
  if (open && innerWidth <= 860){ $('prof').classList.add('open'); $('dim').classList.add('on'); overlayOpen = 'prof'; history.pushState({ov:1}, ''); }
}

/* ---------------- MENU ---------------- */
function pMenu(){
  var id = S.v, v = V[id], R = RANGE[S.range], rows = menuRows(id, S.dish), all = menuRows(id, 'All'), st = stats(id);
  var right = '<div style="display:flex;gap:8px;flex-wrap:wrap"><div class="seg" id="mseg">' + ['Treatments','Rituals','All'].map(function(x){ return '<button data-s="' + x + '"' + (S.dish === x ? ' class="on"' : '') + '>' + x + '</button>'; }).join('') + '</div>' + seg() + '</div>';
  var h = head('TREATMENTS · LAST ' + R.n + ' DAYS', 'What\'s selling', right);
  var sold = 0, cost = 0, rev = 0; rows.forEach(function(r){ sold += r.sold; rev += r.sold * r.price; cost += r.sold * r.price * (100 - r.margin) / 100; });
  var bs = rows.slice().sort(function(a, b){ return b.sold - a.sold; })[0], bm = rows.slice().sort(function(a, b){ return b.margin - a.margin; })[0], to = rows.filter(function(r){ return r.act === 't'; });
  h += '<div class="hero">' + k('TREATMENTS SOLD', num(sold), num(sold / R.n) + ' a day') + k('THERAPIST PAY + PRODUCTS', (cost / rev * 100).toFixed(0) + '%', 'of what they bring in') +
    k('BEST SELLER', bs.n, num(bs.sold) + ' sold', true) + k('BEST MARGIN', bm.n, bm.margin + '% margin', true) + '</div>';
  h += '<div class="dk" style="margin-top:16px"><h3>Every treatment, sorted by what to do</h3><div class="sub">Based on how many sell and how much each one makes after therapist pay</div><div class="c4">' +
    ['k','p','r','t'].map(function(a){ var it = rows.filter(function(r){ return r.act === a; }).sort(function(x, y){ return y.sold - x.sold; });
      return '<div class="cc4"><div class="ct"><i style="background:' + ACT[a][2] + '"></i>' + ACT[a][0] + '<span>' + it.length + '</span></div><div class="cd">' + ACT[a][1] + '</div>' +
        (it.length ? it.map(function(r){ return '<div class="cr">' + phImg(r.ph) + '<div><b>' + r.n + '</b><small>' + num(r.sold) + ' sold · ' + r.margin + '% margin</small></div></div>'; }).join('') : '<div class="cr"><small>Nothing here</small></div>') + '</div>'; }).join('') + '</div></div>';
  var byP = rows.slice().sort(function(a, b){ return b.profit - a.profit; }), mx = byP[0].profit;
  // price rise calculator line
  var raise = rows.filter(function(r){ return r.act === 'r'; }), gain = 0; raise.forEach(function(r){ gain += r.sold * r.price * .1; });
  h += '<div class="cta">' + (raise.length ? 'Put the ' + raise.length + ' "raise price" ' + (raise.length === 1 ? 'item' : 'items') + ' up 10% and it\'s about <b>Rp ' + rp(gain) + ' more every ' + R.lbl + '</b>, with the same number sold. ' : '') + (to.length ? 'Rethink the ' + to.length + ' slow ' + (to.length === 1 ? 'one' : 'ones') + ' to keep the price list simple.' : '') + '</div>';
  h += '<div class="grid" style="grid-template-columns:minmax(0,1fr)">';
  h += '<div class="card"><h3>What guests buy next</h3><div class="sub">Within 30 days · from Mavis Bookings</div>' +
    PAIRS[id].map(function(p){
      return '<div class="lb"><span class="r">' + ic(IC.link, '#0D9488') + '</span><div><b>' + p[0] + ' → ' + p[1] + '</b><small>' + p[2] + '% of guests who booked a ' + p[0] + ' booked ' + (/^another/.test(p[1]) ? p[1] : 'a ' + p[1]) + '</small></div><span class="tg t-reg">Offer it</span></div>'; }).join('') +
    '<div class="ins">Offer the <b>' + PAIRS[id][0][1] + '</b> straight after a first <b>' + PAIRS[id][0][0] + '</b>: ' + PAIRS[id][0][2] + '% book it anyway.</div></div>' + fillCard(id) + '</div>';
  h += '';
  return h;
}

/* When treatments fill up: last 4 weeks, booked spots / spots on the schedule, from Mavis Bookings */
var SLOTS = ['9am','11am','1pm','3pm','5pm','7pm','9pm'], SDAYS = [1,2,3,4,5,6,0];
var SLOTB = [.58,.74,.82,.88,.97,.92,.55];   // how full each time usually is (weekdays)
function fillAt(id, di, si){ var g = SDAYS[di], wk = g === 0 || g === 6 ? 1.08 : g === 5 ? 1.04 : .94, r = rng(300 + di * 11 + si * 7 + id.charCodeAt(0) * 3)();
  
  return Math.max(.2, Math.min(1, SLOTB[si] * wk * ({a:1, b:.96, c:.9, d:.88, e:.94, f:.84, g:.86}[id]) + (r - .5) * .08)); }
function fillCard(id){ var h = '<div class="card"><h3>When the rooms fill up</h3><div class="sub">Rooms booked at each time · last 4 weeks · from Mavis Bookings</div><div class="tw"><table class="fillt"><tr><th></th>' + SDAYS.map(function(g){ return '<th>' + DN[g].slice(0, 3) + '</th>'; }).join('') + '</tr>';
  var top = null; SLOTS.forEach(function(sl, si){ h += '<tr><td><b>' + sl + '</b></td>' + SDAYS.map(function(g, di){ var x = fillAt(id, di, si); if (x === null) return '<td class="fx">–</td>';
      if (g >= 1 && g <= 4 && (!top || x > top.x)) top = {x:x, si:si};
      var p = Math.round(x * 100), bg = p >= 95 ? '#0D9488' : p >= 80 ? '#5FBFB4' : p >= 60 ? '#CFEAE6' : '#F1F4F7', fg = p >= 80 ? '#fff' : '#0F1E2E';
      return '<td><span class="fc" style="background:' + bg + ';color:' + fg + '">' + p + '%</span></td>'; }).join('') + '</tr>'; });
  h += '</table></div><div class="lg"><span><i style="background:#0D9488"></i>Full (95%+)</span><span><i style="background:#5FBFB4"></i>80-94%</span><span><i style="background:#CFEAE6"></i>60-79%</span><span><i style="background:#F1F4F7;border:1px solid #DDE3E9"></i>Room to fill</span></div>';
  var low = SLOTS.map(function(sl, si){ var t = 0, n = 0; [0,1,2,3].forEach(function(di){ var x = fillAt(id, di, si); if (x !== null){ t += x; n++; } }); return {si:si, x:t / n}; }).sort(function(a, b){ return a.x - b.x; })[0];
  h += '<div class="ins">The <b>' + SLOTS[top.si] + '</b> weekday slot is ' + Math.round(top.x * 100) + '% full: worth an extra therapist on shift. The <b>' + SLOTS[low.si] + '</b> weekday slot is only ' + Math.round(low.x * 100) + '% full: a members\' deal could fill it.</div></div>';
  return h; }
(function(){ var st = document.createElement('style'); st.textContent = '.fillt th,.fillt td{text-align:center;padding:5px 3px}.fillt td:first-child{text-align:left;white-space:nowrap}.fillt .fc{display:inline-block;min-width:44px;padding:5px 0;border-radius:8px;font-size:12px;font-weight:700}.fillt .fx{color:#B6BFC9}@media(max-width:600px){.fillt{width:100%;table-layout:fixed}.fillt th,.fillt td{padding:3px 1px;font-size:10.5px}.fillt td:first-child{width:34px}.fillt .fc{min-width:0;width:100%;font-size:10px;padding:5px 0;border-radius:6px}}'; document.head.appendChild(st); })();

/* ---------------- MARKETING ---------------- */
function pMarketing(){
  var id = S.v, v = V[id], s = stats(id), R = RANGE[S.range], m = s.mult * (v.base / 150);
  var h = head('MARKETING · LAST ' + R.lbl.toUpperCase(), 'How people find ' + v.name);
  var ADS = {a:[['Instagram: Flower bath ritual', 3.4e6, 150, 9], ['Google search: spa seminyak', 3.0e6, 130, 9], ['Instagram: Gift vouchers for Christmas', 1.8e6, 60, 6], ['Facebook: Couples ritual for two', 1.2e6, 34, 9]],
             b:[['Instagram: "Your first class"', 2.6e6, 118, 9], ['Google search: pilates pererenan', 2.2e6, 104, 9], ['Instagram: 20% off a membership', 1.3e6, 44, 6], ['Facebook: Duo session, bring a friend', 0.9e6, 22, 9]],
             c:[['Instagram: "Your first class"', 2.1e6, 110, 9], ['Google search: pilates denpasar', 1.9e6, 98, 9], ['Instagram: Christmas gift gift vouchers', 1.1e6, 40, 6], ['Facebook: Couple session', 0.7e6, 18, 9]],d:[['Instagram: "Your first class"', 1.2e6, 70, 9], ['Google search: pilates semarang', 1.0e6, 60, 9], ['Instagram: Christmas gift gift vouchers', 0.5e6, 22, 6]],e:[['Instagram: "Your first class"', 1.4e6, 82, 9], ['Google search: pilates semarang', 1.1e6, 66, 9], ['Instagram: Christmas gift gift vouchers', 0.6e6, 26, 6]],f:[['Instagram: "Your first class"', 0.9e6, 54, 9], ['Google search: pilates semarang', 0.8e6, 46, 9], ['Instagram: Christmas gift gift vouchers', 0.4e6, 16, 6]],g:[['Instagram: "Your first class"', 0.8e6, 50, 9], ['Google search: pilates purwokerto', 0.7e6, 44, 9], ['Instagram: Christmas gift gift vouchers', 0.3e6, 14, 6]]}[id]
    .map(function(a){ var sp = a[1] * m, cl = Math.max(1, Math.round(a[2] * m * a[3])); return [a[0], sp, cl, sp / cl]; });
  var tsp = 0, tcl = 0; ADS.forEach(function(a){ tsp += a[1]; tcl += a[2]; });
  h += '<div class="hero">' + k('GOOGLE PROFILE VIEWS', num(48200 * m), chg(14, 'on the ' + R.lbl + ' before')) + k('INSTAGRAM REACH', num(96400 * m), chg(22, 'on the ' + R.lbl + ' before')) + k('WEBSITE VISITS', num(11800 * m), chg(9, 'on the ' + R.lbl + ' before')) +
    k('SPENT ON ADS', 'Rp ' + rp(tsp), num(tcl) + ' clicks · Rp ' + rp(tsp / tcl) + ' a click') + '</div>';
  var I = {pin:'M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', g:'M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', i:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', w:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18', p:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z'};
  h += '<div class="mt m3" style="margin-top:16px">' + [['p','#2F7D4F','Calls and WhatsApps from Google', num(186 * m), '↑ 11%'], ['pin','#33506F','Asked Google for directions', num(2240 * m), '↑ 18%'], ['w','#C4973B','Clicks to book in Mavis Bookings', num(1060 * m), '↑ 9%']].map(function(x){
    return '<div class="mtc"><div class="ic" style="background:' + x[1] + '"><svg viewBox="0 0 24 24"><path d="' + I[x[0]] + '"/></svg></div><div class="t">' + x[2] + '</div><div class="v">' + x[3] + '</div><div class="s"><span class="up">' + x[4] + '</span> on the ' + R.lbl + ' before' + '</div></div>'; }).join('') + '</div>';
  var kw = {a:[['spa seminyak', 1, 2], ['best spa bali', 3, 5], ['balinese massage seminyak', 2, 3], ['day spa bali', 4, 6], ['spa near me', 5, 8]], b:[['pilates pererenan', 1, 2], ['pilates canggu', 5, 7], ['reformer pilates bali', 4, 6], ['private pilates bali', 6, 8], ['pilates near me', 7, 10]], c:[['pilates denpasar', 1, 3], ['pilates renon', 1, 1], ['reformer pilates bali', 6, 8], ['private pilates denpasar', 2, 4], ['pilates sanur', 8, 12]], d:[['pilates semarang', 2, 3], ['reformer pilates semarang', 2, 4], ['pilates spa semarang', 3, 5], ['private pilates semarang', 3, 6]], e:[['pilates semarang', 1, 2], ['reformer pilates semarang', 1, 3], ['pilates thamrin semarang', 1, 1], ['private pilates semarang', 2, 4]], f:[['pilates semarang', 4, 6], ['pilates puri anjasmoro', 1, 2], ['reformer pilates semarang', 4, 5], ['private pilates semarang', 5, 7]], g:[['pilates purwokerto', 1, 1], ['reformer pilates purwokerto', 1, 2], ['pilates spa purwokerto', 1, 3], ['private pilates purwokerto', 2, 3]]}[id];
  h += '<div class="grid g2"><div class="card"><h3>Google ranking</h3><div class="sub">Where you show up when people search · the lower the better</div><table><tr><th>SEARCH</th><th>NOW</th><th>3 MONTHS AGO</th></tr>' +
    kw.map(function(x){ return '<tr><td><b>' + x[0] + '</b></td><td><b>#' + x[1] + '</b></td><td>#' + x[2] + ' ' + (x[2] > x[1] ? '<span class="up">↑ ' + (x[2] - x[1]) + '</span>' : '') + '</td></tr>'; }).join('') + '</table>' + (function(){ var up = kw.filter(function(x){ return x[2] > x[1]; }).length, dn = kw.filter(function(x){ return x[2] < x[1]; }).length; return up > dn ? '<div class="ins">Up on ' + up + ' of ' + kw.length + ' searches in the last 3 months.</div>' : dn > up ? '<div class="ins">Down on ' + dn + ' of ' + kw.length + ' searches in the last 3 months.</div>' : ''; })() + '</div>';
  h += '<div class="card"><h3>Ads: what you got for the money</h3><div class="sub">Spend vs clicks · last ' + R.lbl + '</div><table><tr><th>AD</th><th>SPENT</th><th>CLICKS</th><th>PER CLICK</th></tr>' +
    ADS.map(function(a){ return '<tr><td><b>' + a[0] + '</b></td><td>Rp ' + rp(a[1]) + '</td><td>' + num(a[2]) + '</td><td><b>Rp ' + rp(a[3]) + '</b></td></tr>'; }).join('') + '</table>' +
    (function(){ var by = ADS.slice().sort(function(x, y){ return x[3] - y[3]; }), lo = by[0], hi = by[by.length - 1]; return hi[3] > lo[3] * 1.5 ? '<div class="ins"><b>' + lo[0] + '</b> gets the cheapest clicks (Rp ' + rp(lo[3]) + '). <b>' + hi[0] + '</b> costs the most (Rp ' + rp(hi[3]) + ' a click): worth checking it brings bookings.</div>' : ''; })() + '</div></div>';
  // Instagram: added by Mavis every Monday from the Instagram screenshot (weekly, so it doesn't follow the 7/30/12 switch)
  var ig = {a:{f:38600, w:[210, 236, 262], en:[8400, 7600], pv:[5200, 4700], best:['Reel: The flower bath ritual', 41200, 2380, 344, 102, 'p-sun-bath']},
            b:{f:21400, w:[142, 158, 176], en:[5200, 4700], pv:[3300, 3000], best:['Reel: A morning reformer flow', 24800, 1460, 212, 64, 'p-lil-group']},
            c:{f:6800, w:[48, 55, 61], en:[1900, 1700], pv:[1200, 1100], best:['Reel: Inside Sundari Renon', 9400, 620, 74, 22, 'p-lil-renon']},d:{f:21400, w:[142, 158, 176], en:[5200, 4700], pv:[3300, 3000], best:['Reel: A morning reformer flow', 24800, 1460, 212, 64, 'p-lil-group']},e:{f:21400, w:[142, 158, 176], en:[5200, 4700], pv:[3300, 3000], best:['Reel: A morning reformer flow', 24800, 1460, 212, 64, 'p-lil-group']},f:{f:21400, w:[142, 158, 176], en:[5200, 4700], pv:[3300, 3000], best:['Reel: A morning reformer flow', 24800, 1460, 212, 64, 'p-lil-group']},g:{f:21400, w:[142, 158, 176], en:[5200, 4700], pv:[3300, 3000], best:['Reel: A morning reformer flow', 24800, 1460, 212, 64, 'p-lil-group']}}[id];
  var wmax = Math.max.apply(null, ig.w), wsum = ig.w[0] + ig.w[1] + ig.w[2];
  function igSt(l, now, last){ return '<div class="igs"><div class="t">' + l + '</div><div class="v">' + num(now) + '</div><div class="s">' + chg(pct(now, last), 'on last week') + '</div></div>'; }
  h += '<div class="card igc"><div class="igh"><div class="ic" style="background:#8E3E8C"><svg viewBox="0 0 24 24"><path d="' + I.i + '"/></svg></div><div><h3>Instagram</h3><div class="sub">This week · from the weekly Instagram screenshot</div></div></div><div class="igg">' +
    '<div><div class="igl">FOLLOWERS NOW</div><div class="igf">' + num(ig.f) + '</div><div class="igx"><span class="up">+' + wsum + '</span> in the last 3 weeks</div></div>' +
    '<div><div class="igl">NEW FOLLOWERS EACH WEEK</div>' + [['Week before', ig.w[0]], ['Last week', ig.w[1]], ['This week', ig.w[2]]].map(function(x){ return '<div class="igw"><span>' + x[0] + '</span><span class="trk"><i style="width:' + (x[1] / wmax * 100).toFixed(0) + '%"></i></span><b>+' + x[1] + '</b></div>'; }).join('') + '</div>' +
    '<div>' + igSt('Accounts engaged', ig.en[0], ig.en[1]) + igSt('Profile visits', ig.pv[0], ig.pv[1]) + '</div>' +
    '<div><div class="igl">BEST POST THIS WEEK</div><div class="igb"><img src="' + IMG + ig.best[5] + '.jpg" alt="" loading="lazy"><div><b>' + ig.best[0] + '</b><br>' + num(ig.best[1]) + ' views<br>' + num(ig.best[2]) + ' likes · ' + ig.best[3] + ' shares<br><span class="up">+' + ig.best[4] + ' new followers</span></div></div></div></div>' +
    (ig.w[2] > ig.w[1] && ig.w[1] > ig.w[0] ? '<div class="ins">New followers are up 3 weeks in a row.</div>' : ig.w[2] < ig.w[1] && ig.w[1] < ig.w[0] ? '<div class="ins">New followers are down 3 weeks in a row.</div>' : '') + '</div>';
  var rv = {a:[[5,'Chloe M.','1 day ago','Best massage I have had in Bali. Calm, beautiful spa.'], [5,'Ben T.','2 days ago','The flower bath was unreal. Lovely, caring therapists.'], [4,'Hannah L.','3 days ago','Loved it, the 5pm slots book up fast.'], [5,'Yuki S.','4 days ago','Came for the thermal reset and stayed for a massage.'], [2,'Raj P.','6 days ago','Treatment was great but we waited 20 minutes at reception.']],
            b:[[5,'Lucy K.','1 day ago','Light, calm spa close to the beach. Perfect morning treatment.'], [5,'James P.','2 days ago','Private session was worth every rupiah.'], [5,'Mia S.','3 days ago','Lovely teachers, they remember your name.'], [4,'Tom H.','5 days ago','Great treatments, wish there were more evening times.'], [5,'Ella W.','6 days ago','Did the duo with my sister, so much fun.']],
            c:[[5,'Dewi A.','1 day ago','Warm spa and very professional teachers.'], [5,'Putri S.','2 days ago','Best pilates in Denpasar.'], [4,'Rizky P.','3 days ago','Good treatment, the evening slots fill fast.'], [2,'Sinta W.','5 days ago','Treatment started 10 minutes late.'], [5,'Ayu K.','6 days ago','The couple session is a great date idea.']], d:[[5,'Rina P.','1 day ago','Teachers are so patient, perfect for beginners.'], [5,'Hendra W.','2 days ago','Clean spa, small treatments.'], [4,'Maya S.','4 days ago','Great treatment, the evening ones fill fast.'], [5,'Lia K.','6 days ago','My back pain is much better.']], e:[[5,'Citra A.','1 day ago','Best pilates spa in Semarang.'], [5,'Andre T.','2 days ago','Very professional, great reformers.'], [5,'Novi R.','3 days ago','Love the morning treatment.'], [4,'Yudi H.','5 days ago','Parking is a bit hard but worth it.']], f:[[5,'Dina M.','1 day ago','Friendly teachers, calm spa.'], [4,'Sari L.','3 days ago','Good treatment, wish there were more times.'], [5,'Tika W.','5 days ago','Great private session.'], [2,'Budi S.','6 days ago','Treatment started late.']], g:[[5,'Ayu P.','1 day ago','Finally real reformer pilates in Purwokerto.'], [5,'Rahmat D.','3 days ago','Teachers are excellent.'], [5,'Fitri N.','4 days ago','Small groups, lots of attention.'], [4,'Wulan K.','6 days ago','Evening treatments are always full.']]}[id]
    .map(function(r, i, all){ var low = all.map(function(x, k){ return k; }).sort(function(x, y){ return all[x][0] - all[y][0]; }).slice(0, v.unrep); return r.concat([low.indexOf(i) < 0]); });
  var TOP = {a:['therapists', 92, 'flower bath', 54, 'calm spa', 41, 'waiting at reception', 8], b:['therapists', 58, 'near the beach', 31, 'private sessions', 27, 'not enough evening treatments', 7], c:['therapists', 49, 'professional', 30, 'couple session', 18, 'evening treatments full', 6], d:['therapists', 31, 'beginners', 18, 'clean spa', 14, 'evening treatments full', 5], e:['therapists', 38, 'professional', 22, 'morning treatments', 15, 'parking', 6], f:['therapists', 24, 'calm spa', 12, 'private sessions', 9, 'treatment started late', 4], g:['therapists', 22, 'small groups', 13, 'reformers', 11, 'evening treatments full', 5]}[id];
  var rat = [], rl = []; for (var i = 5; i >= 0; i--){ rl.push(MN[(TODAY.getMonth() + 12 - i) % 12]); rat.push(+(v.rating - .25 + (5 - i) * .05).toFixed(2)); }
  h += '<div class="grid g12"><div class="card"><h3>Google rating</h3><div class="sub">Last 6 months</div>' + line({w:440, labels:rl, series:[{vals:rat, color:'#E0A920', fill:true}], h:200, fmt:function(x){ return x.toFixed(1); }}) +
    hbar('5 ★', 78, '#E0A920', '78%') + hbar('4 ★', 14, '#E0A920', '14%') + hbar('3 ★', 4, '#E0A920', '4%') + hbar('1–2 ★', 4, '#B3412F', '4%') + '</div>';
  h += '<div class="card"><div class="ch"><div><h3>Latest reviews</h3><div class="sub">What guests are saying</div></div>' + (v.unrep ? '<span class="tg t-slip">' + v.unrep + ' need' + (v.unrep === 1 ? 's' : '') + ' a reply</span>' : '') + '</div>' +
    rv.map(function(r){ return '<div class="rv"><div class="rh"><b>' + r[1] + ' <span class="stars">' + '★'.repeat(r[0]) + '<span style="color:#D5DBE2">' + '★'.repeat(5 - r[0]) + '</span></span></b><span class="rep ' + (r[4] ? 't-reg' : 't-slip') + '">' + (r[4] ? 'Replied' : 'Reply') + '</span></div><p>' + r[3] + '</p><small style="color:var(--mu)">' + r[2] + ' · Google</small></div>'; }).join('') +
    '<div class="ins">What guests mention most: <b>' + TOP[0] + '</b> (' + TOP[1] + '), <b>' + TOP[2] + '</b> (' + TOP[3] + '), <b>' + TOP[4] + '</b> (' + TOP[5] + '). Only complaint that repeats: <b>' + TOP[6] + '</b> (' + TOP[7] + ').</div></div></div>';
  h += '';
  return h;
}

/* ---------------- FORECAST ---------------- */
function pForecast(){
  var id = S.v, v = V[id], m = fcMap(id);
  wxLoad(v.area);
  var h = head('FORECAST · ' + v.name.toUpperCase(), 'What\'s coming at ' + v.name, '');
  // what a normal day looks like: the same weekday over the last 8 weeks (what the team is used to)
  var L = H[id].length;
  function norm(d){ var xs = H[id].slice(L - 56).filter(function(x){ return x.d.getDay() === d.getDay() && hol(x.d) === 1; }).map(function(x){ return x.cov; });
    return {mean:xs.reduce(function(a, b){ return a + b; }, 0) / xs.length}; }
  function mk(i){ var d = addD(TODAY, i), p = fcPast(id, d), st = norm(d), z = p.cov != null ? (p.cov - st.mean) / st.sd : 0;
    var pc = p.cov != null ? (p.cov - st.mean) / st.mean * 100 : 0, kind = pc >= 40 ? 'spike' : pc >= 10 ? 'busy' : 'normal', act = i < 0 ? m[d.toDateString()] : null, w = fcWx(d, v.area);
    return {d:d, i:i, cov:p.cov, tk:p.tk, years:p.years, sy:p.vals.filter(function(c){ return c >= st.mean * 1.4; }).length, ny:p.vals.length, z:z, kind:kind, quiet:pc <= -10, act:act, w:w, vsNorm:Math.round(pc)}; }
  var days = []; for (var i = 0; i < 7; i++) days.push(mk(i));
  var wd = (TODAY.getDay() + 6) % 7, week = []; for (i = -wd; i < 7 - wd; i++) week.push(mk(i));
  var t0 = days[0], yrs = t0.years, dnm = function(d, long){ return long ? ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()] : DN[d.getDay()]; };
  var nm = function(x){ return x.i === 0 ? 'today' : dnm(x.d, true); };
  var sch = days.filter(function(x){ return x.i > 0; }).map(function(x){ var k = schStarts(x.d); return k.length ? {d:x.d, i:x.i, k:k[0]} : null; }).filter(Boolean)[0];
  var fmtD = function(d){ return d.getDate() + ' ' + MN[d.getMonth()]; };
  // Your year: each month's average day of takings over the past years you uploaded, split into busy / steady / quiet
  var mS = [0,0,0,0,0,0,0,0,0,0,0,0], mN = mS.slice(), m0 = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
  H[id].forEach(function(x){ if (x.d < m0){ mS[x.d.getMonth()] += x.tk; mN[x.d.getMonth()]++; } });
  var mA = mS.map(function(t, k){ return mN[k] ? t / mN[k] : 0; }), rk = mA.map(function(a, k){ return k; }).sort(function(a, b){ return mA[b] - mA[a]; });
  var LVL = []; rk.forEach(function(k, r){ LVL[k] = r < 4 ? 'Busy' : r < 8 ? 'Steady' : 'Quiet'; });
  var cm = TODAY.getMonth(), nxt = (cm + 1) % 12;
  var wk0 = week.filter(function(x){ return x.i >= 0; });
  var rainy = wk0.filter(function(x){ return x.w.wet; }), spikes = wk0.filter(function(x){ return x.kind === 'spike'; }).sort(function(a, b){ return b.z - a.z; });
  var busy = wk0.filter(function(x){ return x.kind !== 'normal'; }), quietDay = wk0.find(function(x){ return x.i > 0 && x.quiet && hol(x.d) === 1; });
  // hero: after sunset it looks at tomorrow
  var eve = (function(){ var n = new Date(); return n.getHours() * 60 + n.getMinutes() >= 18 * 60 + 31; })(), hd = eve ? days[1] : days[0];
  var verdict = hd.kind === 'spike' ? 'A <em>big day</em> ahead.' : hd.kind === 'busy' ? 'A <em>busy day</em> ahead.' : hd.quiet ? 'A <em>quieter day</em> ' + (eve ? 'tomorrow' : 'today') + '.' : 'A <em>steady day</em> ahead.';
  var dw = TODAY.getDay();
  if ([4, 5].indexOf(dw) >= 0 && days.filter(function(x){ return [5, 6].indexOf(x.d.getDay()) >= 0 && x.i <= 3; }).every(function(x){ return x.kind !== 'normal'; })) verdict = 'A <em>busy weekend</em> is on its way.';
  else if ((dw === 6 || (dw === 0 && !eve)) && hd.kind !== 'normal') verdict = '<em>Busy weekend</em>: ' + (eve ? 'tomorrow' : 'today') + ' ~' + hd.cov + ' bookings.';
  h += '<div class="fqh ' + (function(){ var c = (LIVE[v.area] || {}).cur; return !c ? '' : !c.day ? 'sky-night' : c.c >= 51 ? 'sky-rain' : c.c >= 3 ? 'sky-cloud' : 'sky-day'; })() + '"><div class="fqglow"></div><div><div class="fqd">' + (eve ? 'TOMORROW · ' : '') + dnm(hd.d, true).toUpperCase() + ' ' + hd.d.getDate() + ' ' + MN[hd.d.getMonth()].toUpperCase() + '</div><div class="fqv">' + verdict + '</div>' +
    '<div class="fqc"><span>' + MN[cm] + ': ' + LVL[cm].toLowerCase() + ' month</span><span>' + MN[nxt] + ': ' + LVL[nxt].toLowerCase() + '</span>' + (sch ? '<span>' + SCHOOL[sch.k].who + ' holidays from ' + DN[sch.d.getDay()] + '</span>' : '') + '</div></div>' +
    '' + (function(){ var LW = LIVE[v.area] || {}, cur = LW.cur, td = t0.w, tm = days[1].w;
      if (!cur) return '<div class="fqw2"><div class="big"><div><div class="d">' + (LW.failed ? 'Weather not available right now' : 'Getting the weather for ' + v.area + '…') + '</div></div></div></div>';
      var night = !cur.day, wet = cur.c >= 51;
      var SUN = '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="#FCD34D" stroke="#FCD34D"/><g stroke="#FCD34D"><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>';
      var MOON = '<svg width="64" height="64" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="#E2E8F0"/><g fill="#FCD34D"><circle cx="17.5" cy="4.5" r=".9"/><circle cx="21" cy="8.5" r=".6"/><circle cx="14.5" cy="8" r=".5"/></g></svg>';
      var icon = wet ? wxIcon('rain', 64) : cur.c <= 1 ? (night ? MOON : SUN) : wxIcon(night && cur.c === 2 ? 'cloud' : wmo(cur.c), 64);
      var txt = wmoTxt(cur.c, night) + (night ? ' tonight' : ' now') + ' in ' + v.area, rn = night ? tm : td;
      return '<div class="fqw2"><div class="big">' + icon + '<div><div class="t">' + cur.t + '°</div><div class="d">' + txt + '</div></div></div><div class="row"><div>' + (night ? 'Rain tmrw' : 'Rain today') + '<b>' + (rn.pp != null ? rn.pp + '%' : '–') + '</b></div><div>Wind<b>' + cur.wind + ' km/h</b></div><div>' + (night ? 'Sunrise<b>' + (tm.sr || '–') : 'Sunset<b>' + (td.ss || '–')) + '</b></div></div><div class="wxlive">● Live weather</div></div>'; })() + '</div>';
  // three numbers
  var t7 = days.reduce(function(a, x){ return a + x.tk; }, 0);
  h += '<div class="fqn"><div class="card mini"><div class="ml">EXPECT ' + (eve ? 'TOMORROW' : 'TODAY') + '</div><div class="mv">~' + hd.cov + ' bookings</div><div class="ms ' + (hd.vsNorm >= 5 ? 'up' : hd.vsNorm <= -5 ? 'dn' : '') + '">' + (Math.abs(hd.vsNorm) < 5 ? 'About a normal ' + dnm(hd.d, true) + ' lately' : Math.abs(hd.vsNorm) + '% ' + (hd.vsNorm > 0 ? 'above' : 'below') + ' a normal ' + dnm(hd.d, true) + ' lately') + '</div></div>' +
    '<div class="card mini"><div class="ml">EXPECT IN TAKINGS</div><div class="mv">~Rp ' + rp(hd.tk) + '</div><div class="ms">About Rp ' + rp(hd.tk / hd.cov) + ' per treatment in past years</div></div>' +
    '<div class="card mini"><div class="ml">EXPECT NEXT 7 DAYS</div><div class="mv">Rp ' + rp(t7) + '</div><div class="ms">Takings, from the same days in past years</div></div></div>';
  // chart: this week vs past years
  var lbl = week.map(function(x){ return DN[x.d.getDay()]; }), usual = week.map(function(x){ return x.cov; }), so = week.map(function(x){ return x.i < 0 ? x.act : x.i === 0 ? x.cov : null; });
  var past = week.filter(function(x){ return x.i < 0; }), sumA = past.reduce(function(a, x){ return a + x.act; }, 0), sumU = past.reduce(function(a, x){ return a + x.cov; }, 0);
  var KC = {spike:'#C0524A', busy:'#0D9488', normal:'#C4973B'};
  // 7-day strip, this week Monday to Sunday
  var LV = {spike:['l-spike','Spike'], busy:['l-busy','Busy'], normal:['l-normal','Normal']};
  h += '<div class="card fcw"><div class="ch"><div><h3>This week</h3><div class="sub">Expected from the same days in past years, coloured against a normal day over the last 8 weeks · weather for ' + v.area + '</div></div>' + (past.length ? '<div class="fwk">' + past.length + ' day' + (past.length > 1 ? 's' : '') + ' in: <b>' + sumA + ' bookings</b> vs ' + sumU + ' usually</div>' : '') + '</div>' +
    '<div class="fwl">' + line({w:1100, labels:lbl, series:[{vals:usual, color:'#0D9488', fill:true, dots:week.map(function(x){ return KC[x.kind]; })}, {vals:so, color:'#0F1E2E', tags:week.map(function(x){ return x.i < 0; }), dots:week.map(function(x){ return x.i < 0 ? '#0F1E2E' : null; })}], h:150, cols:1, fmt:function(x){ return Math.round(x); }}) + '</div>' +
    '<div class="days">' + week.map(function(x){
    var sk = x.i > 0 ? schStarts(x.d) : [], tag = sk.length ? '<div class="fhol">' + SCHOOL[sk[0]].who + ' holidays</div>' : '';
    return '<div class="day k-' + x.kind + (x.i === 0 ? ' today' : '') + (x.i < 0 ? ' past' : '') + '">' + tag + '<div class="dn2">' + DN[x.d.getDay()].toUpperCase() + (x.i === 0 ? ' <span class="ftdy">TODAY</span>' : '') + '</div><div class="dd">' + x.d.getDate() + ' ' + MN[x.d.getMonth()] + '</div><div class="wx">' + (x.w.none ? '' : wxIcon(x.w.k, 46)) + '</div>' +
      '<div class="tp">' + (x.w.none ? '' : x.w.t + '°') + '</div><div class="rn">' + (x.w.none ? '' : x.w.wet ? x.w.mm + 'mm rain' : wmoTxt(x.w.c, false)) + '</div>' +
      (x.i < 0 ? '<div class="lvl l-done">' + x.act + ' booked</div>' : '<div class="gv">' + x.cov + ' <small>booked</small></div><div class="lvl ' + LV[x.kind][0] + '">' + (hol(x.d) < .9 ? 'Holiday' : LV[x.kind][1]) + '</div>') + '</div>'; }).join('') +
    '</div><div class="flg"><span><em style="background:#0D9488;height:3px"></em>Usual (' + yrs.length + ' years)</span>' + (past.length ? '<span><em style="background:#0F1E2E;height:3px"></em>Actual so far</span>' : '') + '<span><em style="background:#C0524A"></em>Spike</span><span><em style="background:#0D9488"></em>Busy</span><span><em style="background:#C4973B"></em>Normal</span></div></div>';
  // story cards
  var cards = [];
  if (sch) cards.push(['#0F1E2E', '#5EEAD4', '#CBD5E1', 'Heads up · ' + dnm(sch.d, true), schLabel(sch.k) + ' begin', 'From ' + dnm(sch.d, true) + ' ' + fmtD(sch.d) + '.']);
  var jn = function(a){ return a.length > 1 ? a.slice(0, -1).join(', ') + ' & ' + a[a.length - 1] : a[0]; }, spD = spikes.slice().sort(function(a, b){ return a.i - b.i; });
  if (spikes.length) cards.push(['#FBF3E2', '#8A6420', '#6B4E1A', 'Spike warning · ' + jn(spD.map(function(x){ return dnm(x.d, true); })), spD.length > 1 ? spD.length + ' spike days this week' : '+' + spD[0].vsNorm + '% above a normal ' + dnm(spD[0].d, true), spD.map(function(x){ return (spD.length > 1 ? '<b>' + dnm(x.d, true) + ':</b> ' : '') + 'expect around ' + x.cov + ' bookings, when a ' + dnm(x.d, true) + ' lately is usually about ' + Math.round(x.cov / (1 + x.vsNorm / 100)) + (x.sy >= 2 ? '. Spiked in ' + x.sy + ' of the last ' + x.ny + ' years' : '') + '.'; }).join(' ').replace(/^e/, 'E')]);
  var pSp = !spikes.length && week.find(function(x){ return x.i < 0 && x.kind === 'spike'; });
  if (pSp) cards.push(['#FBF3E2', '#8A6420', '#6B4E1A', 'Spike · ' + dnm(pSp.d, true), dnm(pSp.d, true) + ' spiked again', 'It brought ' + pSp.act + ' bookings, when a ' + dnm(pSp.d, true) + ' is usually about ' + Math.round(pSp.cov / (1 + pSp.vsNorm / 100)) + '. The same week spiked in ' + pSp.sy + ' of the last ' + pSp.ny + ' years, so plan for it next year.']);
  if (rainy.length && cards.length < 3) cards.push(['#EEF2F6', '#1E3A5F', '#334155', 'Rain · ' + rainy.slice(0, 2).map(function(x){ return x.i === 0 ? 'Today' : dnm(x.d, true); }).join(' & '), rainy.length > 1 ? 'A wet few days' : 'Rain on the way', 'Up to ' + Math.max.apply(null, rainy.map(function(x){ return x.w.mm; })) + 'mm expected.']);
  if (cards.length) h += '<div class="fqst">' + cards.map(function(c){ return '<div class="fqsc" style="background:' + c[0] + '"><div class="k" style="color:' + c[1] + '">' + c[3].toUpperCase() + '</div><h4 style="color:' + (c[0] === '#0F1E2E' ? '#fff' : '#0F1E2E') + '">' + c[4] + '</h4><p style="color:' + c[2] + '">' + c[5] + '</p></div>'; }).join('') + '</div>';
  // who's travelling + season
  var who = schSoon(TODAY, 28);
  var mcl = function(k){ return {Busy:'hi', Steady:'med', Quiet:''}[LVL[k]]; };
  h += '<div class="grid g2" style="margin-top:16px"><div class="card"><h3>School holidays</h3><div class="sub">On now or starting in the next 4 weeks</div><div class="fqwho">' + (who.length ? who.map(function(w){ return '<div class="fqwr"><span class="cc" style="background:' + (w.on ? '#0D9488' : '#1E3A5F') + '">' + w.k + '</span><div><b>' + schLabel(w.k) + '</b><small>' + (w.on ? 'On now, until ' + fmtD(w.end) : 'From ' + dnm(w.start) + ' ' + fmtD(w.start)) + '</small></div></div>'; }).join('') : '<p class="fqp">None in the next 4 weeks.</p>') + '</div></div>' +
    '<div class="card"><h3>Your year</h3><div class="sub">From your takings over the past ' + yrs.length + ' years</div><div class="fqm">' + ['J','F','M','A','M','J','J','A','S','O','N','D'].map(function(l, k){ return '<div class="' + mcl(k) + (k === TODAY.getMonth() ? ' now' : '') + '">' + l + '</div>'; }).join('') + '</div>' +
    '<div class="flg" style="margin-top:10px"><span><em style="background:#0D9488"></em>Busy</span><span><em style="background:#E9D5A6"></em>Steady</span><span><em style="background:#E2E8F0"></em>Quiet</span></div>' +
    '<p class="fqp">Your busiest months: <b>' + rk.slice(0, 3).map(function(k){ return MN[k]; }).join(', ') + '</b>. Quietest: <b>' + rk.slice(-3).reverse().map(function(k){ return MN[k]; }).join(', ') + '</b>.</p></div></div>';
  // what to do
  var todo = [];
  var top2 = busy.slice().sort(function(a, b){ return b.cov - a.cov; }).slice(0, 2), bz = busy.filter(function(x){ return top2.indexOf(x) >= 0 || x.kind === 'spike'; }).sort(function(a, b){ return a.i - b.i; });
  if (bz.length) todo.push(['Add an extra therapist on ' + jn(bz.map(function(x){ return dnm(x.d, true); })).replace(' & ', ' and '), bz.map(function(x){ return dnm(x.d, true) + ' around ' + x.cov + ' bookings'; }).join(', ') + ', busier than usual lately']);
  if (quietDay && todo.length < 4) todo.push(['Use ' + dnm(quietDay.d, true) + ' for therapist training', 'Usually one of the quieter days of the week']);
  h += '<div class="card" style="margin-top:16px"><h3>What to do this week</h3><div class="fqtd">' + todo.slice(0, 4).map(function(t){ return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('') + '</div></div>';
  h += '';
  return h;
}


/* School holidays and seasons: the same lists the real Mavis forecast (Teams) uses.
   WA and Singapore are official; UK and Indonesia are typical dates. Updated by Mavis each December. */
var SCHOOL = {
  WA:{who:'WA', adj:'Australians', official:1, w:[['2025-12-18','2026-02-01'],['2026-04-03','2026-04-19'],['2026-07-04','2026-07-19'],['2026-09-26','2026-10-11'],['2026-12-18','2027-01-31'],['2027-04-10','2027-04-25'],['2027-07-03','2027-07-18'],['2027-09-25','2027-10-10'],['2027-12-17','2028-01-31']]},
  SG:{who:'Singapore', adj:'Singaporeans', official:1, w:[['2026-03-14','2026-03-22'],['2026-05-30','2026-06-28'],['2026-09-05','2026-09-13'],['2026-11-21','2026-12-31'],['2027-03-13','2027-03-21'],['2027-05-29','2027-06-27'],['2027-09-04','2027-09-12'],['2027-11-20','2027-12-31']]},
  GB:{who:'UK', adj:'British families', official:0, w:[['2025-12-20','2026-01-04'],['2026-02-14','2026-02-22'],['2026-03-28','2026-04-12'],['2026-05-23','2026-05-31'],['2026-07-22','2026-09-02'],['2026-10-24','2026-11-01'],['2026-12-19','2027-01-03'],['2027-02-13','2027-02-21'],['2027-03-27','2027-04-11'],['2027-05-29','2027-06-06'],['2027-07-21','2027-09-01'],['2027-10-23','2027-10-31'],['2027-12-18','2028-01-03']]},
  ID:{who:'Indonesia', adj:'Indonesian families', official:0, w:[['2025-12-20','2026-01-04'],['2026-06-27','2026-07-12'],['2026-12-19','2027-01-03'],['2027-06-26','2027-07-11'],['2027-12-18','2028-01-02']]}
};
function ymd(d){ return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function pd(x){ var a = x.split('-'); return new Date(+a[0], a[1] - 1, +a[2], 12); }
function schLabel(k){ return SCHOOL[k].who + ' school holidays' + (SCHOOL[k].official ? '' : ' (typical)'); }
function schStarts(d){ var ds = ymd(d); return Object.keys(SCHOOL).filter(function(k){ return SCHOOL[k].w.some(function(w){ return w[0] === ds; }); }); }
function schSoon(from, n){ var a = ymd(from), b = ymd(addD(from, n)), out = [];
  Object.keys(SCHOOL).forEach(function(k){ SCHOOL[k].w.forEach(function(w){ if (w[0] <= a && w[1] >= a) out.push({k:k, on:1, end:pd(w[1])}); else if (w[0] > a && w[0] <= b) out.push({k:k, start:pd(w[0])}); }); });
  return out.sort(function(x, y){ return (x.on ? 0 : x.start) - (y.on ? 0 : y.start); }); }
function season(d){ var m = d.getMonth() + 1, dd = d.getDate(); if (m === 7 || m === 8 || (m === 12 && dd >= 20) || (m === 1 && dd <= 5)) return 'High'; if ((m >= 4 && m <= 6) || m === 9 || m === 10) return 'Medium'; return 'Low'; }
function nextSeason(d){ var now = season(d); for (var k = 1; k < 400; k++){ var x = addD(d, k); if (season(x) !== now) return {d:x, s:season(x)}; } }

/* ---------------- ANALYTICS ---------------- */
function pAnalytics(){
  var id = S.v, v = V[id], s = stats(id), R = RANGE[S.range], hh = H[id], L0 = hh.length, n = R.n, mob = innerWidth <= 860;
  var h = head('SALES · LAST ' + R.name.toUpperCase() + ' TO YESTERDAY', 'This year vs last year');
  var best = hh.slice(-n).reduce(function(a, b){ return b.tk > a.tk ? b : a; });
  // same days last year, lined up by weekday (364 days back)
  var cur = 0, lyT = 0, cc = 0, lc = 0; for (var i = L0 - n; i < L0; i++){ cur += hh[i].tk; lyT += hh[i - 364].tk; cc += hh[i].cov; lc += hh[i - 364].cov; }
  var diff = cur - lyT, ca = cur / (cc || 1), la = lyT / (lc || 1);
  h += '<div class="hero">' + k('TAKINGS', rp(cur), chg(pct(cur, lyT), 'on last year')) + k('SAME DAYS LAST YEAR', rp(lyT), (diff >= 0 ? '<span class="up">Rp ' + rp(diff) + ' ahead</span>' : '<span class="dn">Rp ' + rp(-diff) + ' behind</span>')) +
    k('TREATMENTS BOOKED', num(cc), chg(pct(cc, lc), 'on last year')) + k('AVG PER GUEST', rp(ca), chg(pct(ca, la), 'on last year')) + k('BEST DAY', DN[best.d.getDay()] + ' ' + best.d.getDate() + ' ' + MN[best.d.getMonth()], 'Rp ' + rp(best.tk), true) + '</div>';
  // 1. running total: are we ahead of last year?
  var lbl = [], ty = [], lyv = [], a1 = 0, a0 = 0;
  for (i = L0 - n; i < L0; i++){ a1 += hh[i].tk; a0 += hh[i - 364].tk; ty.push(a1); lyv.push(a0); var d = hh[i].d;
    lbl.push(S.range === 'w' ? DN[d.getDay()] : S.range === 'm' ? d.getDate() + ' ' + MN[d.getMonth()] : (d.getDate() <= 7 && (i === L0 - n || hh[i - 1].d.getMonth() !== d.getMonth()) ? MN[d.getMonth()] : '')); }
  if (S.range === 'm') lbl = lbl.map(function(x, j){ return j % 5 === 0 || j === n - 1 ? x : ''; });
  h += '<div class="card" style="margin-top:16px"><h3>Running total vs last year</h3><div class="sub">Takings added up day by day · last ' + R.lbl + ' against the same days last year</div>' +
    line({w:mob ? 520 : 1100, pr:20, labels:lbl, series:[{vals:lyv, color:'#9AA6B5', dash:true}, {vals:ty, color:'#0D9488', fill:true}], h:mob ? 280 : 250, zero:true}) +
    '<div class="lg"><span><i style="background:#0D9488"></i>This year</span><span><i style="background:#9AA6B5"></i>Last year</span></div>' +
    '</div>';
  // 2. month by month + spend per guest, both vs last year
  var ml = [], m1 = [], m0 = [], s1 = [], s0 = [];
  for (var q = 11; q >= 0; q--){ var md = new Date(TODAY.getFullYear(), TODAY.getMonth() - q, 1), t1 = 0, t0 = 0, c1 = 0, c0 = 0;
    for (var j = 0; j < L0; j++){ var x = hh[j], xm = x.d.getMonth(), xy = x.d.getFullYear();
      if (xm === md.getMonth() && xy === md.getFullYear()){ t1 += x.tk; c1 += x.cov; }
      else if (xm === md.getMonth() && xy === md.getFullYear() - 1 && (q > 0 || x.d.getDate() < TODAY.getDate())){ t0 += x.tk; c0 += x.cov; } }
    ml.push(MN[md.getMonth()]); m1.push(t1); m0.push(t0); s1.push(t1 / (c1 || 1)); s0.push(t0 / (c0 || 1)); }
  var up = m1.filter(function(x, i){ return x >= m0[i]; }).length, bi = 0; m1.forEach(function(x, i){ if (pct(x, m0[i]) > pct(m1[bi], m0[bi])) bi = i; });
  h += '<div class="grid g2"><div class="card"><h3>Month by month</h3><div class="sub">Each month vs the same month last year · ' + MN[TODAY.getMonth()] + ' so far</div>' +
    bars({w:560, labels:ml, series:[{vals:m0, color:'#D5DCE4'}, {vals:m1, color:'#0D9488'}], h:210}) +
    '<div class="lg"><span><i style="background:#0D9488"></i>This year</span><span><i style="background:#D5DCE4"></i>Last year</span></div>' +
    '<div class="ins">Up on last year in <b>' + up + ' of 12 months</b>. Biggest jump: ' + ml[bi] + ' (+' + pct(m1[bi], m0[bi]).toFixed(0) + '%).</div></div>';
  h += '<div class="card"><h3>Takings per treatment</h3><div class="sub">Average by month vs last year</div>' + line({w:560, labels:ml, series:[{vals:s0, color:'#9AA6B5', dash:true}, {vals:s1, color:'#C4973B', fill:true}], h:210}) +
    '<div class="lg"><span><i style="background:#C4973B"></i>This year</span><span><i style="background:#9AA6B5"></i>Last year</span></div>' +
    (function(p){ return Math.abs(p) >= 2 ? '<div class="ins">Each treatment brings in ' + Math.abs(p).toFixed(0) + '% ' + (p >= 0 ? 'more' : 'less') + ' than the same days last year.</div>' : ''; })(pct(ca, la)) + '</div></div>';
  // 3. days of the week vs last year + where the money comes from
  var dw = Array(7).fill(0), dl = Array(7).fill(0), dc = Array(7).fill(0); for (i = L0 - 91; i < L0; i++){ var g = hh[i].d.getDay(); dw[g] += hh[i].tk; dl[g] += hh[i - 364].tk; dc[g]++; }
  var order = [1,2,3,4,5,6,0], mx = 0; order.forEach(function(g){ dw[g] /= dc[g] || 1; dl[g] /= dc[g] || 1; mx = Math.max(mx, dw[g]); });
  h += '<div class="grid g2"><div class="card"><h3>Days of the week</h3><div class="sub">Average takings · last 90 days · change on last year</div>' +
    order.map(function(g){ var ch = pct(dw[g], dl[g]); return hbar(['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][g], dw[g] / mx * 100, dw[g] > mx * .75 ? '#0D9488' : '#9AA6B5', 'Rp ' + rp(dw[g]) + ' · <b style="color:' + (ch >= 0 ? '#0B7F74' : '#B3412F') + '">' + (ch >= 0 ? '+' : '') + ch.toFixed(0) + '%</b>'); }).join('') + '</div>';
  var fd = s.c.food, dr = s.c.tk - s.c.food, fp = Math.round(fd / (fd + dr) * 100), parts = [['Treatments', fp, '#0D9488'], ['Rituals', 100 - fp, '#C4973B']];
  h += '<div class="card"><h3>Group vs private</h3><div class="sub">Share of takings · last ' + R.lbl + ' · private is personal and ' + (id === 'c' ? 'couple' : 'duo') + '</div><div style="display:flex;gap:16px;align-items:center">' +
    donut(parts, rp(s.c.tk), 'takings') + '<div style="flex:1;font-size:13px">' + [['Treatments', fp, '#0D9488', fd], ['Rituals', 100 - fp, '#C4973B', dr]].map(function(p){ return '<div style="display:flex;gap:8px;align-items:center;margin:8px 0"><i style="width:10px;height:10px;border-radius:3px;background:' + p[2] + '"></i>' + p[0] + '<b style="margin-left:auto">' + p[1] + '% · Rp ' + rp(p[3]) + '</b></div>'; }).join('') + '</div></div>' +
    '<div class="ins">' + (fp >= 50 ? 'Group treatments bring' : 'Private sessions bring') + ' in ' + Math.max(fp, 100 - fp) + '% of takings.</div></div></div>';
  h += '';
  return h;
}

/* ---------------- DATA ---------------- */
function pData(){
  var id = S.v, v = V[id], yd = addD(TODAY, -1);
  var h = head('DATA · ' + v.name.toUpperCase(), 'Where the numbers come from', '');
  var I = {ads:'M3 11l16-6v14L3 13zM7 13v5', up:'M12 16V4M7 9l5-5 5 5M4 20h16', qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 20h1', till:'M4 2h16v20H4zM8 6h8M8 10h8M8 14h5', cal:'M3 4h18v17H3zM3 9h18M8 2v4M16 2v4', web:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18', g:'M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', ig:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', rec:'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'};
  var src = [['up','#1E3A5F','Past years (Mavis Bookings export)','Daily takings and bookings for the last 3 years · uploaded once','live','Loaded','3 years · Nov 2023 to yesterday'],
    ['qr','#0F1E2E','Member sign-up','Name, phone, email, birthday · every visit from the keyring scan','night','Preview','With Mavis Membership'],
    ['qr','#8E3E8C','Reception questionnaire','Rating, where from, age range, how they found you, comments, phone or email','night','Preview','With the stand at reception'],
    ['cal','#B3412F','Mavis Bookings (bookings and payments)','Every treatment, who booked it, vouchers sold, no-shows and late cancels','night','Nightly upload','Last upload ' + DN[yd.getDay()] + ' 23:48 · direct link if the API works out'],
    ['web','#33506F','Website','Visits, clicks to book','daily','Weekly','Added by Mavis every Monday'],
    ['g','#2F7D4F','Google','Searches, calls, directions, reviews, where you rank on 5 searches','daily','Weekly','Added by Mavis every Monday'],
    ['ig','#8E3E8C','Instagram','Reach, followers, accounts engaged, profile visits, best post','daily','Weekly','Added by Mavis every Monday'],
    ['ads','#C4973B','Ads (Meta + Google)','Spend and clicks for every ad','daily','Weekly','Added by Mavis every Monday'],
    ['rec','#0D9488','Therapist pay','Pay per treatment and the oils and products used · sets the margin on each treatment','live','Uploaded',MENU[id].length + ' treatments']];
  h += '<div class="grid g21" style="margin-top:0"><div class="card"><h3>Connected sources</h3><div class="sub">Everything ' + (MODE ? 'Mavis' : 'Intelligence') + ' reads from</div>' +
    src.map(function(x){ return '<div class="src"><div class="ic" style="background:' + x[1] + '"><svg viewBox="0 0 24 24"><path d="' + I[x[0]] + '"/></svg></div><div><div class="t">' + x[2] + '</div><div class="d">' + x[3] + '</div></div><div class="stt"><span class="pill ' + x[4] + '">' + x[5].toUpperCase() + '</span><br>' + x[6] + '</div></div>'; }).join('') + '</div>';
  h += '<div><div class="card"><h3>Upload today\'s Mavis Bookings file</h3><div class="sub">Export bookings and sales from Mavis Bookings, drop it here. About 30 seconds.</div><div class="drop" data-toast="Demo: in the real version the file is read and matched to guests"><b>Drop the file here</b>or tap to choose · .csv or .xlsx</div>' +
    '<div class="ins">If we can connect Mavis Bookings directly, this step goes away and it\'s live.</div></div>' +
    '<div class="card" style="margin-top:16px"><h3>Guest privacy</h3><div class="sub">Indonesia\'s data protection law (UU PDP)</div>' +
    '<div class="lb"><span class="r">' + ic(IC.check, '#0D9488') + '</span><div><b>Consent on sign-up</b><small>Every member ticks a box to join and get offers</small></div><b>100%</b></div>' +
    '<div class="lb"><span class="r">' + ic(IC.check, '#0D9488') + '</span><div><b>Opted out of offers</b><small>They stay members, they just don\'t get offers</small></div><b>' + num(v.members * .062) + '</b></div>' +
    '<div class="lb"><span class="r">' + ic(IC.check, '#0D9488') + '</span><div><b>Delete on request</b><small>A member can ask to be removed at any time</small></div><b>On</b></div></div></div></div>';
  h += '';
  return h;
}


/* ---------------- BACK OFFICE (demo) ---------------- */
var MODE = window.MV || null;
var ADD = MODE ? [['team','Teams'],['membership','Membership']] : [];
var CLUB = [], SETS = [], TGT = {};
var ADDICON = {settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z', club:'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z', team:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', bookings:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'};
function pAdd(){ var v = V[S.v], t = S.tab === 'team';
  var it = t ? [['One app for every spa','Team feed, chat and highlights for all the Sundari venues, in one place.'],['Schedule and events','Who\'s teaching, what\'s on and every workshop plan.'],['SOPs and training','How things are done, so new therapists learn the Sundari way.'],['Hiring','Post a job, collect applications, all in the app.']]
    : [['Mavis keyring','Each member gets a wooden keyring. The team scans it at reception.'],['Their own member page','Perks, events and deals on their phone. No app to download.'],['Know your regulars','Who comes in, how often, and whose birthday is this week. That\'s the Guests page here.'],['Offers that bring them back','A "we miss you" or birthday offer in two taps.']];
  var h = '<div class="hd"><div><div class="ey">ALSO FROM MAVIS · OWN APP</div><h1>' + (t ? 'Mavis Teams' : 'Mavis Membership') + '</h1></div></div><div class="bosub">' + (t ? 'For your therapists and front desk. Runs on its own.' : 'For your guests. It\'s what fills the Guests page in Insights.') + '</div>';
  h += '<div class="grid g2" style="margin-top:0">' + it.map(function(x){ return '<div class="card"><h3>' + x[0] + '</h3><div class="sub" style="margin-bottom:0">' + x[1] + '</div></div>'; }).join('') + '</div>';
  if (!t) h += '<div class="cta" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span>See the member page for Sundari</span><a class="bbtn" style="background:#fff;color:var(--navy)" href="https://app.getmavis.co/k/L1LATS" target="_blank" rel="noopener">Open the member page</a></div>';
  return h; }
ADDICON.membership = 'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 6-6s6 2 6 6M16 3.5a4 4 0 0 1 0 7M22 21c0-3-2-5-5-5.5';
var BOT = [['offers','Offers'],['rewards','Rewards'],['members','Members'],['send','Send a message']];
var BOICON = {app:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',offers:'M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',
  rewards:'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.2 13.9L7 23l5-3 5 3-1.2-9.1',
  members:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6',
  send:'M22 2L11 13M22 2l-7 20-4-9-9-4z'};
if (MODE){ ICON.quest = BOICON.quest = 'M9 3h6v3H9zM7 5H5v16h14V5h-2M8 11h8M8 15h5'; BOT = [['quest','Questionnaire']]; BOICON.design = 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'; }
var PERKS = ['15% off every treatment', '10% off spa products to take home', 'Free upgrade from 60 to 90 minutes on weekday massages', '10% off gift vouchers'], STAMPS = 10;
var WHO = [['all','Everyone'],['bd','Birthdays'],['slip',"Haven't been in 60 days"],['big','Big spenders'],['tour','Tourists back in Bali'],['vip','VIP level only']];
function whoName(k){ for (var i = 0; i < WHO.length; i++) if (WHO[i][0] === k) return WHO[i][1]; return 'Everyone'; }
var BO = {};
function bo(id){
  if (BO[id]) return BO[id];
  BO[id] = {
    offers:[
      {t:'Birthday treatment', d:'A free group treatment in your birthday week', who:'bd', until:'Always on', on:true},
      {t:'Book first', d:'Members book 48 hours before everyone else', who:'all', until:'Always on', on:true},
      {t:'We miss you', d:'A group treatment for Rp 180k on your next visit', who:'slip', until:'31 Jan', on:true},
      {t:'Back in Bali', d:'15% off your first private session back', who:'tour', until:'Always on', on:false}],
    per:10000, pts:1,
    tiers:[{n:'Member', r:'When you join', x:0, p:'10% off gift vouchers'}, {n:'Regular', r:'After', x:5, u:'treatments', p:'Book 48 hours before everyone else'}, {n:'VIP', r:'After Rp', x:15, u:'M spent', p:'Free grip socks and first look at new workshops'}],
    rw:[{n:'Free grip socks', p:300}, {n:'A free group treatment', p:600}, {n:'A free personal session', p:1500}],
    week:[], wopen:-1,
    edit:{}, extra:[], sel:0, open:-1, send:{aud:'slip', off:2, msg:'Hi {name}, it\'s been a while! Come back to ' + V[id].name + ' this month.'}
  };
  return BO[id];
}
function gm(id, i){ var b = bo(id), base = i < 1000 ? G[id][i] : b.extra[i - 1000]; var e = b.edit[i] || {}; var o = {}; for (var x in base) o[x] = base[x]; if (o.bday === undefined && o.bd !== null && o.bd !== undefined) o.bday = dshort(o.bd);
  if (o.wa === undefined && i < 1000){ var cc = {Australia:'+61 4', Indonesia:'+62 81', UK:'+44 7', Singapore:'+65 9', Japan:'+81 90', Korea:'+82 10'}[o.country] || '+1 4'; o.wa = cc + (10 + i * 7 % 89) + ' ••• ' + (100 + i * 37 % 899); }
  for (var y in e) o[y] = e[y]; return o; }
function allM(id){ var b = bo(id); return G[id].map(function(g){ return gm(id, g.i); }).concat(b.extra.map(function(g, j){ return gm(id, 1000 + j); })); }
function ptsOf(id, g){ var b = bo(id); return Math.floor(g.spent / b.per * b.pts) + (g.bonus || 0); }
function tierOf(id, g){ var b = bo(id), t = b.tiers; if (g.spent >= t[2].x * 1e6 || g.tier === 'VIP') return t[2]; if (g.v >= t[1].x || g.tier === 'Regular') return t[1]; return t[0]; }
function first(n){ return String(n).split(' ')[0]; }

/* phone preview */
function phone(id, inner, label, bare){
  var v = V[id];
  return '<div class="pvw"><div class="pvl">' + (label || 'What your guests see') + '</div><div class="pvf">' + (bare ? '' : '<div class="pvh" style="background:' + v.col + '"><b>' + v.name + '</b><span>MEMBERS CLUB</span></div>') + '<div class="pvb" id="pvb">' + inner + '</div></div></div>';
}
function gCard(id, g){
  if (MODE){ var st = (g.v + (g.bonus || 0)) % STAMPS, sv = (g.since || 'Mar') + ' ' + (g.v > 8 ? 2024 : 2025);
    return '<div class="pvhi">Hi ' + esc(first(g.n)) + '</div><div class="pvc gold"><div class="gc1"><span>MEMBER</span><b>' + esc(g.n) + '</b></div><div class="gc2"><div><small>Visits</small><b>' + (g.v + (g.bonus || 0)) + '</b></div><div><small>Member since</small><b>' + esc(sv) + '</b></div></div></div>' +
      '<div class="pvsec">YOUR VISITS</div><div class="stamps">' + Array.apply(null, Array(STAMPS)).map(function(_, i){ return '<i class="' + (i < st ? 'on' : '') + '"></i>'; }).join('') + '</div><div class="pvsm">' + (STAMPS - st) + ' more visits to a bottle of wine on us</div>' +
      '<div class="pvsec">YOUR MEMBERSHIP PERKS</div>' + PERKS.map(function(x){ return '<div class="pvt"><b>' + x + '</b></div>'; }).join(''); }
  var b = bo(id), t = tierOf(id, g), p = ptsOf(id, g), nx = b.rw.filter(function(r){ return r.p > p; }).sort(function(a, c){ return a.p - c.p; })[0];
  return '<div class="pvhi">Hi ' + esc(first(g.n)) + '</div><div class="pvc"><div class="pvtier"><span>' + esc(t.n) + '</span><b>' + num(p) + ' <small>points</small></b></div>' +
    (nx ? '<div class="pvbar"><i style="width:' + Math.min(100, p / nx.p * 100) + '%"></i></div><div class="pvsm">' + num(nx.p - p) + ' points to ' + esc(nx.n) + '</div>' : '<div class="pvsm">Every reward unlocked</div>') + '</div>';
}
function offerCards(id, hi, g){
  var b = bo(id), L = lists(id);
  var on = b.offers.map(function(o, i){ o._i = i; return o; }).filter(function(o){ return o.on && (o.t || o.d); });
  if (g) on = on.filter(function(o){ if (o.who === 'all') return true; if (o.who === 'vip') return tierOf(id, g).n === b.tiers[2].n; var f = L.filter(function(l){ return l[0] === o.who; })[0]; return f ? f[3](g) : false; });
  if (!on.length) return '<div class="pvempty">No offers turned on yet</div>';
  return on.map(function(o){ return '<div class="pvo' + (o._i === hi ? ' hi' : '') + '"><b>' + esc(o.t || 'New offer') + '</b><p>' + esc(o.d) + '</p><span>' + (g ? '' : 'For: ' + esc(whoName(o.who)) + ' · ') + esc(o.until) + '</span></div>'; }).join('');
}

/* screens */

function pApp(){ var v = V[S.v];
  var it = [['Their own app on their phone','Perks, deals and their member card in one place. No app store download.'],['Works with your card','Keep your members card and add a QR to it, or switch to a Mavis keyring.'],['Deals and events','Your team updates what\'s on this week, and members see it straight away.'],['Every visit counted','Scans feed straight into Insights, so you see who comes back and what they spend.']];
  var h = head('LOYALTY · ' + v.name.toUpperCase(), 'Member app', '') ;
  h += '<div class="bo"><div class="boL">' + it.map(function(x){ return '<div class="card"><h3>' + x[0] + '</h3><div class="sub" style="margin-bottom:0">' + x[1] + '</div></div>'; }).join('') +
    '<a class="bbtn big" style="display:block;text-align:center;text-decoration:none" href="about:blank" target="_blank" rel="noopener">Open it full screen</a></div>' +
    '<div class="pvw"><div class="pvl">The member app</div><div class="pvf app"><iframe src="about:blank" title="Member app" loading="lazy"></iframe></div></div></div>';
  return h; }
/* Questionnaire: example answers for each venue. Every number on the page is worked out from these. */
var QV = {
  a:{age:[12,38,30,14,6], stars:[.72,.22,.04,.02], contact:.7, offers:.74, from:[24,34,22,12,8],
     said:['Best massage I have had in Bali.','4|Loved it, but the 5pm slot was very busy.','Friend told me about it. Booking the flower bath next.','My therapist found every knot.','4|Great treatment, parking was hard.','So calm and clean.','Coming back tomorrow for a facial.','First time at Sundari, I feel amazing.']},
  b:{age:[14,40,28,12,6], stars:[.74,.2,.04,.02], contact:.68, offers:.76, from:[28,30,24,10,8],
     said:['Lovely light spa.','4|Wish there were more evening treatments.','Friend told me about it. The duo was so fun.','Private session was worth it.','4|Busy morning, still great.','Lovely teachers.','Coming back next week.','I feel stronger already.']},
  c:{age:[18,36,26,14,6], stars:[.7,.22,.05,.03], contact:.72, offers:.8, from:[6,70,8,10,6],
     said:['Best pilates in Denpasar.','4|Treatment started a bit late.','Friend told me about it. Booking the 3-pack.','The couple session was a great idea.','4|Evening treatments fill fast.','Very professional teachers.','Coming back on Saturday.','My posture is better already.']}
};
['d','e','f','g'].forEach(function(id){ QV[id] = {age:[20,38,26,12,4], stars:[.72,.22,.04,.02], contact:.74, offers:.8, from:[2,88,4,3,3], said:['Teachers are so patient.','4|Evening treatments fill fast.','Friend told me about it. Booking a 5-pack.','My posture is better already.','4|Treatment started a bit late.','Clean and calm spa.','Coming back on Saturday.','Best pilates in town.']}; });
var QAGE = ['Under 25', '25-34', '35-44', '45-54', '55+'], QFROM = ['Australia', 'Indonesia', 'Europe', 'Asia', 'Other'];
function qData(id){ var q = QV[id], c = per(id, 30), n = Math.round(c.cov * .05), r = rng(900 + id.charCodeAt(0) * 7), pick = function(w){ var t = w.reduce(function(a, b){ return a + b; }, 0), x = r() * t; for (var i = 0; i < w.length; i++){ x -= w[i]; if (x < 0) return i; } return w.length - 1; };
  var A = []; for (var i = 0; i < n; i++){ var st = 5 - pick(q.stars), con = r() < q.contact; A.push({st:st, age:pick(q.age), from:pick(q.from), con:con, off:con && r() < q.offers, said:''}); var last = A[A.length - 1]; if (r() < .22){ var cm = q.said[A.filter(function(a){ return a.said; }).length % q.said.length], m = /^(\d)\|/.exec(cm); last.said = cm.replace(/^\d\|/, ''); last.st = m ? +m[1] : 5; } }
  var cnt = function(f){ return A.filter(f).length; }, ages = QAGE.map(function(x, k){ return Math.round(cnt(function(a){ return a.age === k; }) / n * 100); });
  return {n:n, cov:c.cov, avg:A.reduce(function(a, b){ return a + b.st; }, 0) / n, con:cnt(function(a){ return a.con; }), off:cnt(function(a){ return a.off; }), ages:ages, said:A.filter(function(a){ return a.said; }).slice(0, 3)}; }
function pQuest(){ var id = S.v, v = V[id], q = qData(id), n = q.n;
  var h = head('QUESTIONNAIRE · LAST 30 DAYS', 'What guests tell you', '') ;
  h += '<div class="hero">' + k('ANSWERS', num(n), '1 in ' + Math.round(q.cov / n) + ' treatments') + k('AVERAGE RATING', q.avg.toFixed(1) + ' ★', 'out of 5') + k('LEFT PHONE OR EMAIL', Math.round(q.con / n * 100) + '%', num(q.con) + ' new contacts') + k('HAPPY TO GET OFFERS', Math.round(q.off / n * 100) + '%', num(q.off) + ' guests') + '</div>';
  var stp = [['Scan the stand', 'It sits at reception, for guests on the way out of treatment.'], ['Four questions, 30 seconds', 'Rating, where they\'re from, age range, how they found you. Plus a comment if they want.'], ['Leave a phone or email', 'Optional. They tick a box if they\'re happy to hear from you.']];
  h += '<div class="bo"><div class="boL"><div class="card qcube"><div><h3>How it works</h3>' + stp.map(function(x, i){ return '<div class="lb"><span class="r">' + (i + 1) + '</span><div><b>' + x[0] + '</b><small>' + x[1] + '</small></div></div>'; }).join('') + '</div></div>' +
    '<div>' +
    '<div class="card"><h3>Age range</h3><div class="sub">Last 30 days</div>' + QAGE.map(function(x, k){ return hbar(x, q.ages[k] / Math.max.apply(null, q.ages) * 100, '#C4973B', q.ages[k] + '%'); }).join('') + '</div></div>' +
    '<div class="card"><h3>What they said</h3><div class="sub">Latest answers</div>' + q.said.map(function(a){ return [a.st, QFROM[a.from] + ' · ' + QAGE[a.age], a.said]; }).map(function(r){ return '<div class="rv"><div class="rh"><b><span class="stars">' + '★'.repeat(r[0]) + '<span style="color:#D5DBE2">' + '★'.repeat(5 - r[0]) + '</span></span></b><small style="color:var(--mu)">' + r[1] + '</small></div><p>' + r[2] + '</p></div>'; }).join('') +
    (function(){ var best = 0, k0 = 0; for (var k = 0; k < 4; k++) if (q.ages[k] + q.ages[k + 1] > best){ best = q.ages[k] + q.ages[k + 1]; k0 = k; } return best >= 60 ? '<div class="ins">' + 'Guests aged ' + ['under 35', '25-44', '35-54', '45 and over'][k0] + ' are ' + best + '% of guests who answered. Aim your ads there.</div>' : ''; })() + '</div></div>' +
    phone(id, qPrev(id), 'What guests see after scanning', true).replace('class="pvf"', 'class="pvf dark"') + '</div>';
  h += '';
  return h; }
function qPrev(id){ var v = V[id], ch = function(a, on){ return '<div class="qch">' + a.map(function(x){ return '<span' + (x === on ? ' class="on"' : '') + '>' + x + '</span>'; }).join('') + '</div>'; };
  return '<div class="dk-h">' + '<img src="https://app.getmavis.co/demo-guest/p-lil-logo.png" alt="" style="border-radius:50%;padding:0">' + '<div><b>' + v.area.toUpperCase() + '</b><span>30 SECONDS</span></div></div><div class="dk-hi">How was your treatment?</div>' +
    '<div class="qst">★★★★<span>★</span></div>' +
    '<div class="dk-s">WHERE ARE YOU FROM?</div>' + ch(['Australia', 'Indonesia', 'Europe', 'Asia', 'Other'], 'Indonesia') +
    '<div class="dk-s">AGE RANGE</div>' + ch(['Under 25', '25-34', '35-44', '45-54', '55+'], '35-44') +
    '<div class="dk-s">HOW DID YOU FIND US?</div>' + ch(['Instagram', 'Google', 'Friend', 'Hotel or villa', 'Walking by'], 'Friend') +
    '<div class="dk-s">ANYTHING TO TELL US? (OPTIONAL)</div><div class="qin qtx">Your comment</div><div class="dk-s">STAY IN TOUCH (OPTIONAL)</div><div class="qin">Phone or email</div><div class="qok"><i></i>Happy to hear about events and offers</div><div class="qgo">Send</div>'; }
var SET = {tg:{}, cap:{}, wa:[['Stephen', 1], ['Finance controller', 1], ['Head of marketing', 0]], ev:[['Mid Dec to late Jan', 'Aussie summer school holidays', 'Busy', 'Automatic'], ['Thu 24 Dec', 'Christmas Dinner', 'Very busy', 'From your events'], ['Fri 25 Dec', 'Christmas Lunch', 'Very busy', 'From your events'], ['Thu 31 Dec', "New Year's Eve Feast", 'Very busy', 'From your events']], ro:[['Owner', [1,1,1,1,1]], ['Finance', [1,0,1,0,1]], ['Head of marketing', [0,1,0,1,1]], ['Managers', [1,1,1,1,0]], ['Floor staff', [0,1,0,0,0]]]};
function capOf(id){ return SET.cap[id] || Math.round(per(id, 30).cov / 30 * 3.4 / 10) * 10; }
function pSet(){ var id = S.v, v = V[id], t0 = monthLY(id, TODAY.getFullYear(), TODAY.getMonth()) * 1.1;
  var on = function(x){ return '<span class="son">Shows on: ' + x + '</span>'; };
  var h = head('SETTINGS · ' + v.name.toUpperCase(), 'Your settings', '') + '';
  h += '<div class="lockw"><div class="lockbox"><h3>To be designed with you</h3></div><div class="lockin" aria-hidden="true">';
  h += '<div class="grid g2" style="margin-bottom:16px">';
  h += '<div class="card"><h3>Monthly targets</h3>' + on('Overview, the target bar') + ['Dec', 'Jan', 'Feb'].map(function(m, i){ return '<div class="srow"><b>' + m + (i ? ' 2027' : ' 2026') + '</b><label class="sin">Rp<input' + (i ? '' : ' data-st0') + ' value="' + (i ? rp(t0 * [1, .82, .78][i]) : rp(TGT[id] || t0)) + '"></label></div>'; }).join('') + '</div>';
  h += '<div class="card"><h3>Most guests in a night</h3>' + on('Forecast, how full each day is') + '<div class="srow"><div><b>' + v.name + '</b><small>All tables, both sittings</small></div><label class="sin"><input data-cap value="' + capOf(id) + '"> guests</label></div>' +
    '<div class="snote">Change this when you add tables or open a new area.</div></div></div>';
  var cols = ['Overview & Sales', 'Guests', 'Menu', 'Marketing', 'Settings'];
  h += '<div class="grid g2" style="margin-bottom:16px"><div class="card"><h3>Who sees what</h3>' + on('what each login can open') + '<table class="stab who"><tr><th></th>' + cols.map(function(c){ return '<th>' + c.toUpperCase() + '</th>'; }).join('') + '</tr>' +
    SET.ro.map(function(r, ri){ return '<tr><td><b>' + r[0] + '</b></td>' + r[1].map(function(o, ci){ return '<td><button class="stg' + (o ? ' on' : '') + '" data-sr="' + ri + '" data-sci="' + ci + '"' + (ri === 0 ? ' disabled' : '') + '></button></td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  h += '<div class="card"><h3>Weekly WhatsApp</h3>' + on('the Weekly WhatsApp on Overview') + '<div class="sub" style="margin-top:6px">Who gets it, once a week</div>' + SET.wa.map(function(w, i){ return '<div class="srow"><b>' + w[0] + '</b><button class="stg' + (w[1] ? ' on' : '') + '" data-wr="' + i + '"' + (i === 0 ? ' disabled' : '') + '></button></div>'; }).join('') + '</div></div>';
  h += '<div class="card"><h3>Food costs</h3>' + on('Menu, the profit on each dish') + '<div class="sub" style="margin-top:6px">Comes from the recipes in Mavis Teams.</div><table class="stab cost"><tr><th>DISH</th><th class="spc">PRICE</th><th>COST TO MAKE</th><th>PROFIT A PLATE</th></tr>' +
    MENU[id].filter(function(m){ return m[1] === 'Food'; }).slice(0, 6).map(function(m){ var mi = MENU[id].indexOf(m), pr = m[3] * 1000, c = Math.round(pr * m[4] / 100 / 1000) * 1000; return '<tr><td><b>' + esc(m[0]) + '</b><small class="spm">Rp ' + rp(pr) + '</small></td><td class="spc">Rp ' + rp(pr) + '</td><td><label class="sin">Rp<input data-sc="' + mi + '" data-pr="' + pr + '" value="' + num(c / 1000) + 'k"></label></td><td class="sp" id="sp' + mi + '">Rp ' + rp(pr - c) + ' <small>' + Math.round((pr - c) / pr * 100) + '%</small></td></tr>'; }).join('') + '</table></div>';
  h += '</div></div>';
  return h; }
document.addEventListener('input', function(e){ var c = e.target.closest('[data-sc]'); if (!c) return; var pr = +c.dataset.pr, k = parseFloat(c.value.replace(/[^0-9.]/g, '')) * 1000 || 0, mi = +c.dataset.sc; MENU[S.v][mi][4] = k / pr * 100; var o = $('sp' + mi); if (o) o.innerHTML = 'Rp ' + rp(pr - k) + ' <small>' + Math.round((pr - k) / pr * 100) + '%</small>'; });
document.addEventListener('change', function(e){ if (e.target.closest('[data-sc]')) toast('Saved. Menu now uses this cost'); if (e.target.hasAttribute && e.target.hasAttribute('data-st0')){ var t = e.target.value.trim().toUpperCase(), n0 = parseFloat(t.replace(/[^0-9.]/g, '')); if (n0){ TGT[S.v] = n0 * (/M/.test(t) ? 1e6 : n0 < 1000 ? 1e9 : 1); toast('Saved. Overview now uses this target'); } } if (e.target.hasAttribute && e.target.hasAttribute('data-cap')){ var n = parseInt(e.target.value.replace(/[^0-9]/g, ''), 10); if (n){ SET.cap[S.v] = n; toast('Saved. Forecast now uses ' + n + ' guests'); } } });
document.addEventListener('click', function(e){ var b = e.target.closest('[data-wr]'); if (!b || b.disabled) return; var w = SET.wa[+b.dataset.wr]; w[1] = w[1] ? 0 : 1; b.classList.toggle('on'); });
document.addEventListener('click', function(e){ var b = e.target.closest('[data-sr]'); if (!b || b.disabled) return; var r = SET.ro[+b.dataset.sr][1], i = +b.dataset.sci; r[i] = r[i] ? 0 : 1; b.classList.toggle('on'); });
function pClub(){ var v = V[S.v];
  var q = [['How do people join today?','A sign-up form, at the table, online, or not at all yet?'],['What do members get?','A card, a discount, points, or something else?'],['Do you have their details?','Phone numbers or emails, and are they happy to get offers?'],['How do offers go out now?','WhatsApp, email blasts, Instagram, or nothing yet?'],['Who looks after it?','Marketing, the managers, or nobody in particular?']];
  var h = '<div class="hd"><div><div class="ey">MEMBERS · TO AGREE TOGETHER</div><h1>Let\'s work out your members club</h1></div></div><div class="bosub">Every business is different, so before building anything we\'d sit down and agree how yours should work.</div>';
  h += '<div class="card"><h3>What we need to know</h3><div class="sub">A few questions for our first sit-down</div>' + q.map(function(x, i){ return '<div class="lb"><span class="r">' + (i + 1) + '</span><div><b>' + x[0] + '</b><small>' + x[1] + '</small></div></div>'; }).join('') + '</div>';
  h += '<div class="card" style="margin-top:16px"><h3>Then we can choose</h3><div class="sub">Keep it simple, or go all in</div>' +
    '<div class="lb"><span class="r">' + ic(IC.check, '#0D9488') + '</span><div><b>Keep your current club</b><small>We connect it to Insights so you can see who comes back.</small></div></div>' +
    '<div class="lb"><span class="r">' + ic(IC.check, '#0D9488') + '</span><div><b>Move it onto Mavis Membership</b><small>Members get the app, with your card or a keyring. See Member app above.</small></div></div></div>';
  return h; }

function boHead(title, sub){ var v = V[S.v]; return head((MODE ? 'LOYALTY · ' : 'BACK OFFICE · ') + v.name.toUpperCase(), title, '') + '<div class="bosub">' + sub + '</div>'; }
var EXN = '';
function pOffers(){ var id = S.v, b = bo(id);
  var h = boHead('Offers', 'Your team adds and changes offers here. Members see them on their member page straight away.');
  h += '<div class="bo"><div class="card boL"><div class="ch"><div><h3>Your offers</h3><div class="sub">Tap an offer to change it</div></div><button class="bbtn" id="addO">+ New offer</button></div><div id="olist">' + oList(id) + '</div></div>' +
    phone(id, oPrev(id), 'What everyone sees') + '</div>';
  return h; }
function oList(id){ var b = bo(id);
  return b.offers.map(function(o, i){
    var row = '<div class="orow' + (b.open === i ? ' open' : '') + '"><button class="ohd" data-o="' + i + '"><div><b>' + esc(o.t || 'New offer') + '</b><span>' + esc(whoName(o.who)) + ' · ' + esc(o.until) + '</span></div></button><button class="tgl' + (o.on ? ' on' : '') + '" data-tg="' + i + '" aria-label="On or off"><i></i></button></div>';
    if (b.open === i) row += '<div class="ofm"><label>Name<input data-f="t" value="' + esc(o.t) + '" placeholder="e.g. Steak night"></label><label>What they get<textarea data-f="d" rows="2" placeholder="e.g. 20% off all steaks">' + esc(o.d) + '</textarea></label>' +
      '<div class="two"><label>Who gets it<select data-f="who">' + WHO.map(function(w){ return '<option value="' + w[0] + '"' + (o.who === w[0] ? ' selected' : '') + '>' + w[1] + '</option>'; }).join('') + '</select></label><label>Until<input data-f="until" value="' + esc(o.until) + '" placeholder="e.g. 31 Jan"></label></div>' +
      '<div class="frow"><button class="bbtn" data-done>Done</button><button class="lnk del" data-del="' + i + '">Delete offer</button></div></div>';
    return row; }).join(''); }
function oPrev(id){ var b = bo(id); return '<div class="pvhi">Offers for you</div>' + offerCards(id, b.open); }

function pRewards(){ var id = S.v, b = bo(id);
  var h = boHead('Rewards', 'Set how guests earn points, the levels and what points can buy. Change it any time.');
  h += '<div class="bo"><div class="boL"><div class="card"><h3>Points</h3><div class="sub">How guests earn them</div><div class="ptl">Guests earn <input class="nin" data-p="pts" type="number" min="1" value="' + b.pts + '"> point' + (b.pts > 1 ? 's' : '') + ' for every Rp <input class="nin w" data-p="per" type="number" min="1000" step="1000" value="' + b.per + '"> spent</div></div>' +
    '<div class="card"><h3>Levels</h3><div class="sub">Guests move up on their own</div>' + b.tiers.map(function(t, i){ return '<div class="tier"><div class="trow"><input class="tn" data-t="' + i + '" data-k="n" value="' + esc(t.n) + '"><span class="tr">' + esc(t.r) + (i ? ' <input class="nin" type="number" min="1" data-t="' + i + '" data-k="x" value="' + t.x + '"> ' + t.u : '') + '</span></div><input class="tp" data-t="' + i + '" data-k="p" value="' + esc(t.p) + '" placeholder="What they get"></div>'; }).join('') + '</div>' +
    '<div class="card"><div class="ch"><div><h3>Rewards</h3><div class="sub">What points can buy</div></div><button class="bbtn" id="addR">+ Add</button></div><div id="rlist">' + rList(id) + '</div></div></div>' +
    phone(id, rPrev(id), 'What ' + first(gm(id, 0).n) + ' sees') + '</div>';
  return h; }
function rList(id){ return bo(id).rw.map(function(r, i){ return '<div class="rrow"><input data-r="' + i + '" data-k="n" value="' + esc(r.n) + '" placeholder="Reward"><input class="nin" type="number" min="1" data-r="' + i + '" data-k="p" value="' + r.p + '"><span>pts</span><button class="xbtn" data-rd="' + i + '" aria-label="Remove">×</button></div>'; }).join(''); }
function rPrev(id){ var b = bo(id), g = gm(id, 0), p = ptsOf(id, g);
  return gCard(id, g) + '<div class="pvsec">YOUR LEVEL</div>' + b.tiers.map(function(t){ var me = t.n === tierOf(id, g).n; return '<div class="pvt' + (me ? ' me' : '') + '"><b>' + esc(t.n) + (me ? ' · you' : '') + '</b><span>' + esc(t.p) + '</span></div>'; }).join('') +
    '<div class="pvsec">SPEND YOUR POINTS</div>' + b.rw.slice().sort(function(a, c){ return a.p - c.p; }).map(function(r){ var ok = p >= r.p; return '<div class="pvr' + (ok ? ' ok' : '') + '"><b>' + esc(r.n || 'Reward') + '</b><span>' + (ok ? 'Ready to use' : num(r.p - p) + ' to go') + '</span></div>'; }).join(''); }


function pDesign(){ var id = S.v, b = bo(id);
  var h = boHead('Edit member app', 'Change deals and events here. The phone on the right shows exactly what members see, straight away.');
  h += '<div class="bo"><div class="boL">' + EXN + '<div class="card"><div class="ch"><div><h3>This week</h3><div class="sub">Deals and events on the members\' page. Tap one to change it</div></div><button class="bbtn" id="addW">+ Add</button></div><div id="wlist">' + wList(id) + '</div></div></div>' +
    phone(id, wPrev(id), 'What members see', true).replace('class="pvf"', 'class="pvf dark"') + '</div>';
  return h; }
function wList(id){ var b = bo(id);
  return b.week.map(function(o, i){
    var row = '<div class="orow' + (b.wopen === i ? ' open' : '') + '"><button class="ohd" data-w="' + i + '"><div><b>' + esc(o.t || 'New') + '</b><span>' + o.k + ' · ' + esc(o.w) + '</span></div></button><button class="tgl' + (o.on ? ' on' : '') + '" data-wt="' + i + '" aria-label="Show or hide"><i></i></button></div>';
    if (b.wopen === i) row += '<div class="ofm"><div class="two"><label>Type<select data-wf="k"><option' + (o.k === 'Deal' ? ' selected' : '') + '>Deal</option><option' + (o.k === 'Event' ? ' selected' : '') + '>Event</option></select></label><label>When<input data-wf="w" value="' + esc(o.w) + '" placeholder="e.g. Every Friday"></label></div>' +
      '<label>Name<input data-wf="t" value="' + esc(o.t) + '" placeholder="e.g. Steak night"></label><label>Details<textarea data-wf="d" rows="2" placeholder="e.g. 20% off all steaks">' + esc(o.d) + '</textarea></label>' +
      '<div class="frow"><button class="bbtn" data-wdone>Done</button><button class="lnk del" data-wdel="' + i + '">Delete</button></div></div>';
    return row; }).join(''); }
function wPrev(id){ var b = bo(id), v = V[id], on = b.week.map(function(o, i){ o._i = i; return o; }).filter(function(o){ return o.on; });
  var card = function(o){ return '<div class="dk-c' + (o._i === b.wopen ? ' hi' : '') + '">' + (o.img ? '<div class="dk-img" style="background-image:url(/shelter-insights/img/' + o.img + ')"></div>' : '') + '<div class="dk-t"><small>' + (o.k === 'Event' ? 'EVENT' : 'DEAL') + ' · ' + esc(o.w) + '</small><b>' + esc(o.t || 'New') + '</b><p>' + esc(o.d) + '</p></div></div>'; };
  var ev = on.filter(function(o){ return o.k === 'Event'; }), dl = on.filter(function(o){ return o.k === 'Deal'; });
  return '<div class="dk-h">' + (v.id === 'a' ? '<img src="/shelter-insights/img/sh-wordmark.png" alt="Shelter" style="height:14px;width:auto;background:none;padding:0;border-radius:0">' : '<img src="https://app.getmavis.co/demo-guest/p-nalu-logo.png" alt="" style="border-radius:50%;padding:0">') + '<div><b>' + v.area.toUpperCase() + '</b><span>MEMBERS CLUB</span></div></div><div class="dk-hi">' + (function(){ var hh = new Date().getHours(); return hh < 12 ? 'Good morning' : hh < 18 ? 'Good afternoon' : 'Good evening'; })() + ', Sarah</div>' +
    (on.length ? (ev.length ? '<div class="dk-s">EVENTS</div>' + ev.map(card).join('') : '') + (dl.length ? '<div class="dk-s">DEALS THIS WEEK</div>' + dl.map(card).join('') : '') : '<div class="pvempty">Nothing on this week yet</div>'); }

function pMembers(){ var id = S.v, b = bo(id);
  var h = boHead('Members', MODE ? 'Find a member, fix their details or add a missed visit. New members can be added by the team too.' : 'Find a member, fix their details or give them points. New members can be added by the team too.');
  h += '<div class="bo"><div class="boL">' + (MODE ? EXN : '') + '<div class="card"><div class="ch"><div><h3>' + num(V[id].members + b.extra.length) + ' members</h3><div class="sub">Search to find anyone</div></div><button class="bbtn" id="addM">+ Add member</button></div>' +
    '<input class="srch" id="mq" placeholder="Search by name or country…"><div class="mlist" id="mlist"></div><div id="mform"></div></div></div>' +
    phone(id, mPrev(id), 'What ' + esc(first(gm(id, b.sel).n)) + ' sees') + '</div>';
  return h; }
function mRows(id, q){ q = (q || '').toLowerCase(); var b = bo(id);
  return allM(id).filter(function(g){ return !q || (g.n + ' ' + g.country).toLowerCase().indexOf(q) >= 0; }).slice(0, 40).map(function(g){ var t = tierOf(id, g);
    return '<button class="mrow' + (g.i === b.sel ? ' on' : '') + '" data-m="' + g.i + '"><span class="av" style="background:' + AVC[g.i % 7] + '">' + ini(g.n) + '</span><b>' + esc(g.n) + '</b><span class="mm">' + (MODE ? (g.v + (g.bonus || 0)) + ((g.v + (g.bonus || 0)) === 1 ? ' visit' : ' visits') : num(ptsOf(id, g)) + ' pts') + '</span>' + (MODE ? '' : '<span class="tg ' + (t === bo(id).tiers[2] ? 't-vip' : t === bo(id).tiers[1] ? 't-reg' : 't-new') + '">' + esc(t.n) + '</span>') + '</button>'; }).join(''); }
function mForm(id){ var b = bo(id), g = gm(id, b.sel);
  return '<div class="ofm mf"><div class="sec">EDIT ' + esc(first(g.n)).toUpperCase() + '</div><label>Name<input data-mf="n" value="' + esc(g.n) + '"></label>' +
    '<div class="two"><label>Birthday<input data-mf="bday" value="' + esc(g.bday || '') + '" placeholder="e.g. 14 Mar"></label><label>Phone<input data-mf="wa" value="' + esc(g.wa || '') + '" placeholder="+61 …"></label></div>' +
    '<label>Good to know<input data-mf="note" value="' + esc(g.note || '') + '"></label>' +
    (MODE ? '<label>Visits<div class="pp"><button data-pt="-1">−1</button><b>' + (g.v + (g.bonus || 0)) + '</b><button data-pt="1">+1</button><span class="pvsm" style="color:var(--mu)">Add a visit that was missed</span></div></label>' :
    '<div class="two"><label>Level<select data-mf="tier"><option value="">Automatic</option>' + b.tiers.slice(1).map(function(t){ return '<option' + (g.tier === t.n ? ' selected' : '') + '>' + esc(t.n) + '</option>'; }).join('') + '</select></label><label>Give points<div class="pp"><button data-pt="-50">−50</button><b>' + (g.bonus ? (g.bonus > 0 ? '+' : '') + g.bonus : '0') + '</b><button data-pt="50">+50</button></div></label></div>') +
    '<button class="bbtn" data-save>Save</button></div>'; }
function mPrev(id){ var b = bo(id), g = gm(id, b.sel); if (MODE) return gCard(id, g) + (g.note ? '<div class="pvsm" style="margin-top:10px">Only the team sees "Good to know" notes</div>' : ''); return gCard(id, g) + '<div class="pvsec">YOUR OFFERS</div>' + offerCards(id, -1, g) + (g.note ? '<div class="pvsm" style="margin-top:10px">Only the team sees "Good to know" notes</div>' : ''); }

function pSend(){ var id = S.v, b = bo(id), s = b.send, L = lists(id);
  var aud = [['all', num(V[id].members + b.extra.length), 'All members']].concat(L.map(function(l){ return [l[0], String(l[1]).replace(/<[^>]+>/g, '').trim(), l[2]]; }));
  var h = boHead('Send a message', 'Pick who, add an offer if you like, write the message. It goes out on WhatsApp with each guest\'s first name.');
  h += '<div class="bo"><div class="boL"><div class="card"><h3>1. Who gets it</h3><div class="sub">Lists update on their own every night</div><div class="aud" id="aud">' + aud.map(function(a){ return '<button class="au' + (s.aud === a[0] ? ' on' : '') + '" data-a="' + a[0] + '" data-n="' + a[1] + '"><b>' + a[1] + '</b><span>' + a[2] + '</span></button>'; }).join('') + '</div></div>' +
    '<div class="card"><h3>2. Add an offer</h3><div class="sub">Optional. Comes from your Offers page</div><select class="sel" id="soff"><option value="-1">No offer</option>' + b.offers.map(function(o, i){ return o.on ? '<option value="' + i + '"' + (s.off === i ? ' selected' : '') + '>' + esc(o.t) + '</option>' : ''; }).join('') + '</select></div>' +
    '<div class="card"><h3>3. Write the message</h3><div class="sub">{name} turns into each guest\'s first name</div><textarea class="msg" id="smsg" rows="4">' + esc(s.msg) + '</textarea>' +
    '<button class="bbtn big" id="sgo"></button></div></div>' + phone(id, sPrev(id), 'What they get on WhatsApp', true) + '</div>';
  return h; }
function sPrev(id){ var b = bo(id), s = b.send, L = lists(id), f = L.filter(function(l){ return l[0] === s.aud; })[0];
  var g = allM(id).filter(function(x){ return !f || f[3](x); })[0] || gm(id, 0), o = b.offers[s.off];
  var msg = esc(s.msg).replace(/\{name\}/g, '<b>' + esc(first(g.n)) + '</b>');
  return '<div class="wsend"><div class="wah">' + V[id].name + '</div><div class="wab">' + msg + (o && o.on && s.off >= 0 ? '<div class="wao"><b>' + esc(o.t) + '</b><span>' + esc(o.d) + '</span><i>Show this at the table · ' + esc(o.until) + '</i></div>' : '') + '<em>' + ('0' + TODAY.getHours()).slice(-2) + ':00</em></div></div>'; }

/* binding */
function boBind(){ var id = S.v, b = bo(id), m = $('main');
  function pv(html){ var p = $('pvb'); if (p) p.innerHTML = html; }
  if (S.tab === 'offers'){
    function redraw(){ $('olist').innerHTML = oList(id); pv(oPrev(id)); var f = $('olist').querySelector('.ofm input'); }
    $('addO').onclick = function(){ b.offers.push({t:'', d:'', who:'all', until:'Always on', on:true}); b.open = b.offers.length - 1; redraw(); var f = $('olist').querySelector('.ofm input'); if (f) f.focus(); };
    $('olist').onclick = function(e){ var t;
      if ((t = e.target.closest('[data-tg]'))){ var o = b.offers[+t.dataset.tg]; o.on = !o.on; redraw(); toast(o.on ? 'Offer turned on. Members can see it now' : 'Offer turned off'); return; }
      if ((t = e.target.closest('[data-o]'))){ b.open = b.open === +t.dataset.o ? -1 : +t.dataset.o; redraw(); return; }
      if (e.target.closest('[data-done]')){ b.open = -1; redraw(); toast('Saved'); return; }
      if ((t = e.target.closest('[data-del]'))){ b.offers.splice(+t.dataset.del, 1); b.open = -1; redraw(); toast('Offer deleted'); } };
    $('olist').oninput = $('olist').onchange = function(e){ var f = e.target.dataset.f; if (!f || b.open < 0) return; b.offers[b.open][f] = e.target.value; pv(oPrev(id));
      var hd = $('olist').querySelectorAll('.orow')[b.open]; if (hd) hd.querySelector('.ohd').innerHTML = '<div><b>' + esc(b.offers[b.open].t || 'New offer') + '</b><span>' + esc(whoName(b.offers[b.open].who)) + ' · ' + esc(b.offers[b.open].until) + '</span></div>'; };
  }
  if (S.tab === 'rewards'){
    m.oninput = function(e){ var t = e.target, d = t.dataset;
      if (d.p){ var n = Math.max(+t.min || 1, +t.value || 0); b[d.p] = n; }
      else if (d.t){ b.tiers[+d.t][d.k] = d.k === 'x' ? Math.max(1, +t.value || 1) : t.value; }
      else if (d.r){ b.rw[+d.r][d.k] = d.k === 'p' ? Math.max(1, +t.value || 1) : t.value; }
      else return; pv(rPrev(id)); };
    function rd(){ $('rlist').innerHTML = rList(id); pv(rPrev(id)); }
    $('addR').onclick = function(){ b.rw.push({n:'', p:500}); rd(); var f = $('rlist').querySelectorAll('input[data-k="n"]'); f[f.length - 1].focus(); };
    $('rlist').onclick = function(e){ var t = e.target.closest('[data-rd]'); if (t){ b.rw.splice(+t.dataset.rd, 1); rd(); } };
  }
  if (S.tab === 'design'){
    function wd(){ $('wlist').innerHTML = wList(id); pv(wPrev(id)); }
    $('addW').onclick = function(){ b.week.push({k:'Deal', t:'', d:'', w:'', on:true}); b.wopen = b.week.length - 1; wd(); var f = $('wlist').querySelector('[data-wf="t"]'); if (f) f.focus(); };
    $('wlist').onclick = function(e){ var t;
      if ((t = e.target.closest('[data-wt]'))){ var o = b.week[+t.dataset.wt]; o.on = !o.on; wd(); toast(o.on ? 'Showing on the members\' page' : 'Hidden from the members\' page'); return; }
      if ((t = e.target.closest('[data-w]'))){ b.wopen = b.wopen === +t.dataset.w ? -1 : +t.dataset.w; wd(); return; }
      if (e.target.closest('[data-wdone]')){ b.wopen = -1; wd(); toast('Saved. Members see it now'); return; }
      if ((t = e.target.closest('[data-wdel]'))){ b.week.splice(+t.dataset.wdel, 1); b.wopen = -1; wd(); toast('Deleted'); } };
    $('wlist').oninput = $('wlist').onchange = function(e){ var f = e.target.dataset.wf; if (!f || b.wopen < 0) return; var o = b.week[b.wopen]; o[f] = e.target.value; pv(wPrev(id));
      var hd = $('wlist').querySelectorAll('.orow')[b.wopen]; if (hd) hd.querySelector('.ohd').innerHTML = '<div><b>' + esc(o.t || 'New') + '</b><span>' + o.k + ' · ' + esc(o.w) + '</span></div>'; };
  }
  if (S.tab === 'members'){
    function list(){ $('mlist').innerHTML = mRows(id, $('mq').value); }
    function form(){ $('mform').innerHTML = mForm(id); pv(mPrev(id)); var l = document.querySelector('.pvl'); if (l) l.textContent = 'What ' + first(gm(id, b.sel).n) + ' sees'; }
    $('mq').oninput = list;
    $('mlist').onclick = function(e){ var r = e.target.closest('[data-m]'); if (!r) return; b.sel = +r.dataset.m; list(); form(); if (innerWidth <= 860) $('mform').scrollIntoView({behavior:'smooth', block:'start'}); };
    $('addM').onclick = function(){ b.extra.push({i:1000 + b.extra.length, n:'New member', country:'', city:'', v:0, party:2, spent:0, last:0, src:'Walk-in', love:'', drink:'', bd:null, since:MN[TODAY.getMonth()], note:''}); b.sel = 1000 + b.extra.length - 1; $('mq').value = ''; list(); form(); var f = $('mform').querySelector('input'); if (f){ f.select(); f.focus(); } };
    $('mform').oninput = $('mform').onchange = function(e){ var k = e.target.dataset.mf; if (!k) return; var ed = b.edit[b.sel] = b.edit[b.sel] || {}; ed[k] = e.target.value; pv(mPrev(id)); var l = document.querySelector('.pvl'); if (l) l.textContent = 'What ' + first(gm(id, b.sel).n) + ' sees'; };
    $('mform').onclick = function(e){ var t = e.target.closest('[data-pt]'); if (t){ e.preventDefault(); var ed = b.edit[b.sel] = b.edit[b.sel] || {}; ed.bonus = (ed.bonus || 0) + (+t.dataset.pt); form(); list(); return; }
      if (e.target.closest('[data-save]')){ list(); toast('Saved. ' + first(gm(id, b.sel).n) + '\'s page is updated'); } };
    list(); form();
  }
  if (S.tab === 'send'){ var s = b.send;
    function btn(){ var a = $('aud').querySelector('.on'); $('sgo').textContent = 'Send to ' + (a ? a.dataset.n : '') + ' guests'; }
    $('aud').onclick = function(e){ var a = e.target.closest('[data-a]'); if (!a) return; s.aud = a.dataset.a; $('aud').querySelectorAll('.au').forEach(function(x){ x.classList.toggle('on', x === a); }); btn(); pv(sPrev(id)); };
    $('soff').onchange = function(){ s.off = +this.value; pv(sPrev(id)); };
    $('smsg').oninput = function(){ s.msg = this.value; pv(sPrev(id)); };
    $('sgo').onclick = function(){ toast('Demo only. The real one sends this on WhatsApp to ' + $('aud').querySelector('.on').dataset.n + ' guests'); };
    btn();
  }
}

route();
document.addEventListener('click', function(e){ var b = e.target.closest('#tEdit'); if (!b) return; var cur = b.querySelector('b').textContent;
  b.outerHTML = '<span class="tin"><input id="tIn" value="' + cur + '" inputmode="decimal"><small>Enter to save</small></span>'; var i = $('tIn'); i.focus(); i.select();
  var done = false, save = function(){ if (done) return; done = true; var t = i.value.trim().toUpperCase(), n = parseFloat(t.replace(/[^0-9.]/g, '')); if (n){ TGT[S.v] = n * (/M/.test(t) ? 1e6 : /K/.test(t) ? 1e3 : n < 1000 ? 1e9 : 1); toast('Target saved'); } render(); };
  i.addEventListener('keydown', function(k){ if (k.key === 'Enter') save(); if (k.key === 'Escape'){ done = true; render(); } }); i.addEventListener('blur', save); });
})();

/* Scrolling over the side panel only ever moves the side panel, never the page behind it */
(function(){ var sd = document.querySelector('.side'); if (!sd) return; var ty = 0;
  function stop(e, dy){ if (innerWidth <= 860 && !sd.classList.contains('open')) return; var top = sd.scrollTop <= 0, end = sd.scrollTop + sd.clientHeight >= sd.scrollHeight - 1; if ((dy < 0 && top) || (dy > 0 && end)) e.preventDefault(); }
  sd.addEventListener('wheel', function(e){ stop(e, e.deltaY); }, {passive:false});
  sd.addEventListener('touchstart', function(e){ ty = e.touches[0].clientY; }, {passive:true});
  sd.addEventListener('touchmove', function(e){ stop(e, ty - e.touches[0].clientY); }, {passive:false});
})();

/* BASK inner pages: shared header, phone menu, footer, bottom bar. The phone back button closes anything that's open. */
var BOOK = 'https://baskgilimeno.com/book', TABLE = 'https://booking.resdiary.com/widget/Standard/BASKBeachClub/1248', WA = 'https://wa.me/6281237647471';
(function(){
  var links = [['/bask/beachclub/','Beach Club'],['/bask/#stay','Stay'],['/bask/dining/','Dining'],['/bask/dining/#rosalee','Rosalee'],['/bask/#own','Own a villa'],['/bask/#discover','Discover']];
  var here = location.pathname;
  var nav = links.map(function(l){ return '<a href="' + l[0] + '"' + (here === l[0] ? ' class="on"' : '') + '>' + l[1] + '</a>'; }).join('');
  var top = document.createElement('header');
  top.className = 'top on'; top.id = 'top';
  top.innerHTML = '<a class="lg" href="/bask/" aria-label="BASK home"><img class="w" src="/bask/img/logo-white.png" alt="BASK"><img class="k" src="/bask/img/logo-black.png" alt="BASK"></a><nav>' + nav + '</nav>' +
    '<a class="btn b-gold bk" href="' + BOOK + '" target="_blank" rel="noopener">Book your stay</a>' +
    '<button class="burger" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
  document.body.insertBefore(top, document.body.firstChild);
  var ov = document.createElement('div');
  ov.className = 'ov';
  ov.innerHTML = '<button class="x" aria-label="Close">✕</button><nav><a href="/bask/">Home</a>' + nav + '<a href="/bask/#find">Find us</a></nav><a class="btn b-gold" href="' + BOOK + '" target="_blank" rel="noopener">Book your stay</a>';
  document.body.appendChild(ov);
  var foot = document.createElement('footer');
  foot.innerHTML = '<div class="wrap"><div class="fcols">' +
    '<div><b>BASK</b><p>Beachfront villas, a beach club and Rosalee, on Gili Meno.</p></div>' +
    '<div><b>Visit</b><p>Jl. Gili Meno, Gili Indah</p><p>Pemenang, Lombok Utara</p><p>NTB 83352, Indonesia</p></div>' +
    '<div><b>Contact</b><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp +62 812 3764 7471</a><a href="mailto:info@baskgilimeno.com">info@baskgilimeno.com</a><a href="https://instagram.com/baskgilimeno" target="_blank" rel="noopener">Instagram</a></div>' +
    '<div><b>Explore</b>' + links.map(function(l){ return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '<a href="/bask/brand/">Brand guide</a></div>' +
    '</div><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center"><img class="fl" src="/bask/img/logo-white.png" alt="BASK"><span>© 2026 BASK Gili Meno</span></div></div>';
  document.body.appendChild(foot);
  var bar = document.createElement('div');
  bar.className = 'pbar';
  bar.innerHTML = '<a class="bk" href="' + BOOK + '" target="_blank" rel="noopener">Book your stay</a><a href="' + TABLE + '" target="_blank" rel="noopener">Book a table</a>';
  document.body.appendChild(bar);

  window.openLayer = function(el){ el.classList.add('on'); document.body.style.overflow = 'hidden'; history.pushState({layer: 1}, ''); };
  window.closeLayer = function(){ if (history.state && history.state.layer) history.back(); else shut(); };
  function shut(){ document.querySelectorAll('.ov.on,.lb.on,.sheet.on').forEach(function(e){ e.classList.remove('on'); }); document.body.style.overflow = ''; }
  addEventListener('popstate', shut);
  top.querySelector('.burger').onclick = function(){ openLayer(ov); };
  ov.querySelector('.x').onclick = closeLayer;
  ov.querySelectorAll('nav a').forEach(function(a){ a.addEventListener('click', shut); });

  // photo viewer for any [data-lb] image
  var lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<button class="x" aria-label="Close">✕</button><img alt="">'; document.body.appendChild(lb);
  document.addEventListener('click', function(e){ var im = e.target.closest('[data-lb] img'); if (!im) return; lb.querySelector('img').src = im.src; openLayer(lb); });
  lb.addEventListener('click', function(e){ if (e.target.tagName !== 'IMG') closeLayer(); });

  // menus open their real pages
  var MENUS = {breakfast: ['Breakfast', 4], allday: ['Food', 7], drinks: ['Drinks', 11], wine: ['Wine', 8]};
  var sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.innerHTML = '<div class="sh"><b></b><button class="x" aria-label="Close">✕</button></div><div class="pages"></div>'; document.body.appendChild(sheet);
  sheet.querySelector('.x').onclick = closeLayer;
  document.querySelectorAll('[data-m]').forEach(function(b){ b.addEventListener('click', function(){
    var m = MENUS[b.dataset.m]; sheet.querySelector('b').textContent = m[0];
    var h = ''; for (var i = 1; i <= m[1]; i++) h += '<img src="/bask/img/m/menu-' + b.dataset.m + '-' + i + '.jpg" alt="' + m[0] + ' page ' + i + '" loading="lazy">';
    var p = sheet.querySelector('.pages'); p.innerHTML = h; p.scrollTop = 0; openLayer(sheet);
  }); });

  try { navigator.sendBeacon('/api/hit', new Blob([JSON.stringify({p: location.pathname})], {type: 'application/json'})); } catch (e) {}
})();

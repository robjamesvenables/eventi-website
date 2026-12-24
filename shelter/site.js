/* Shelter site: shared header, phone menu, footer, bottom bar. The phone back button closes anything that's open. */
var BOOK = 'https://www.sevenrooms.com/explore/shelterpererenan/reservations/create/search?tracking=web';
var WA = 'https://wa.me/6282340040199';
(function(){
  var here = location.pathname.replace(/index\.html$/, '');
  var links = [['/shelter/menu/','Menu'],['/shelter/events/','Events'],['/shelter/gallery/','Gallery'],['/shelter/uluwatu/','Uluwatu'],['/shelter/reservations/','Reservations']];
  var nav = links.map(function(l){ return '<a href="' + l[0] + '"' + (here === l[0] ? ' class="on"' : '') + '>' + l[1] + '</a>'; }).join('');
  var top = document.createElement('header');
  top.className = 'top'; top.id = 'top';
  top.innerHTML = '<a class="lg" href="/shelter/" aria-label="Shelter home"><img src="/shelter/img/sh-wordmark.png" alt="Shelter"></a><nav>' + nav + '</nav>' +
    '<a class="btn b-cream bk" href="' + BOOK + '" target="_blank" rel="noopener">Book a table</a>' +
    '<button class="burger" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
  document.body.insertBefore(top, document.body.firstChild);
  var ov = document.createElement('div');
  ov.className = 'ov';
  ov.innerHTML = '<button class="x" aria-label="Close">✕</button><nav><a href="/shelter/"' + (here === '/shelter/' ? ' class="on"' : '') + '>Home</a>' + nav + '</nav><a class="btn b-cream" href="' + BOOK + '" target="_blank" rel="noopener">Book a table</a>';
  document.body.appendChild(ov);
  var foot = document.createElement('footer');
  foot.innerHTML = '<div class="wrap" style="display:block"><div class="fcols">' +
    '<div><b>Shelter</b><p>Wood-fired Middle Eastern and Mediterranean, under the trees in Pererenan.</p></div>' +
    '<div><b>Visit</b><p>Jl. Pantai Pererenan No.133</p><p>Pererenan, Bali</p><p>Daily 12pm to midnight</p></div>' +
    '<div><b>Contact</b><a href="tel:+6282340040199">+62 823 4004 0199</a><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:info@shelterbali.com">info@shelterbali.com</a><a href="mailto:events@shelterbali.com">events@shelterbali.com</a></div>' +
    '<div><b>Explore</b>' + links.map(function(l){ return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') + '<a href="https://instagram.com/shelter.pererenan" target="_blank" rel="noopener">Instagram</a></div>' +
    '</div><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center"><img src="/shelter/img/sh-wordmark.png" alt="Shelter"><span>© 2026 Shelter Bali</span></div></div>';
  document.body.appendChild(foot);
  var bar = document.createElement('div');
  bar.className = 'pbar';
  bar.innerHTML = '<a class="bk" href="' + BOOK + '" target="_blank" rel="noopener">Book a table</a><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>';
  document.body.appendChild(bar);

  // anything that opens (phone menu, photo viewer) gets a history step, so the back button closes it
  window.openLayer = function(el){ el.classList.add('on'); document.body.style.overflow = 'hidden'; history.pushState({layer:1}, ''); };
  window.closeLayer = function(){ if (history.state && history.state.layer) history.back(); else shut(); };
  function shut(){ document.querySelectorAll('.ov.on,.lb.on,.sheet.on').forEach(function(e){ e.classList.remove('on'); }); document.body.style.overflow = ''; }
  addEventListener('popstate', shut);
  top.querySelector('.burger').onclick = function(){ openLayer(ov); };
  ov.querySelector('.x').onclick = closeLayer;
  ov.querySelectorAll('nav a').forEach(function(a){ a.addEventListener('click', function(){ shut(); }); });

  var solid = document.body.hasAttribute('data-solid');
  function onScroll(){ top.classList.toggle('on', solid || scrollY > 60); var h = document.querySelector('.hero'); document.body.classList.toggle('athero', !!h && scrollY < h.offsetHeight - innerHeight * .6); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  try { navigator.sendBeacon('/api/hit', new Blob([JSON.stringify({p:location.pathname})], {type:'application/json'})); } catch (e) {}
})();

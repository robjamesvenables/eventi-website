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
    '</div><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center"><img src="/shelter/img/sh-wordmark.png" alt="Shelter"><span>© ' + new Date().getFullYear() + ' Shelter Bali</span></div></div>';
  document.body.appendChild(foot);
  // floating WhatsApp button (replaces the old bottom bar)
  var waf = document.createElement('a');
  waf.className = 'waf'; waf.target = '_blank'; waf.rel = 'noopener'; waf.setAttribute('aria-label', 'WhatsApp Shelter');
  waf.href = 'https://wa.me/6282340040199?text=' + encodeURIComponent("Hi Shelter, I'd like to book a table");
  waf.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  document.body.appendChild(waf);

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

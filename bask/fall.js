/* Big titles: every A starts upright, then tips over like the A in the BASK logo once the title is on screen. */
(function(){
  var titles = document.querySelectorAll('.kick');
  titles.forEach(function(t){
    var walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(function(n){
      if (!/[Aa]/.test(n.nodeValue)) return;
      var f = document.createDocumentFragment();
      var parts = n.nodeValue.split(/([Aa])/);
      parts.forEach(function(part, i){
        if (part === 'A' || part === 'a') {
          var s = document.createElement('span'); s.className = 'fa'; s.textContent = part;
          var before = parts[i - 1] || '', after = parts[i + 1] || '';
          if (!before || /\s$/.test(before)) s.className += ' sl';   // a space already sits before it
          if (/^\s/.test(after)) s.className += ' sr';               // a space already sits after it
          f.appendChild(s);
        }
        else if (part) f.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(f, n);
    });
  });
  if (!('IntersectionObserver' in window)) { titles.forEach(function(t){ t.classList.add('fell'); }); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ setTimeout(function(){ e.target.classList.add('fell'); }, 350); io.unobserve(e.target); } }); }, {threshold: .7});
  titles.forEach(function(t){ io.observe(t); });
})();

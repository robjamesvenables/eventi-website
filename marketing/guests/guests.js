(function(){
// Example data only. last = days since last visit, bd = days until birthday (null = not this week)
var COL = {Instagram:'#8E3E8C', Google:'#2F7D4F', 'Walk-in':'#5B6573', Friend:'#C4973B', Website:'#33506F', Chope:'#33506F'};
var G = [
 ['Sarah K.','Sydney',6,9.4,3,'Tomahawk 1.2kg','Instagram',5,['🍸 Smoked Old Fashioned','🍷 Malbec'],['Likes the lounge','No nuts'],'March',4],
 ['James M.','Jakarta',14,31.2,1,'Wagyu ribeye','Google',null,['🥃 Hibiki 17','🍷 Barolo'],['Always table 12','Brings clients'],'January',6],
 ['Kenji T.','Tokyo',4,7.8,14,'Whisky flight','Friend',null,['🥩 Striploin','🥃 Yamazaki'],['Comes every Bali trip'],'May',2],
 ['Anna L.','Melbourne',3,4.1,74,'Burrata','Instagram',null,['🥗 Caesar','🍸 Negroni'],['Vegetarian partner'],'June',2],
 ['Rizky P.','Jakarta',1,2.3,1,'Porterhouse','Google',null,['🍺 Bintang'],['First visit, loved it'],'December',3],
 ['Mia D.','Canggu',9,14.6,5,'Negroni','Walk-in',2,['🥩 Hanger steak','🍮 Crème brûlée'],['Lives locally'],'February',2],
 ['Tom W.','London',2,3.0,91,'Striploin','Website',null,['🍷 Shiraz'],['Visits at Christmas'],'September',4],
 ['Daniel R.','Perth',7,12.9,9,'Tomahawk 1.2kg','Instagram',null,['🍸 Espresso martini'],['Birthday dinners here'],'April',8],
 ['Putri A.','Denpasar',5,6.2,21,'Wagyu tartare','Friend',6,['🍹 Mocktail'],['No alcohol','Halal'],'July',3],
 ['Marco B.','Milan',3,5.5,63,'Dry-aged T-bone','Google',null,['🍷 Brunello'],['Talks to the chef'],'August',2],
 ['Lena S.','Berlin',1,1.6,120,'Oysters','Instagram',null,['🥂 Champagne'],['Honeymoon'],'August',2],
 ['Hiroshi N.','Osaka',11,24.8,2,'Wagyu A5','Friend',null,['🥃 Whisky flight','🍣 Tartare'],['Prefers the bar'],'January',2],
 ['Chloe P.','Singapore',2,4.4,33,'Burrata','Google',1,['🍸 Lychee martini'],['Allergic to shellfish'],'October',5],
 ['Wayan S.','Seminyak',8,8.1,6,'Burger','Walk-in',null,['🍺 Craft beer'],['Watches football here'],'March',4],
 ['Olivia H.','Auckland',1,3.2,0,'Tomahawk 1.2kg','Chope',null,['🍷 Pinot Noir'],['Booked for 6'],'December',6],
 ['Raj K.','Mumbai',4,9.9,45,'Lamb rack','Google',null,['🥃 Old Fashioned'],['Big groups'],'May',8],
 ['Emma T.','Brisbane',3,3.9,82,'Salmon','Instagram',null,['🥗 Greens'],['Pescatarian'],'June',2],
 ['Ben C.','Hong Kong',6,18.3,12,'Wagyu ribeye','Friend',4,['🍷 Bordeaux'],['Corporate card'],'February',5],
 ['Sinta R.','Ubud',2,2.1,27,'Chicken','Walk-in',null,['🍹 Mojito'],['Comes for lunch'],'November',2],
 ['Lucas F.','Paris',1,2.8,5,'Côte de boeuf','Instagram',null,['🍷 Côtes du Rhône'],['On holiday till Jan'],'December',2]
];
G = G.map(function(r,i){ return {i:i,n:r[0],from:r[1],v:r[2],s:r[3],last:r[4],love:r[5],src:r[6],bd:r[7],fav:r[8],know:r[9],since:r[10],party:r[11]}; });
var COLS = ['#8E3E8C','#33506F','#2F7D4F','#B3412F','#C4973B','#0D9488','#5B6573'];
function ini(n){ return n.split(' ').map(function(x){return x[0];}).join('').slice(0,2).toUpperCase(); }
function ago(d){ return d===0?'Today':d===1?'Last night':d<7?d+' days ago':d<14?'1 week ago':d<60?Math.round(d/7)+' weeks ago':d+' days ago'; }
function tag(g){
  if (g.bd!==null) return '<span class="tg t-bd">🎂 '+day(g.bd)+'</span>';
  if (g.s>=15) return '<span class="tg t-vip">VIP</span>';
  if (g.last>=60) return '<span class="tg t-slip">Slipping</span>';
  if (g.v===1) return '<span class="tg t-new">New</span>';
  return g.v>=3?'<span class="tg t-reg">Regular</span>':'<span class="tg t-new">Returning</span>';
}
var DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function dt(off){ var d=new Date(); d.setDate(d.getDate()+off); return d; }
function day(off){ return off===0?'Today':off===1?'Tomorrow':DN[dt(off).getDay()]; }
function dfull(off){ var d=dt(off); return DN[d.getDay()]+' '+d.getDate()+' '+MN[d.getMonth()]; }
function dshort(off){ var d=dt(off); return d.getDate()+' '+MN[d.getMonth()]; }

// ---- range numbers
var R = {7:{tot:'3,412',nw:'↑ 71',nwl:'new this week',back:'38%',bk:'↑ 2%',reg:'612',avg:'1.41M',av:'↑ 2%',slip:'148'},
         30:{tot:'3,412',nw:'↑ 286',nwl:'new this month',back:'41%',bk:'↑ 6%',reg:'612',avg:'1.38M',av:'↑ 4%',slip:'148'},
         90:{tot:'3,412',nw:'↑ 802',nwl:'new in 90 days',back:'39%',bk:'↑ 9%',reg:'612',avg:'1.35M',av:'↑ 5%',slip:'148'},
         365:{tot:'3,412',nw:'↑ 2,640',nwl:'new this year',back:'36%',bk:'↑ 14%',reg:'612',avg:'1.31M',av:'↑ 11%',slip:'148'}};
function hero(r){ var x=R[r];
  document.getElementById('hero').innerHTML =
   k('GUESTS ON FILE',x.tot,'<span class="up">'+x.nw+'</span> '+x.nwl)+
   k('CAME BACK',x.back,'<span class="up">'+x.bk+'</span> on the period before')+
   k('REGULARS (3+ VISITS)',x.reg,'bring in 48% of takings')+
   k('AVG SPEND PER VISIT',x.avg,'<span class="up">'+x.av+'</span> per guest')+
   k('SLIPPING AWAY',x.slip,'<span class="dn">no visit in 60+ days</span>');
  var m={7:0.25,30:1,90:2.8,365:9.2}[r];
  var S=[['Instagram',34,'1.21M'],['Google',28,'1.62M'],['Walk-in',18,'1.30M'],['Friend',12,'1.55M'],['Website / Chope',8,'1.47M']];
  document.getElementById('srcSub').textContent = Math.round(286*m).toLocaleString()+' new guests, and what they spend per visit';
  document.getElementById('srcBars').innerHTML = S.map(function(s){ return '<div class="bar"><b>'+s[0]+'</b><div class="trk"><i style="width:'+s[1]+'%;background:'+(COL[s[0]]||'#33506F')+'"></i></div><span>'+s[1]+'% · '+s[2]+' avg</span></div>'; }).join('');
}
function k(l,v,s){ return '<div class="k"><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="s">'+s+'</div></div>'; }
document.getElementById('seg').addEventListener('click', function(e){ var t=e.target.closest('span'); if(!t) return;
  [].forEach.call(this.children,function(c){c.classList.toggle('on',c===t);}); hero(t.dataset.r); });

// ---- week columns
var W=[[38,30],[35,32],[40,33],[33,36],[37,39],[36,42],[41,44],[39,47]];
document.getElementById('cols').innerHTML = W.map(function(w,i){ return '<div class="cl"><div class="a" style="height:'+w[0]+'%"></div><div class="b" style="height:'+w[1]+'%"></div>'+dshort(-7*(7-i))+'</div>'; }).join('');

// ---- smart lists
var L=[['bd','🎂 '+G.filter(function(g){return g.bd!==null;}).length,'Birthdays this week',function(g){return g.bd!==null;}],
       ['slip','148',"Haven't been in 60 days",function(g){return g.last>=60;}],
       ['once','403','Came once, never back',function(g){return g.v===1 && g.last>14;}],
       ['big','54','Big spenders (10M+)',function(g){return g.s>=10;}],
       ['tour','37','Tourists back in Bali',function(g){return ['Seminyak','Canggu','Ubud','Denpasar','Jakarta'].indexOf(g.from)<0 && g.v>1 && g.last<=14;}]];
var cur=null;
document.getElementById('lists').innerHTML = L.map(function(l,i){ return '<button class="chip'+(i===0?' hot':'')+'" data-l="'+l[0]+'"><b>'+l[1]+'</b><span>'+l[2]+'</span></button>'; }).join('');
document.getElementById('lists').addEventListener('click', function(e){ var c=e.target.closest('.chip'); if(!c) return;
  cur = cur===c.dataset.l ? null : c.dataset.l; render(); });
document.getElementById('clr').onclick=function(){ cur=null; render(); };
document.getElementById('q').oninput=render;

var sel=0;
function render(){
  var q=document.getElementById('q').value.trim().toLowerCase(), f=L.filter(function(l){return l[0]===cur;})[0];
  [].forEach.call(document.querySelectorAll('.chip'),function(c){c.classList.toggle('on',c.dataset.l===cur);});
  document.getElementById('lt').textContent = f ? f[2] : 'All guests';
  document.getElementById('clr').classList.toggle('show',!!f);
  var rows=G.filter(function(g){ return (!f||f[3](g)) && (!q||(g.n+' '+g.love+' '+g.fav.join(' ')).toLowerCase().indexOf(q)>=0); });
  if (f && f[0]==='bd') rows.sort(function(a,b){return a.bd-b.bd;}); else if(!f) rows.sort(function(a,b){return a.last-b.last;});
  document.getElementById('tb').innerHTML = rows.length ? rows.map(function(g){
    return '<tr class="g'+(g.i===sel?' sel':'')+'" data-i="'+g.i+'"><td><div class="nm"><span class="av" style="background:'+COLS[g.i%7]+'">'+ini(g.n)+'</span>'+g.n+'</div></td><td>'+g.v+'</td><td>'+g.s.toFixed(1)+'M</td><td>'+ago(g.last)+'</td><td>'+g.love+'</td><td>'+g.src+'</td><td>'+tag(g)+'</td></tr>'; }).join('')
    : '<tr><td colspan="7" class="empty">No guests match.</td></tr>';
}
document.getElementById('tb').addEventListener('click', function(e){ var r=e.target.closest('tr.g'); if(!r) return; sel=+r.dataset.i; render(); prof(true); });

function prof(open){
  var g=G[sel], per=g.s/g.v, v=[], d=g.last;
  for (var j=0;j<Math.min(3,g.v);j++){ v.push('<div><b>'+dshort(-d)+'</b> <span>· party of '+Math.max(2,g.party-(j%2))+' · '+(per*(j===1?1.25:j===2?0.8:1)).toFixed(1)+'M</span></div>'); d+= g.last>=60?40:18+j*7; }
  var btn = g.bd!==null ? 'Send birthday offer on WhatsApp' : g.last>=60 ? 'Send a "we miss you" offer on WhatsApp' : 'Send a message on WhatsApp';
  var good = (g.bd!==null?['🎂 Birthday '+dfull(g.bd)]:[]).concat(g.know);
  document.getElementById('prof').innerHTML =
   '<div class="top"><span class="av" style="background:'+COLS[g.i%7]+'">'+ini(g.n)+'</span><div><h2>'+g.n+'</h2><div class="m">Boys Club since '+g.since+' · from '+g.from+'</div></div><button class="pclose" aria-label="Close">×</button></div>'+
   '<div class="st"><div><b>'+g.v+'</b><span>visits</span></div><div><b>'+g.s.toFixed(1)+'M</b><span>spent</span></div><div><b>'+g.party+'</b><span>avg party</span></div></div>'+
   '<div class="sec">LOVES</div><div class="fav"><span>🥩 '+g.love+'</span>'+g.fav.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>'+
   '<div class="sec">GOOD TO KNOW</div><div class="fav">'+good.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>'+
   '<div class="sec">LAST VISITS · CAME FROM '+g.src.toUpperCase()+'</div><div class="tl">'+v.join('')+'</div>'+
   '<button class="btn" style="width:100%" data-a="wa">'+btn+'</button><button class="btn2" style="width:100%" data-a="note">Add a note</button>';
  if (open && innerWidth<=860){ document.getElementById('prof').classList.add('open'); document.getElementById('shbg').classList.add('open'); history.pushState({sheet:1},''); }
}
function closeSheet(){ document.getElementById('prof').classList.remove('open'); document.getElementById('shbg').classList.remove('open'); }
document.getElementById('prof').addEventListener('click', function(e){
  if (e.target.closest('.pclose')) { history.back(); return; }
  var a=e.target.closest('[data-a]'); if(!a) return;
  toast(a.dataset.a==='wa' ? 'Demo: this would open WhatsApp with the offer ready to send' : 'Demo: notes are not saved');
});
document.getElementById('shbg').onclick=function(){ history.back(); };
addEventListener('popstate', function(){ if (document.getElementById('prof').classList.contains('open')) closeSheet(); });
var tt; function toast(m){ var t=document.getElementById('toast'); t.textContent=m; t.classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){t.classList.remove('on');},2600); }

hero('30'); render(); prof(false);
})();

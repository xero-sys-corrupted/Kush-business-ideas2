/* ============================================================
   MAIN.JS — homepage logic (index.html)
   Builds the cards from IDEAS (data.js), and handles the
   search box, sort dropdown, and category/timeline/difficulty
   filter chips. Behaviour is identical to the original file.
   The only change: "View Complete Guide" now links to
   guide.html?id=... instead of calling a live AI API.
   ============================================================ */

function buildCard(idea){
  const cm = CAT_META[idea.cat] || {label:idea.cat,color:'#6366F1',bg:'#EEF2FF',border:'#C7D2FE'};
  const tm = TL_META[idea.timeline] || TL_META['2025'];
  const dc = idea.diff==='Easy' ? 'dfe' : 'dfm';
  const dt = idea.diff==='Easy' ? 'dte' : 'dtm';
  const tools = (idea.tools||[]).map(function(t){ return '<span class="tool-p">'+t+'</span>'; }).join('');
  const hlTag = idea.highlight ? '<div class="highlight-tag">⭐ '+idea.highlight+'</div>' : '';

  var catBdgStyle = 'background:'+cm.bg+';color:'+cm.color+';border:1px solid '+cm.border+';';
  var tlBdgStyle  = 'background:'+tm.bg+';color:'+tm.color+';border:1px solid '+tm.border+';';

  const div = document.createElement('div');
  div.className = 'card';
  div.dataset.cat  = idea.cat;
  div.dataset.tl   = idea.timeline;
  div.dataset.diff = idea.diff;
  div.dataset.earn = idea.earnMax;
  div.dataset.price= idea.price;
  div.dataset.ideaid = idea.id;
  div.dataset.search = (idea.title+' '+idea.desc+' '+(idea.tools||[]).join(' ')+' '+idea.cat+' '+(idea.highlight||'')).toLowerCase();

  div.innerHTML = ''
    +'<div class="card-strip"></div>'
    +'<div class="card-head">'
      +'<div class="card-badges">'
        +'<span class="bdg" style="'+catBdgStyle+'">'+cm.label+'</span>'
        +'<span class="bdg" style="'+tlBdgStyle+'">'+tm.icon+' '+idea.timeline+'</span>'
      +'</div>'
      +'<span class="card-num">#'+String(idea.id).padStart(2,'0')+'</span>'
    +'</div>'
    +'<div class="card-body">'
      +'<div class="card-emoji-title">'
        +'<div class="emoji-box">'+idea.emoji+'</div>'
        +'<h3 class="card-title">'+idea.title+'</h3>'
      +'</div>'
      +hlTag
      +'<p class="card-desc">'+idea.desc+'</p>'
      +'<div class="metrics">'
        +'<div class="m-box"><span class="m-lbl">Sell Price</span><span class="m-val mv-price">₹'+idea.price+'/copy</span></div>'
        +'<div class="m-box"><span class="m-lbl">Monthly Potential</span><span class="m-val mv-earn">'+fmt(idea.earnMin)+'–'+fmt(idea.earnMax)+'</span></div>'
      +'</div>'
      +'<div class="diff-row">'
        +'<span class="diff-lbl">Difficulty</span>'
        +'<div class="diff-track"><div class="diff-fill '+dc+'" style="width:'+idea.diffPct+'%"></div></div>'
        +'<span class="diff-tag '+dt+'">'+idea.diff+'</span>'
      +'</div>'
      +'<div class="tools-row">'+tools+'</div>'
    +'</div>'
    +'<div class="card-foot">'
      +'<a class="guide-btn" href="guide.html?id='+idea.id+'">📖 &nbsp;View Complete Guide</a>'
    +'</div>';
  return div;
}

const grid  = document.getElementById('grid');
const noRes = document.getElementById('no-results');
const cards = IDEAS.map(function(idea){ var el=buildCard(idea); grid.appendChild(el); return el; });

var fCat='all', fTl='all', fDiff='all', fQ='';

function applyFilters(){
  var vis=0;
  cards.forEach(function(c){
    var mc = fCat==='all' || c.dataset.cat===fCat;
    var mt = fTl==='all'  || c.dataset.tl===fTl;
    var md = fDiff==='all'|| c.dataset.diff===fDiff;
    var ms = !fQ || c.dataset.search.includes(fQ);
    var show=mc&&mt&&md&&ms;
    c.classList.toggle('hidden',!show);
    if(show) vis++;
  });
  document.getElementById('vc').textContent=vis;
  noRes.style.display=vis===0?'block':'none';
}

function sortCards(mode){
  var arr=Array.from(cards);
  if(mode==='earn-hi')  arr.sort(function(a,b){ return b.dataset.earn-a.dataset.earn; });
  else if(mode==='price-lo') arr.sort(function(a,b){ return a.dataset.price-b.dataset.price; });
  else if(mode==='price-hi') arr.sort(function(a,b){ return b.dataset.price-a.dataset.price; });
  else if(mode==='easy'){
    arr.sort(function(a,b){ return (a.dataset.diff==='Easy'?0:1)-(b.dataset.diff==='Easy'?0:1); });
  } else {
    arr.sort(function(a,b){ return a.dataset.ideaid-b.dataset.ideaid; });
  }
  arr.forEach(function(el){ grid.appendChild(el); });
}

function setChip(groupId,btn,activeClass){
  document.querySelectorAll('#'+groupId+' .chip').forEach(function(b){ b.className='chip'; });
  btn.classList.add(activeClass);
}

document.getElementById('cat-chips').addEventListener('click',function(e){
  var b=e.target.closest('.chip'); if(!b) return;
  var cat=b.dataset.cat;
  var cls=cat==='all'?'a-all':('a-'+cat.replace('-skills','').replace('-',''));
  setChip('cat-chips',b,cls==='a-aiskills'?'a-ai':cls);
  fCat=cat; applyFilters();
});
document.getElementById('tl-chips').addEventListener('click',function(e){
  var b=e.target.closest('.chip'); if(!b) return;
  var tl=b.dataset.tl;
  var cls=tl==='all'?'a-all':('a-tl'+tl.toLowerCase().replace(' ',''));
  setChip('tl-chips',b,cls);
  fTl=tl; applyFilters();
});
document.getElementById('diff-chips').addEventListener('click',function(e){
  var b=e.target.closest('.chip'); if(!b) return;
  var d=b.dataset.diff;
  var cls=d==='all'?'a-all':(d==='Easy'?'a-easy':'a-medium');
  setChip('diff-chips',b,cls);
  fDiff=d; applyFilters();
});
document.getElementById('search').addEventListener('input',function(e){
  fQ=e.target.value.trim().toLowerCase(); applyFilters();
});
document.getElementById('sort-sel').addEventListener('change',function(e){ sortCards(e.target.value); });

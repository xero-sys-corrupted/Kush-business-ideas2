/* ============================================================
   GUIDE.JS — guide page logic (guide.html)
   Reads ?id=NN from the page URL, finds that idea in IDEAS
   (data.js), builds its guide (guide-content.js) and renders
   it (md-render.js). This is what makes "View Complete Guide"
   actually work as a real, shareable page.
   ============================================================ */

function getIdeaIdFromUrl(){
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'), 10);
}

function renderGuidePage(){
  const id = getIdeaIdFromUrl();
  const idea = IDEAS.find(function(x){ return x.id === id; });
  const root = document.getElementById('guide-root');

  if(!idea){
    root.innerHTML =
      '<div class="guide-topbar wrapper"><a class="back-link" href="index.html">← Back to all ideas</a></div>'+
      '<div class="guide-container">'+
        '<div class="guide-card g-err">⚠️ We couldn\'t find that idea.<br><br>'+
        '<small>Go back and click "View Complete Guide" on any card.</small></div>'+
      '</div>';
    return;
  }

  const cm = CAT_META[idea.cat] || {label: idea.cat, color:'#6366F1', bg:'#EEF2FF', border:'#C7D2FE'};
  const tm = TL_META[idea.timeline] || TL_META['2025'];
  document.title = idea.title + ' — Complete Guide | Kush\'s Digital Product Ideas';

  root.innerHTML =
    '<div class="guide-topbar wrapper"><a class="back-link" href="index.html">← Back to all ideas</a></div>'+
    '<div class="guide-header">'+
      '<div class="guide-header-inner">'+
        '<div class="guide-emoji">'+idea.emoji+'</div>'+
        '<div class="guide-hinfo">'+
          '<div class="guide-badges">'+
            '<span class="bdg" style="background:'+cm.bg+';color:'+cm.color+';border:1px solid '+cm.border+';">'+cm.label+'</span>'+
            '<span class="bdg" style="background:'+tm.bg+';color:'+tm.color+';border:1px solid '+tm.border+';">'+tm.icon+' '+idea.timeline+'</span>'+
            (idea.highlight ? '<span class="highlight-tag">⭐ '+idea.highlight+'</span>' : '')+
          '</div>'+
          '<div class="guide-title">'+idea.title+'</div>'+
          '<div class="guide-sub">Complete launch guide · #'+String(idea.id).padStart(2,'0')+'</div>'+
        '</div>'+
      '</div>'+
      '<div class="guide-stats-row">'+
        '<div class="stat-pill"><span class="stat-v">₹'+idea.price+'</span><span class="stat-l">Sell Price</span></div>'+
        '<div class="stat-pill"><span class="stat-v">'+fmt(idea.earnMin)+'–'+fmt(idea.earnMax)+'</span><span class="stat-l">Monthly Potential</span></div>'+
        '<div class="stat-pill"><span class="stat-v">'+idea.diff+'</span><span class="stat-l">Difficulty</span></div>'+
      '</div>'+
    '</div>'+
    '<div class="guide-container">'+
      '<div class="guide-card" id="guide-body"></div>'+
    '</div>';

  const guideText = generateGuide(idea);
  document.getElementById('guide-body').innerHTML = renderMd(guideText);
}

renderGuidePage();

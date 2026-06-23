/* ============================================================
   MD-RENDER.JS
   Turns the simple markdown produced by guide-content.js
   (## headers, - bullets, 1. numbered lines, **bold**) into the
   styled HTML used on the guide page. This is the same render
   logic the original file used for its AI-generated text.
   ============================================================ */

function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function inline(s){
  return esc(s).replace(/\*\*(.+?)\*\*/g,'<span class="gst">$1</span>');
}

function renderMd(text){
  var lines=text.split('\n'), html='';
  for(var i=0;i<lines.length;i++){
    var l=lines[i];
    if(l.startsWith('## '))       html+='<div class="gh2">'+esc(l.slice(3))+'</div>';
    else if(l.startsWith('- '))   html+='<div class="gli">'+inline(l.slice(2))+'</div>';
    else if(/^\d+\. /.test(l)){
      var m=l.match(/^(\d+)\. (.+)/);
      if(m) html+='<div class="gnr"><span class="gnn">'+m[1]+'</span><span>'+inline(m[2])+'</span></div>';
    } else if(l.trim()==='')      html+='<div style="height:5px"></div>';
    else                           html+='<div class="gp">'+inline(l)+'</div>';
  }
  return html;
}

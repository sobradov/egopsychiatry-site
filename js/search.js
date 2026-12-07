(function(){
  var idx=window.SEARCH_INDEX||[],box=document.getElementById('q'),out=document.getElementById('results');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function run(q){
    q=(q||'').trim();out.innerHTML='';if(!q)return;
    var words=q.toLowerCase().split(/\s+/),hits=[];
    idx.forEach(function(p){var t=(p.title+' '+p.text).toLowerCase();if(words.every(function(w){return t.indexOf(w)>-1;}))hits.push(p);});
    if(!hits.length){out.innerHTML='<p>No results found</p>';return;}
    out.innerHTML=hits.map(function(p){var i=p.text.toLowerCase().indexOf(words[0]),s=Math.max(0,i-80);
      return '<div class="hit"><a href="'+esc(p.url)+'">'+esc(p.title)+'</a><p>'+(s?'…':'')+esc(p.text.slice(s,s+220))+'…</p></div>';}).join('');
  }
  var q='';try{q=new URLSearchParams(location.search).get('q')||'';}catch(e){}
  if(box){box.value=q;box.form.addEventListener('submit',function(e){e.preventDefault();run(box.value);});}
  run(q);
})();

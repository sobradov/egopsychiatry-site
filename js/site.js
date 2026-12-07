(function(){
  var t=document.querySelector('.menu-toggle'),n=document.querySelector('.main-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
  document.querySelectorAll('.folder-toggle').forEach(function(b){
    b.addEventListener('click',function(){var f=b.parentNode,o=f.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
  });
})();

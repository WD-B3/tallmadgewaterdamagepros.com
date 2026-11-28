(function(){
var mb=document.querySelector('.menubtn'),nl=document.getElementById('navlinks');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu';});}
document.querySelectorAll('.navtoggle').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.navlinks .open').forEach(function(x){x.classList.remove('open');});if(nl){nl.classList.remove('open');}if(mb){mb.setAttribute('aria-expanded','false');mb.textContent='Menu';}}});
})();

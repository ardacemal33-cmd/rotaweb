document.documentElement.classList.add('js');
(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var a=menu.classList.toggle('acik');
      btn.setAttribute('aria-expanded',a);btn.setAttribute('aria-label',a?'Menüyü kapat':'Menüyü aç');
    });
    menu.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){menu.classList.remove('acik');btn.setAttribute('aria-expanded','false');});});
  }
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('gor');});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gor');io.unobserve(e.target);}});},{threshold:.12});
  els.forEach(function(e){io.observe(e);});
})();

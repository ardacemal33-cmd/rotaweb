document.documentElement.classList.add('js');
(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var a=menu.classList.toggle('acik');btn.setAttribute('aria-expanded',a);
    });
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('acik');btn.setAttribute('aria-expanded','false');}});
  }
  var el=document.querySelectorAll('.goster');
  if(!('IntersectionObserver' in window)){el.forEach(function(x){x.classList.add('gorundu')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gorundu');io.unobserve(e.target);}})},{threshold:.12});
  el.forEach(function(x){io.observe(x)});
})();

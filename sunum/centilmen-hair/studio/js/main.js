(function(){
  var el=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){el.forEach(function(e){e.classList.add('gorunur')});return;}
  var io=new IntersectionObserver(function(g){g.forEach(function(x){if(x.isIntersecting){x.target.classList.add('gorunur');io.unobserve(x.target);}})},{threshold:.15});
  el.forEach(function(e){io.observe(e)});
})();

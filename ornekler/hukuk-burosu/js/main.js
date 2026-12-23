(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');
  var azHareket=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA='905000000000';

  // Menü
  var ac=d.querySelector('.menu-ac'),menu=d.getElementById('menu');
  if(ac&&menu){ac.addEventListener('click',function(){
    var a=menu.classList.toggle('acik');ac.setAttribute('aria-expanded',a?'true':'false');
  });
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('acik');ac.setAttribute('aria-expanded','false');}});}

  // Üst gölge
  var ust=d.querySelector('.ust');
  window.addEventListener('scroll',function(){if(ust)ust.classList.toggle('golge',window.scrollY>20);},{passive:true});

  // Görünür olma
  var ogeler=d.querySelectorAll('.gor,.maske');
  if('IntersectionObserver' in window&&!azHareket){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('ici');io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
    ogeler.forEach(function(o){io.observe(o);});
  }else{ogeler.forEach(function(o){o.classList.add('ici');});}

  // Parallax (hero fotoğrafı)
  var foto=d.querySelector('.hero-foto');
  if(foto&&!azHareket){
    var bekle=false;
    window.addEventListener('scroll',function(){
      if(bekle)return;bekle=true;
      requestAnimationFrame(function(){var y=Math.min(window.scrollY,900);foto.style.transform='translate3d(0,'+(y*0.25)+'px,0)';bekle=false;});
    },{passive:true});
  }

  // İmleci izleyen görsel (çalışma alanları listesi)
  var iz=d.querySelector('.izleyen');
  if(iz&&!azHareket&&window.matchMedia('(hover:hover)').matches){
    var img=iz.querySelector('img');
    d.querySelectorAll('.alanlar a[data-foto]').forEach(function(a){
      a.addEventListener('mouseenter',function(){img.src=a.getAttribute('data-foto');iz.classList.add('acik');});
      a.addEventListener('mouseleave',function(){iz.classList.remove('acik');});
      a.addEventListener('mousemove',function(e){iz.style.left=(e.clientX+170)+'px';iz.style.top=e.clientY+'px';});
    });
  }

  // Form -> WhatsApp
  d.querySelectorAll('form[data-wa]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var v=function(n){var el=f.elements[n];return el?el.value.trim():'';};
      var m='Merhaba, web sitesi üzerinden bilgi talebi:\nAd Soyad: '+v('ad')+'\nTelefon: '+v('tel')+'\nKonu: '+v('konu')+'\nKısa not: '+v('mesaj');
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');
    });
  });

  // Çerez bilgilendirmesi (yalnızca tercih saklanır)
  var c=d.querySelector('.cerez');
  if(c){
    var t=null;try{t=localStorage.getItem('cerez-tercih');}catch(x){}
    if(!t)c.hidden=false;
    c.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      try{localStorage.setItem('cerez-tercih',b.dataset.tercih);}catch(x){}
      c.hidden=true;
    });
  }

  var yil=d.getElementById('yil');if(yil)yil.textContent=new Date().getFullYear();
})();

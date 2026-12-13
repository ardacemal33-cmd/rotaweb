/* Rotaweb sunum · ortak etkileşim katmanı (CSP uyumlu, harici dosya) */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
  var d=document;

  // Başlıkları kelimelere böl
  d.querySelectorAll('[data-split]').forEach(function(el){
    var walk=function(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var f=d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(t){
            if(!t) return;
            if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return;}
            var w=d.createElement('span');w.className='fx-w';var i=d.createElement('span');i.textContent=t;w.appendChild(i);f.appendChild(w);
          });
          n.parentNode.replaceChild(f,n);
        } else if(n.nodeType===1 && n.tagName!=='BR'){ walk(n); }
      });
    };
    walk(el);
    el.querySelectorAll('.fx-w>span').forEach(function(s,i){s.style.transitionDelay=(i*45)+'ms';});
  });

  var watch=d.querySelectorAll('[data-split],.fx-img');
  if(reduce||!('IntersectionObserver' in window)){watch.forEach(function(e){e.classList.add('fx-in');});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target);}});},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
    watch.forEach(function(e){io.observe(e);});
  }

  // Kart spot ışığı
  d.querySelectorAll('.fx-spot').forEach(function(c){
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});
  });

  if(reduce) return;

  // İlerleme çubuğu + paralaks
  var bar=d.createElement('div');bar.className='fx-progress';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);
  var par=d.querySelectorAll('[data-parallax]');var ticking=false;
  function onScroll(){
    var h=d.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();var s=parseFloat(el.getAttribute('data-parallax'))||.15;var off=(r.top+r.height/2-innerHeight/2)*-s;el.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)';});
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  onScroll();

  // Sayfa geçişi
  d.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target) return;
    var u=new URL(a.href,location.href);
    if(u.origin!==location.origin||u.pathname===location.pathname||!/^https?:/.test(u.protocol)) return;
    e.preventDefault();d.body.classList.add('fx-leave');setTimeout(function(){location.href=a.href;},300);
  });
  addEventListener('pageshow',function(e){if(e.persisted) d.body.classList.remove('fx-leave');});

  if(!fine) return;

  // Mıknatıs butonlar
  d.querySelectorAll('[data-magnet]').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)';});
    b.addEventListener('pointerleave',function(){b.style.transform='';});
  });

  // Özel imleç: sadece koyu (L-b) düzende
  if(d.body.classList.contains("L-b")){
  var cur=d.createElement('div');cur.className='fx-cursor';cur.setAttribute('aria-hidden','true');d.body.appendChild(cur);
  var x=0,y=0,cx=0,cy=0;
  addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;cur.classList.add('on');var t=e.target.closest('a,button,summary');cur.classList.toggle('hover',!!t);});
  d.addEventListener('pointerleave',function(){cur.classList.remove('on');});
  (function loop(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(loop);})();
  }
})();

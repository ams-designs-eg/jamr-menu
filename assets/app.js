(function(){
  if(/[?&]static/.test(location.search)){document.documentElement.classList.add('noanim');}
  var hd=document.getElementById('hd');
  var onScroll=function(){ hd.classList.toggle('is-stuck', window.scrollY>60); };
  onScroll(); addEventListener('scroll',onScroll,{passive:true});

  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }
})();

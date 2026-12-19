(function(){
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var sel=".vignette-card,.voice,.cred-card,.story-tile,.beyond-stories li,.story,.offer,.step,.proof-card,.recog-item,.contact-stack>*";
  var els=[].slice.call(document.querySelectorAll(sel));
  var h=document.querySelector(".hero-cover .wrap");if(h)h.classList.add("hero-in");
  var vh=window.innerHeight;
  els=els.filter(function(e){return e.getBoundingClientRect().top>vh*0.9&&e.getBoundingClientRect().left<window.innerWidth-8});
  els.forEach(function(e){e.classList.add("rv-pre")});
  var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("rv-in");o.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  els.forEach(function(e){o.observe(e)});
})();

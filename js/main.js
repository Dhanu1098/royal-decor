(function(){
  'use strict';
  var $=function(s,p){return(p||document).querySelector(s)};
  var $$=function(s,p){return Array.from((p||document).querySelectorAll(s))};

  window.addEventListener('load',function(){
    setTimeout(function(){$('#preloader').classList.add('hidden')},300);
  });

  var nav=$('#nav');
  function onScroll(){nav.classList.toggle('scrolled',window.scrollY>30)}
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  var toggle=$('#navToggle');
  var menu=$('#navMenu');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      toggle.classList.toggle('open');
      menu.classList.toggle('open');
    });
    $$('.nav-link',menu).forEach(function(link){
      link.addEventListener('click',function(){
        toggle.classList.remove('open');
        menu.classList.remove('open');
      });
    });
  }

  if('IntersectionObserver' in window){
    var sections=$$('section[id]');
    var navLinks=$$('.nav-link');
    var navObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var id=e.target.id;
          navLinks.forEach(function(l){
            l.classList.toggle('active',l.getAttribute('href')==='#'+id);
          });
        }
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    sections.forEach(function(s){navObs.observe(s)});

    var revealObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('in-view');
          revealObs.unobserve(e.target);
        }
      });
    },{threshold:.1,rootMargin:'0px 0px -50px 0px'});
    $$('.reveal').forEach(function(el){revealObs.observe(el)});
  }else{
    $$('.reveal').forEach(function(el){el.classList.add('in-view')});
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var href=a.getAttribute('href');
      if(href.length>1){
        var target=$(href);
        if(target){
          e.preventDefault();
          window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'});
        }
      }
    });
  });
})();

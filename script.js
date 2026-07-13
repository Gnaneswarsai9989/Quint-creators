(function(){
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav background on scroll ---------- */
  var nav = document.getElementById('nav');
  function onScroll(){
    if(window.scrollY > 24){ nav.classList.add('scrolled'); }
    else{ nav.classList.remove('scrolled'); }
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');
  if(toggle){
    toggle.addEventListener('click', function(){
      var open = toggle.classList.toggle('open');
      if(navLinks){
        navLinks.style.display = open ? 'flex' : '';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '64px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.flexDirection = 'column';
        navLinks.style.background = 'rgba(10,10,11,0.96)';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
      }
    });
    navLinks && navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        toggle.classList.remove('open');
        navLinks.style.display = '';
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- Custom cursor dot (desktop only) ---------- */
  var cursorDot = document.getElementById('cursorDot');
  if(cursorDot && matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.addEventListener('mousemove', function(e){
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    document.addEventListener('mouseleave', function(){ cursorDot.style.opacity = '0'; });
    document.addEventListener('mouseenter', function(){ cursorDot.style.opacity = '1'; });
  }

  /* ---------- Draggable filmstrip ---------- */
  var wrap = document.querySelector('.filmstrip-wrap');
  var strip = document.getElementById('filmstrip');
  if(wrap && strip){
    var isDown = false, startX, scrollLeft;

    function start(x){
      isDown = true;
      wrap.classList.add('dragging');
      startX = x - wrap.offsetLeft;
      scrollLeft = wrap.scrollLeft;
    }
    function move(x){
      if(!isDown) return;
      var walk = (x - wrap.offsetLeft - startX);
      wrap.scrollLeft = scrollLeft - walk;
    }
    function end(){
      isDown = false;
      wrap.classList.remove('dragging');
    }

    wrap.addEventListener('mousedown', function(e){ start(e.pageX); });
    document.addEventListener('mousemove', function(e){ move(e.pageX); });
    document.addEventListener('mouseup', end);

    wrap.addEventListener('touchstart', function(e){ start(e.touches[0].pageX); }, { passive:true });
    wrap.addEventListener('touchmove', function(e){ move(e.touches[0].pageX); }, { passive:true });
    wrap.addEventListener('touchend', end);

    /* prevent click-through of anchors while dragging accidentally handled elsewhere */
  }

  /* ---------- Smooth anchor offset for fixed nav ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(id.length > 1){
        var target = document.querySelector(id);
        if(target){
          e.preventDefault();
          var top = target.getBoundingClientRect().top + window.pageYOffset - 84;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

})();

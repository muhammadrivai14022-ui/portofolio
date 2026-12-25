var f=document.getElementById('gf');if(f){if(f.sheet)f.media='all';else f.addEventListener('load',function(){f.media='all'})}
;

(function () {
  var btn = document.getElementById('open-live'), box = document.getElementById('live'), fr = document.getElementById('live-frame');
  btn.addEventListener('click', function () {
    var open = box.hidden;
    box.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Tutup karya langsung' : 'Coba langsung karya saya';
    if (open && !fr.src) fr.src = fr.getAttribute('data-src');
  });
})();

;

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  /* GSAP: animasi masuk */
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    var split = SplitText.create('#nama', { type: 'words,chars', wordsClass: 'nw', aria: 'none' });
    var tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    tl.from('.kicker', { y: 12, opacity: 0, duration: .5 }, 0)
      .from(split.chars, { yPercent: 110, opacity: 0, rotate: 6, duration: .8, stagger: .04 }, .1)
      .from('.role', { y: 16, opacity: 0, duration: .6 }, .6)
      .from('.top .social li', { y: 18, opacity: 0, duration: .5, stagger: .1 }, .75)
      .from('.top .btn', { y: 14, opacity: 0, duration: .5, stagger: .08 }, .7)
      
      .from('#idcard', { y: -720, duration: 2, ease: 'elastic.out(1, .75)', force3D: true, onComplete: function () { window.__drop = 0; } }, .25);
    window.__drop = 1;
    window.__heroIn = function () { var h = document.getElementById('profil'); if ('IntersectionObserver' in window && h) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); tl.play(); } }, { threshold: .2 }); o.observe(h); } else tl.play(); };

    gsap.utils.toArray('section').forEach(function (sec) {
      gsap.from(sec.children, { y: 36, opacity: 0, duration: .8, ease: 'power3.out', stagger: .12,
        scrollTrigger: { trigger: sec, start: 'top 82%', once: true } });
    });
    gsap.from('.phone', { y: 50, opacity: 0, duration: .8, ease: 'power3.out', stagger: .12,
      scrollTrigger: { trigger: '.shots', start: 'top 85%', once: true } });
    gsap.from('.hard li', { y: 24, opacity: 0, duration: .6, stagger: .15,
      scrollTrigger: { trigger: '.hard', start: 'top 85%', once: true } });
    gsap.from('.level i.on', { scaleX: 0, transformOrigin: 'left center', duration: .5, stagger: .05, ease: 'power2.out',
      scrollTrigger: { trigger: '.hard', start: 'top 80%', once: true } });
  }

  var dot = document.getElementById('follow');
  if (dot && window.gsap && window.matchMedia('(pointer: fine)').matches) {
    var dx = gsap.quickTo(dot, 'x', { duration: .45, ease: 'back.out(1.4)' }), dy = gsap.quickTo(dot, 'y', { duration: .45, ease: 'back.out(1.4)' });
    window.addEventListener('pointermove', function (e) { dot.classList.add('on'); dx(e.clientX); dy(e.clientY); }, { passive: true });
    document.addEventListener('pointerleave', function () { dot.classList.remove('on'); });
  }
})();

;

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Bintang */
  var cv = document.getElementById('stars'), cx = cv.getContext('2d'), W, H, stars = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = W < 600 ? 0 : 60; stars = [];
    for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, s: Math.random() * .02 + .005 });
  }
  function draw() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) { var t = stars[i]; t.p += reduce ? 0 : t.s;
      cx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t.p)); cx.fillStyle = '#dfe7ff'; cx.beginPath(); cx.arc(t.x, t.y, t.r, 0, 6.283); cx.fill(); }
    if (!reduce) requestAnimationFrame(draw);
  }
  size(); draw(); window.addEventListener('resize', function () { size(); if (reduce) draw(); });

  /* Teks mengetik */
  var tp = document.getElementById('typed'), words = ['Web Developer', 'Pembuat Tools Interaktif', 'Hand Tracking & Kamera', 'Dibuat lewat HP'], wi = 0, ci = 0, del = false;
  if (!reduce) (function tick() {
    var w = words[wi]; tp.textContent = w.slice(0, ci);
    if (!del && ci === w.length) { del = true; return setTimeout(tick, 1400); }
    if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
    ci += del ? -1 : 1; setTimeout(tick, del ? 35 : 70);
  })();

  /* Barcode */
  var bc = document.getElementById('barcode');
  for (var b = 0; b < 46; b++) { var el = document.createElement('i'); el.style.width = (Math.random() > .6 ? 3 : (Math.random() > .5 ? 2 : 1)) + 'px'; el.style.marginRight = (Math.random() > .5 ? 2 : 1) + 'px'; bc.appendChild(el); }

  /* Navigasi */
  var links = [].slice.call(document.querySelectorAll('.pill a'));
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href')); if (!t) return; e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(t, { offset: -70 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id); }); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['home', 'tentang', 'karya', 'progres', 'cerita', 'kontak'].forEach(function (id) { var e = document.getElementById(id); if (e) io.observe(e); });
  }

  /* Kartu: tarik, goyang, lempar (GSAP Draggable + Inertia) */
  if (!window.gsap || !window.Draggable) return;
  gsap.registerPlugin(Draggable, InertiaPlugin);
  var stage = document.getElementById('stage'), card = document.getElementById('idcard'), inner = card.querySelector('.card-in'), strap = document.getElementById('strap');
  var back, delayed, coarse = window.matchMedia('(pointer: coarse)').matches;
  function ax() { return stage.clientWidth / 2; }
  function drawStrap() {
    var x = gsap.getProperty(card, 'x'), y = gsap.getProperty(card, 'y');
    var cxp = ax() + x, cyp = 150 + y - 14, sway = gsap.getProperty(inner, 'rotation');
    var mx = (ax() + cxp) / 2 + sway * 1.5, my = cyp * .55;
    strap.setAttribute('d', 'M' + ax() + ' -10 Q' + mx + ' ' + my + ' ' + cxp + ' ' + cyp);
    gsap.set(card, { rotation: Math.max(-35, Math.min(35, x / 5)), transformOrigin: '50% 0' });
  }
  var copy = document.querySelector('.copy'), qx = gsap.quickTo(copy, 'x', { duration: .9, ease: 'power3.out' }), qy = gsap.quickTo(copy, 'y', { duration: .9, ease: 'power3.out' });
  function follow() { if (window.__drop) return; qx(gsap.getProperty(card, 'x') * .08); qy(gsap.getProperty(card, 'y') * .08); }
  gsap.ticker.add(drawStrap); gsap.ticker.add(follow); drawStrap();
  if (!reduce) gsap.to(inner, { rotation: 2.2, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, startAt: { rotation: -2.2 } });
  function springBack() { back = gsap.to(card, { x: 0, y: 0, duration: 1.8, ease: 'elastic.out(1, 0.35)' }); }
  Draggable.create(card, {
    type: coarse ? 'x' : 'x,y', bounds: stage, inertia: true, edgeResistance: .85, allowContextMenu: true,
    onPress: function () { if (back) back.kill(); if (delayed) delayed.kill(); gsap.to(inner, { scale: 1.04, duration: .2 }); },
    onRelease: function () { gsap.to(inner, { scale: 1, duration: .3 }); delayed = gsap.delayedCall(.9, springBack); }
  });
})();

;

/* Liquid glass tanpa React: SVG feDisplacementMap + backdrop-filter, parameter sama dengan GlassSurface */
(function () {
  var P = { distortionScale: -180, displace: .5, borderWidth: .07, brightness: 50, opacity: .93, blur: 11, saturation: 1, red: 0, green: 10, blue: 20 };
  var ua = navigator.userAgent, ok = false;
  var svgNS = 'http://www.w3.org/2000/svg', host = document.createElementNS(svgNS, 'svg');
  host.setAttribute('width', '0'); host.setAttribute('height', '0'); host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  var defs = document.createElementNS(svgNS, 'defs'); host.appendChild(defs); document.body.appendChild(host);
  var n = 0;
  function mapURL(w, h, r) {
    var e = Math.min(w, h) * (P.borderWidth * .5);
    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>' +
      '<linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="black"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#r)"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#b)" style="mix-blend-mode:difference"/>' +
      '<rect x="' + e + '" y="' + e + '" width="' + (w - e * 2) + '" height="' + (h - e * 2) + '" rx="' + r + '" fill="hsl(0 0% ' + P.brightness + '% / ' + P.opacity + ')" style="filter:blur(' + P.blur + 'px)"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  function chan(id, inn, scale, m) {
    return '<feDisplacementMap in="SourceGraphic" in2="map" result="d' + id + '" scale="' + scale + '" xChannelSelector="R" yChannelSelector="G"/>' +
      '<feColorMatrix in="d' + id + '" type="matrix" values="' + m + '" result="' + id + '"/>';
  }
  function make(el) {
    var id = 'lg' + (n++), f = document.createElementNS(svgNS, 'filter');
    f.setAttribute('id', id); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.setAttribute('x', '0%'); f.setAttribute('y', '0%'); f.setAttribute('width', '100%'); f.setAttribute('height', '100%');
    f.innerHTML = '<feImage x="0" y="0" width="100%" height="100%" result="map"/>' +
      chan('R', 0, P.distortionScale + P.red, '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0') +
      chan('G', 0, P.distortionScale + P.green, '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0') +
      chan('B', 0, P.distortionScale + P.blue, '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0') +
      '<feBlend in="R" in2="G" mode="screen" result="rg"/><feBlend in="rg" in2="B" mode="screen" result="out"/><feGaussianBlur in="out" stdDeviation="' + P.displace + '"/>';
    defs.appendChild(f);
    function update() {
      var w = Math.round(el.clientWidth), h = Math.round(el.clientHeight); if (!w || !h) return;
      var r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2, w / 2);
      f.querySelector('feImage').setAttribute('href', mapURL(w, h, r));
      var v = 'url(#' + id + ') saturate(' + P.saturation + ')';
      el.style.backdropFilter = v; el.style.webkitBackdropFilter = v;
    }
    update();
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(el);
  }
  document.querySelectorAll('.pill, .tabs, .cta a.ghost, .social a, .facts li').forEach(function (el) {
    el.classList.add('glass'); if (ok) make(el);
  });
})();

;

(function () {
  /* Tab portfolio */
  var tabs = [].slice.call(document.querySelectorAll('.tabs button'));
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on));
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (window.gsap) gsap.from('#' + t.getAttribute('aria-controls') + ' > *', { y: 18, opacity: 0, duration: .45, stagger: .06, ease: 'power2.out' });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
})();

;

(function () {
  var big = document.querySelector('.t-big'); if (!big) return;
  function fit() {
    big.style.fontSize = '';
    var max = big.parentElement.clientWidth - 16, w = big.offsetWidth;
    if (w > max) big.style.fontSize = (parseFloat(getComputedStyle(big).fontSize) * max / w) + 'px';
  }
  fit(); window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

;

(function(){
  var sp=document.getElementById('hspot'),mk=document.getElementById('hmask');
  if(!sp||!mk)return;
  function on(){mk.classList.add('on')}
  function off(){mk.classList.remove('on')}
  sp.addEventListener('pointerdown',on);
  sp.addEventListener('contextmenu',function(e){e.preventDefault()});
  window.addEventListener('pointerup',off);
  window.addEventListener('pointercancel',off);
  window.addEventListener('blur',off);
})();

;

(function(){
  var el=document.getElementById('intro'),iw=document.getElementById('iw'),inn=document.getElementById('in'),ib=document.getElementById('ib'),
  words=['Ide','Kode','Karya'],cur=0,t0=performance.now(),D=900,done=false;
  function pad(n){return ('00'+n).slice(-3)}
  function end(){
    if(done)return;done=true;el.classList.add('out');
    setTimeout(function(){document.body.classList.remove('ld');if(window.__lenis)window.__lenis.start();if(window.__heroIn)window.__heroIn();},750);
    setTimeout(function(){el.remove()},1000);
  }
  if(window.__lenis)window.__lenis.stop();
  document.getElementById('skip').onclick=end;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){end();return;}
  (function tick(now){
    if(done)return;
    var p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,2.2),n=Math.round(e*100);
    inn.textContent=pad(n);ib.style.strokeDashoffset=289*(1-e);
    var w=Math.min(2,Math.floor(e*3));
    if(w!==cur){cur=w;iw.classList.add('sw');setTimeout(function(){iw.textContent=words[cur];iw.classList.remove('sw')},300)}
    if(p>=1){setTimeout(end,250);return}
    requestAnimationFrame(tick);
  })(t0);
  setTimeout(function(){if(window.__heroIn)window.__heroIn()},7500);
})();

;

(function(){
  var cv=document.getElementById('ht'),sec=document.getElementById('foto');if(!cv)return;
  var img=new Image(),W=cv.width,H=cv.height,dots=[],tmp=document.createElement('canvas'),ctx=cv.getContext('2d'),tc=tmp.getContext('2d'),last=-1,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  tmp.width=W;tmp.height=H;var dc=document.createElement('canvas');dc.width=W;dc.height=H;
  function prog(){var r=sec.getBoundingClientRect(),vh=innerHeight;return reduce?1:Math.max(0,Math.min(1,(vh*.95-r.top)/(r.height*.95)))}
  function draw(p){
    if(Math.abs(p-last)<.004)return;last=p;ctx.clearRect(0,0,W,H);
    ctx.drawImage(dc,0,0);
    var e=p*(H+180);tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(img,0,0);
    tc.globalCompositeOperation='destination-in';var g=tc.createLinearGradient(0,e-180,0,e);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');tc.fillStyle=g;tc.fillRect(0,0,W,H);
    ctx.drawImage(tmp,0,0);
  }
  var tick=false;function onS(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;draw(prog())})}
  img.onload=function(){
    tc.drawImage(img,0,0);var px=tc.getImageData(0,0,W,H).data,gs=innerWidth<760?16:13;
    for(var y=gs/2;y<H;y+=gs)for(var x=gs/2;x<W;x+=gs){var k=((y|0)*W+(x|0))*4,a=px[k+3]/255;if(a<.5)continue;var lum=(px[k]*.3+px[k+1]*.59+px[k+2]*.11)/255;dots.push([x,y,gs*.62*(.28+.72*(1-lum))])}
    var x2=dc.getContext('2d');x2.fillStyle='#5b7bff';x2.beginPath();for(var j=0;j<dots.length;j++){var q=dots[j];x2.moveTo(q[0]+q[2],q[1]);x2.arc(q[0],q[1],q[2],0,6.2832)}x2.fill();
    draw(prog());addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);
  };
  img.src=cv.dataset.src;
})();

;

(function(){
  var sec=document.getElementById('foto');if(!sec)return;
  var box=sec.querySelector('.box'),ph=sec.querySelector('.ph'),chips=[].slice.call(sec.querySelectorAll('.chip')),
  lv=[.3,.62,.46,.74,.2],n=chips.length,a0=0,t0=0,on=false,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(){
    var w=box.offsetWidth,py=ph.offsetTop,ph_=ph.offsetHeight,rx=w*.58,ry=w*.13;
    chips.forEach(function(c,i){
      var a=a0+i*6.2832/n,d=(Math.sin(a)+1)/2,sz=c.offsetWidth,
      x=w/2+rx*Math.cos(a),y=py+ph_*lv[i%lv.length]+ry*Math.sin(a),sc=.7+.4*d;
      c.style.transform='translate3d('+(x-sz/2).toFixed(1)+'px,'+(y-sz/2).toFixed(1)+'px,0) scale('+sc.toFixed(3)+')';
      c.style.opacity=(.5+.5*d).toFixed(2);c.style.zIndex=d>.5?2:0;
    });
  }
  function loop(t){if(!on)return;a0+=(t-t0)*.00042;t0=t;place();requestAnimationFrame(loop)}
  place();addEventListener('resize',place);
  if(reduce)return;
  new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;t0=performance.now();requestAnimationFrame(loop)}else if(!v)on=false},{rootMargin:'100px'}).observe(sec);
})();

;

(function(){
  var ul=document.querySelector('ul.tools');if(!ul)return;
  var li=[].slice.call(ul.children),rows=[[],[],[]];li.forEach(function(x,i){rows[i%3].push(x)});
  var w=document.createElement('div');w.className='tmq';w.setAttribute('aria-hidden','true');
  rows.forEach(function(r,i){
    var row=document.createElement('div');row.className='row'+(i==1?' r':'');
    for(var k=0;k<2;k++){var g=document.createElement('ul');g.className='g';r.forEach(function(x){g.appendChild(x.cloneNode(true))});row.appendChild(g)}
    w.appendChild(row);
  });
  ul.classList.add('sr');ul.parentNode.insertBefore(w,ul);
})();

;

(function(){
  var pill=document.querySelector('.pill'),m=document.getElementById('mascot');if(!pill||!m)return;
  var links=[].slice.call(pill.querySelectorAll('a'));
  function pos(){var a=pill.querySelector('a.on')||links[0],r=a.getBoundingClientRect(),p=pill.getBoundingClientRect();m.style.transform='translate3d('+(r.left+r.width/2-22).toFixed(1)+'px,'+(p.top-42).toFixed(1)+'px,0)'}
  var mo=new MutationObserver(pos);links.forEach(function(a){mo.observe(a,{attributes:true,attributeFilter:['class']})});
  pill.addEventListener('scroll',pos,{passive:true});addEventListener('resize',pos);addEventListener('load',pos);pos();
  var hx=document.getElementById('home'),t=hx.querySelector('.hx-t'),p=hx.querySelector('.hx-p'),ms=[].slice.call(hx.querySelectorAll('.hx-m')),vis=true,cur=0,run=false;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  function loop(){
    var h=hx.offsetHeight,y=Math.max(0,-hx.getBoundingClientRect().top);cur+=(y-cur)*.14;
    var f=Math.min(1,cur/(h*.7));
    t.style.transform='translate3d(0,'+(cur*.55).toFixed(1)+'px,0) scale('+(1+f*.12).toFixed(3)+')';t.style.opacity=(1-f*1.1).toFixed(2);
    p.style.transform='translate3d(0,'+(cur*.14).toFixed(1)+'px,0) scale('+(1+cur*.00022).toFixed(3)+')';
    ms[0].style.transform='translate3d(0,'+(cur*.1).toFixed(1)+'px,0) scale('+(1+cur*.00035).toFixed(3)+')';
    if(ms[1])ms[1].style.transform='translate3d(0,'+(cur*.34).toFixed(1)+'px,0) scale('+(1+cur*.0004).toFixed(3)+')';
    if(vis||Math.abs(y-cur)>.5)requestAnimationFrame(loop);else run=false;
  }
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(loop)}},{rootMargin:'50px'}).observe(hx);
})();

;

(function(){
  var fs=[].slice.call(document.querySelectorAll('.fold'));
  fs.forEach(function(f){var b=f.querySelector('.fo');b.addEventListener('click',function(){b.setAttribute('aria-expanded',String(f.classList.toggle('open')))})});
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var f=e.target;setTimeout(function(){f.classList.add('open');f.querySelector('.fo').setAttribute('aria-expanded','true')},400);io.unobserve(f)}})},{threshold:.6});
  fs.forEach(function(f){io.observe(f)});
})();

;
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js')})}

(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.id = 'deep'; c.setAttribute('aria-hidden','true'); document.body.prepend(c);
  const g = c.getContext('2d');
  let W, H, tx = 0, ty = 0, x = 0, y = 0;
  const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  resize(); addEventListener('resize', resize);
  const rnd = () => ({x:(Math.random()-.5)*2, y:(Math.random()-.5)*2, z:Math.random()*.95+.05});
  const stars = Array.from({length:70}, rnd);
  const clamp = v => Math.max(-1, Math.min(1, v));

  addEventListener('pointermove', e => { tx = e.clientX/W*2-1; ty = e.clientY/H*2-1; });
  const tilt = e => { if (e.gamma == null) return; tx = clamp(e.gamma/25); ty = clamp((e.beta-45)/25); };
  addEventListener('deviceorientation', tilt);
  // iPhone par phone tilt ki ijazat pehle tap par maangni parti hai
  addEventListener('click', () => {
    const D = window.DeviceOrientationEvent;
    if (D && D.requestPermission) D.requestPermission().catch(() => {});
  }, {once:true});

  // purane flat fanoos ki jagah ghoomne wale 3D fanoos
  document.querySelectorAll('.hang').forEach(old => {
    const h = document.createElement('div');
    h.className = old.getAttribute('class') + ' h3'; h.setAttribute('aria-hidden','true');
    old.replaceWith(h);
    h.style.setProperty('--w', (h.offsetWidth || 42) + 'px');
    h.innerHTML = '<i></i><div class="box">' +
      [0,1,2,3,4,5].map(i => `<b style="--i:${i}"></b>`).join('') +
      '<u style="top:-5%"></u><u style="bottom:-5%"></u></div>';
  });

  const set = (el, rx, ry) => {
    const a = Math.hypot(rx, ry);
    el.style.setProperty('--axis', a ? `${rx/a} ${ry/a} 0` : '0 1 0');
    el.style.setProperty('--ang', a.toFixed(2) + 'deg');
  };

  const cache = {}; const Q = s => { const n = performance.now(); if (!cache[s] || n - cache[s].t > 800) cache[s] = {t:n, l:[...document.querySelectorAll(s)]}; return cache[s].l; };
  function frame(){
    x += (tx-x)*.06; y += (ty-y)*.06;
    g.clearRect(0,0,W,H);
    for (const s of stars){
      s.z -= .0016; if (s.z < .05) Object.assign(s, rnd(), {z:1});
      const px = W/2 + (s.x/s.z)*W*.35 - x*30/s.z*.3, py = H/2 + (s.y/s.z)*H*.35 - y*30/s.z*.3;
      g.globalAlpha = Math.min(.9, 1-s.z); g.fillStyle = '#ffe7a8';
      g.beginPath(); g.arc(px, py, Math.min(3, .5/s.z), 0, 6.3); g.fill();
    }
    Q('.pt,.name,.write,.book,.scene .mosque').forEach(el => set(el, -y*9, x*12));
    Q('.stop.on').forEach(el => set(el, -y*7, x*10));
    Q('.scene .grad').forEach(el => {
      set(el, -y*8, x*16); el.style.setProperty('--px', x*14+'px'); el.style.setProperty('--py', y*8+'px');
    });
    // dua aur family cards scroll ke saath 3D mein ghoomte hain
    Q('.duaitem,.fam').forEach(el => {
      const r = el.getBoundingClientRect(), d = clamp((r.top + r.height/2 - H/2)/(H/2));
      el.style.transform = `perspective(800px) rotateX(${-d*28}deg) rotateY(${x*8}deg) scale(${1-Math.abs(d)*.08})`;
    });
    const sk = Q('.skyline')[0]; if (sk) sk.style.translate = (-x*16) + 'px ' + (-y*5) + 'px';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const shoot = () => {
    if (document.hidden) return;
    const s = document.createElement('div'); s.className = 'shoot';
    s.style.left = 40 + Math.random()*60 + 'vw'; s.style.top = Math.random()*30 + 'vh'; document.body.append(s);
    setTimeout(() => s.remove(), 1400);
  };
  setTimeout(shoot, 2500); setInterval(() => { if (Math.random() < .7) shoot(); }, 4500);
  // kahin bhi tap karein to sunehri lehar aur chingariyan
  addEventListener('pointerdown', e => {
    if (e.target.closest('button,a,input,.gate,.certv')) return;
    const r = document.createElement('div'); r.className = 'ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.append(r); setTimeout(() => r.remove(), 1000);
    if (window.burst) burst(e.clientX, e.clientY, 26);
  });
})();
(function(){
  if (document.body.dataset.page !== 'home' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wishes = ['Allah aapke ilm mein barkat de','Aap ki har dua qabool ho','Hamesha muskuraati rahein','Aap par hamein fakhar hai','Zindagi ka har safar aasan ho','Allah aap ko khushiyon se bhar de'];
  let wi = 0;
  document.addEventListener('click', e => {
    const m = e.target.closest('.moon'), l = e.target.closest('.hang');
    if (m) {
      document.querySelectorAll('.wish').forEach(w => w.remove());
      const w = document.createElement('div'); w.className = 'wish'; w.textContent = wishes[wi++ % wishes.length];
      document.body.append(w); setTimeout(() => w.remove(), 4700);
      for (let i = 0; i < 5; i++) setTimeout(() => { const s = document.createElement('div'); s.className = 'shoot';
        s.style.left = 30 + Math.random()*70 + 'vw'; s.style.top = Math.random()*35 + 'vh'; document.body.append(s); setTimeout(() => s.remove(), 1400); }, i*180);
      if (window.burst) burst(innerWidth*.75, innerHeight*.15, 70);
    }
    if (l) { l.classList.remove('swing'); void l.offsetWidth; l.classList.add('swing'); const r = l.getBoundingClientRect(); if (window.burst) burst(r.left + r.width/2, r.top + r.height*.7, 40); }
  });
  // jugnu
  for (let i = 0; i < 12; i++) { const f = document.createElement('div'); f.className = 'fly';
    f.style.cssText = `left:${Math.random()*95}vw;top:${58 + Math.random()*28}vh;--dx:${(Math.random()-.5)*90}px;--dy:${-30-Math.random()*90}px;animation-delay:${-Math.random()*8}s;animation-duration:${6+Math.random()*6}s`;
    document.body.append(f); }
})();
(function(){
  if (document.body.dataset.page !== 'safar' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = document.createElement('div'); bar.className = 'pbar'; document.body.append(bar);
  const diya = document.getElementById('diya'); let last = 0;
  const seen = new WeakSet();
  addEventListener('scroll', () => {
    bar.style.width = scrollY/Math.max(1, document.documentElement.scrollHeight - innerHeight)*100 + '%';
    const n = performance.now(); if (n - last < 45 || !diya) return; last = n;
    const r = diya.getBoundingClientRect(), s = document.createElement('div'); s.className = 'spark';
    s.style.left = r.left + r.width/2 + 'px'; s.style.top = r.top + r.height/2 + 'px';
    s.style.setProperty('--sx', (Math.random()-.5)*50 + 'px'); s.style.setProperty('--sy', 15 + Math.random()*35 + 'px');
    document.body.append(s); setTimeout(() => s.remove(), 1200);
  }, {passive:true});
  // naya padaao aate hi chingariyan
  const mo = new MutationObserver(ms => ms.forEach(m => {
    const el = m.target; if (!el.classList.contains('stop') || !el.classList.contains('on') || seen.has(el)) return;
    seen.add(el); const r = el.getBoundingClientRect(); if (window.burst) burst(r.left + r.width/2, r.top + r.height/2, 45);
  }));
  const hook = () => document.querySelectorAll('.stop').forEach(e => mo.observe(e, {attributes:true, attributeFilter:['class']}));
  hook(); setTimeout(hook, 600);
})();
(function(){
  if (document.body.dataset.page !== 'safar') return;
  document.addEventListener('click', e => {
    const s = e.target.closest('.stop'); if (!s || !s.classList.contains('on')) return;
    s.classList.remove('spin'); void s.offsetWidth; s.classList.add('spin');
    if (window.burst) burst(e.clientX, e.clientY, 36);
    setTimeout(() => s.classList.remove('spin'), 1200);
  });
})();

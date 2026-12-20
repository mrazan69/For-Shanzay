/* Shuruat: kamaan kheencho, teer dil par lagta hai, phir site khulti hai */
(function(){
  if(page !== 'home') return;
  const body = document.body;
  const markDone = () => { try{ sessionStorage.setItem('introDone','1'); }catch(e){} };
  let seen = false; try{ seen = sessionStorage.getItem('introDone') === '1'; }catch(e){}
  if(seen || reduce){ body.classList.remove('intro-on'); return; }

  try{
    const el = document.createElement('div'); el.id = 'intro';
    el.innerHTML = `
<button class="i-skip" type="button">chhodo</button>
<p class="i-top">tumhare liye, ek chhoti si cheez</p>
<div class="i-heart" id="iHeart">
  <span class="i-dot" style="left:-14px;top:8px"></span><span class="i-dot" style="right:-12px;top:-6px;animation-delay:.8s"></span><span class="i-dot" style="right:-18px;bottom:14px;animation-delay:1.6s"></span><span class="i-dot" style="left:-8px;bottom:-4px;animation-delay:2.2s"></span>
  <svg viewBox="0 0 100 92" aria-hidden="true"><defs><linearGradient id="ih" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff86ab"/><stop offset="1" stop-color="#d11f5e"/></linearGradient></defs>
  <path d="M50 88C20 64 3 47 3 29 3 14 15 3 29 3c9 0 17 4 21 12C54 7 62 3 71 3c14 0 26 11 26 26 0 18-17 35-47 59z" fill="url(#ih)"/>
  <ellipse cx="30" cy="25" rx="11" ry="7" transform="rotate(-35 30 25)" fill="#fff" opacity=".55"/></svg>
</div>
<div class="i-bowzone" id="iZone" tabindex="0" role="button" aria-label="Kamaan neeche kheench kar chhodo. Keyboard par Enter dabao">
  <svg class="i-bow" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
    <path d="M6 78Q60 -6 114 78" fill="none" stroke="#3b1f1f" stroke-width="4.5" stroke-linecap="round"/>
    <path id="iString" d="M6 78L114 78" fill="none" stroke="#3b1f1f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <g id="iArrow">
      <line x1="60" y1="80" x2="60" y2="-6" stroke="#6a2a2a" stroke-width="3" stroke-linecap="round"/>
      <path d="M54 -4L60 -21L66 -4z" fill="#d4a64a" stroke="#a9791f" stroke-width="1"/>
      <path d="M60 82L53 72M60 82L67 72M60 75L53 65M60 75L67 65" stroke="#e0457b" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </svg>
</div>
<p class="i-hint">KHEENCHO AUR CHHODO</p>
<div class="i-burst" id="iBurst"></div>
<div class="i-wash" id="iWash"><div class="t"><p class="s">ek sapna poora hua</p><p class="big" lang="ur">مبارک ہو</p><p class="nm"></p></div></div>`;
    body.append(el);
    const q = s => el.querySelector(s);
    q('.nm').textContent = CONFIG.herName;
    const svg = q('.i-bow'), str = q('#iString'), arrow = q('#iArrow'), zone = q('#iZone'), heart = q('#iHeart'), burstBox = q('#iBurst'), wash = q('#iWash');
    let pull = 0, drag = false, y0 = 0, shot = false, idle = true;

    const draw = p => { str.setAttribute('d', `M6 78L60 ${78+p}L114 78`); arrow.setAttribute('transform', `translate(0 ${p})`); };
    (function hintLoop(t){ if(shot) return; if(!drag && idle) draw(7 + 7*Math.sin(t/480)); requestAnimationFrame(hintLoop); })(0);

    function finish(fast){
      markDone(); el.classList.add('out'); body.classList.remove('intro-on');
      setTimeout(() => el.remove(), fast ? 500 : 1000);
    }
    q('.i-skip').onclick = () => { shot = true; finish(true); };

    function springBack(){
      const from = pull, st = performance.now();
      (function s(now){ const k = Math.min(1, (now-st)/200); pull = from*(1-k); draw(pull); if(k<1) requestAnimationFrame(s); else idle = true; })(st);
    }
    zone.addEventListener('pointerdown', e => { if(shot) return; drag = true; idle = false; y0 = e.clientY; zone.setPointerCapture(e.pointerId); });
    zone.addEventListener('pointermove', e => { if(!drag) return; pull = Math.max(0, Math.min(80, e.clientY - y0)); draw(pull); });
    const release = () => { if(!drag) return; drag = false; if(pull >= 22) shoot(pull); else springBack(); };
    zone.addEventListener('pointerup', release); zone.addEventListener('pointercancel', release);
    zone.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); if(!shot){ idle = false; shoot(70); } } });

    function shoot(p){
      if(shot) return; shot = true; markDone();
      const r = svg.getBoundingClientRect(), s = r.width/120, hr = heart.getBoundingClientRect();
      const hx = hr.left + hr.width/2, hy = hr.top + hr.height/2;
      const tEnd = (hy - r.top)/s + 21;
      const power = Math.max(.35, Math.min(1, p/80)), dur = 540 - 280*power, st = performance.now();
      str.setAttribute('d', 'M6 78L114 78');
      (function fly(now){
        const k = Math.min(1, (now-st)/dur), t = p + (tEnd-p)*k*k;
        arrow.setAttribute('transform', `translate(0 ${t})`);
        if(k < 1) requestAnimationFrame(fly); else hit(hx, hy);
      })(st);
    }

    function hit(hx, hy){
      arrow.style.transition = 'opacity .25s'; arrow.style.opacity = 0;
      heart.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.35)',offset:.4},{transform:'translate(-50%,-50%) scale(0)'}], {duration:280, fill:'forwards'});
      const cols = ['#ff5c8a','#e0457b','#ffb3c8','#f0d28a','#d4a64a','#ffffff'];
      for(let i=0;i<44;i++){
        const p = document.createElement('span'); p.className = 'i-p' + (i%3===0 ? ' h' : '');
        p.style.left = hx+'px'; p.style.top = hy+'px';
        if(i%3===0){ p.textContent = '♥'; p.style.color = cols[i%4]; } else p.style.background = cols[i%cols.length];
        const a = Math.random()*6.28, d = 70 + Math.random()*160;
        p.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+60}px)) rotate(${Math.random()*540-270}deg) scale(1)`,opacity:0}], {duration:900+Math.random()*800, easing:'cubic-bezier(.15,.7,.3,1)', fill:'forwards'});
        burstBox.append(p);
      }
      const ring = document.createElement('span'); ring.className = 'i-ring'; ring.style.left = hx+'px'; ring.style.top = hy+'px';
      ring.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.8},{transform:'translate(-50%,-50%) scale(5)',opacity:0}], {duration:700, easing:'ease-out', fill:'forwards'});
      burstBox.append(ring);
      setTimeout(() => { wash.style.setProperty('--x', hx+'px'); wash.style.setProperty('--y', hy+'px'); wash.classList.add('go'); }, 380);
      setTimeout(() => wash.classList.add('show'), 1250);
      setTimeout(() => wash.classList.add('teal'), 3300);
      setTimeout(() => finish(false), 4100);
    }
  }catch(err){ console.error(err); body.classList.remove('intro-on'); const x = document.getElementById('intro'); if(x) x.remove(); }
})();

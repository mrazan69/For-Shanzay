/* Shuruat: kamaan kheencho, teer fanoos par lagta hai, fanoos sunehri chingariyon mein bikhar kar "مبارک ہو" ban jata hai */
(function(){
  if(page !== 'home') return;
  const body = document.body, KEY = 'introDone2';
  const markDone = () => { try{ sessionStorage.setItem(KEY,'1'); }catch(e){} };
  let seen = false; try{ seen = sessionStorage.getItem(KEY) === '1'; }catch(e){}
  if(seen || reduce){ body.classList.remove('intro-on'); return; }

  try{
    const el = document.createElement('div'); el.id = 'intro';
    el.innerHTML = '<canvas id="iCv"></canvas><button class="i-skip" type="button">chhodo</button><p class="i-top">tumhare liye, ek chhoti si roshni</p><p class="i-hint">KHEENCHO AUR CHHODO</p>';
    body.append(el);
    const cv = el.querySelector('#iCv'), g = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    const COLS = ['#fff4cf','#ffd978','#f0d28a','#d4a64a'];
    const CAP = new Path2D('M18 62Q30 50 42 62L45 70H15Z'), BODY = new Path2D('M15 70H45Q58 98 45 124H15Q2 98 15 70Z'), BASE = new Path2D('M15 124H45L40 134H20Z');

    let W, H, k, bx, by, pivotX, L, sc, stars = [], targets = null, ready = false;
    let state = 'aim', tState = 0, pull = 0, drag = false, y0 = 0, hinting = true;
    let fly = null, sparks = [], parts = [], buckets = [[],[],[],[]], flashA = 0, last = performance.now();

    function layout(){
      W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; cv.style.width = W+'px'; cv.style.height = H+'px'; g.setTransform(dpr,0,0,dpr,0,0);
      k = Math.max(.8, Math.min(1.3, W/360)); bx = W/2; by = H*.8; pivotX = W/2; L = H*.19; sc = 1.7*k;
      stars = Array.from({length:70}, () => ({x:Math.random()*W, y:Math.random()*H*.78, r:Math.random()*1.2+.3, p:Math.random()*6.3}));
    }
    const swing = T => .045*Math.sin(T*1.1);
    const lanternPos = T => { const a = swing(T), d = L + 48*sc; return [pivotX + d*Math.sin(a), d*Math.cos(a)]; };

    /* ---- text targets: the sparks will fly into these points ---- */
    function build(){
      const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      let ts = Math.min(W*.3, H*.2, 150); x.font = ts + 'px "Aref Ruqaa","Amiri",serif';
      const w = x.measureText('مبارک ہو').width; if(w > W*.86){ ts *= W*.86/w; x.font = ts + 'px "Aref Ruqaa","Amiri",serif'; }
      const ty = H*.42; x.fillText('مبارک ہو', W/2, ty);
      x.font = '700 ' + ts*.42 + 'px Amiri,serif'; x.fillText(CONFIG.herName, W/2, ty + ts*.78);
      const d = x.getImageData(0,0,W,H).data; let step = 3, pts;
      do{ pts = []; for(let y=0;y<H;y+=step) for(let xx=0;xx<W;xx+=step) if(d[(y*W+xx)*4+3] > 130) pts.push([xx,y]); step++; }while(pts.length > 1900 && step < 10);
      return {pts, cy: ty - ts*.25};
    }
    async function prepare(){
      ready = false;
      try{ await Promise.race([Promise.all([document.fonts.load('100px "Aref Ruqaa"','مبارک'), document.fonts.load('700 40px Amiri')]), new Promise(r => setTimeout(r, 1800))]); }catch(e){}
      targets = build(); ready = true;
    }
    layout(); prepare();
    addEventListener('resize', () => { if(state === 'aim'){ layout(); prepare(); } });

    /* ---- drawing helpers ---- */
    function drawLantern(lit, T){
      g.save(); g.translate(pivotX, 0); g.rotate(swing(T));
      g.strokeStyle = 'rgba(212,166,74,.7)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0,0); g.lineTo(0,L); g.stroke();
      if(lit){ g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(0,L+48*sc,0,0,L+48*sc,150*k); gr.addColorStop(0,'rgba(255,217,120,.75)'); gr.addColorStop(1,'rgba(255,217,120,0)'); g.fillStyle = gr; g.fillRect(-170*k,L-120*k,340*k,360*k); g.globalCompositeOperation = 'source-over'; }
      g.translate(0,L); g.scale(sc,sc); g.translate(-30,-50);
      g.fillStyle = lit ? '#d4a64a' : '#5d4a20'; g.fill(CAP); g.fill(BASE);
      g.fillStyle = lit ? '#e0a53a' : '#0f2b2d'; g.fill(BODY); g.lineWidth = 2.5; g.strokeStyle = lit ? '#ffe08a' : '#8a6d2c'; g.stroke(BODY);
      g.strokeStyle = lit ? '#d4a64a' : '#6b5524'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(30,134); g.lineTo(30,146); g.moveTo(26,134); g.lineTo(24,144); g.moveTo(34,134); g.lineTo(36,144); g.stroke();
      g.beginPath(); g.ellipse(30,98,6,11,0,0,6.3); g.fillStyle = lit ? '#fff4cf' : `rgba(255,170,60,${.2 + .1*Math.sin(T*3)})`; g.fill();
      g.restore();
    }
    function drawArrow(tx, ty, dx, dy){
      const len = 100*k, ax = tx - dx*len, ay = ty - dy*len, px = -dy, py = dx;
      g.save(); g.lineCap = 'round'; g.strokeStyle = '#e8c566'; g.lineWidth = 3*k; g.shadowColor = '#ffd978'; g.shadowBlur = 10;
      g.beginPath(); g.moveTo(ax,ay); g.lineTo(tx,ty); g.stroke();
      g.fillStyle = '#fff4cf'; g.beginPath(); g.moveTo(tx + dx*10*k, ty + dy*10*k); g.lineTo(tx - dx*6*k + px*6*k, ty - dy*6*k + py*6*k); g.lineTo(tx - dx*6*k - px*6*k, ty - dy*6*k - py*6*k); g.closePath(); g.fill();
      g.shadowBlur = 0; g.strokeStyle = '#7fd1c4'; g.lineWidth = 2*k;
      for(const o of [0, 8*k]){ for(const s of [-1,1]){ g.beginPath(); g.moveTo(ax + dx*o, ay + dy*o); g.lineTo(ax + dx*(o-9*k) + px*s*7*k, ay + dy*(o-9*k) + py*s*7*k); g.stroke(); } }
      g.restore();
    }
    function drawBow(p, alpha, withArrow){
      g.save(); g.globalAlpha = alpha; g.lineCap = 'round'; g.lineJoin = 'round';
      g.shadowColor = 'rgba(255,217,120,.7)'; g.shadowBlur = 12; g.strokeStyle = '#d4a64a'; g.lineWidth = 4.5*k;
      g.beginPath(); g.moveTo(bx-54*k, by); g.quadraticCurveTo(bx, by-84*k, bx+54*k, by); g.stroke();
      g.shadowBlur = 0; g.strokeStyle = '#f0e2b6'; g.lineWidth = 1.6*k;
      g.beginPath(); g.moveTo(bx-54*k, by); g.lineTo(bx, by+p); g.lineTo(bx+54*k, by); g.stroke();
      if(withArrow) drawArrow(bx, by+p-100*k, 0, -1);
      g.restore();
    }

    /* ---- actions ---- */
    function finish(fast){
      markDone(); el.classList.add('out'); body.classList.remove('intro-on');
      setTimeout(() => el.remove(), fast ? 500 : 1100);
    }
    el.querySelector('.i-skip').onclick = () => { state = 'gone'; finish(true); };

    function shoot(p){
      if(state !== 'aim') return; markDone(); el.classList.add('shot');
      const now = performance.now(), power = Math.max(.35, Math.min(1, p/90)), dur = .62 - .3*power;
      const sx = bx, sy = by + p - 100*k, [tx, ty] = lanternPos(now/1000 + dur);
      fly = {t0:now, dur, sx, sy, tx, ty}; state = 'fly'; tState = now; pull = 0;
    }
    function spawnParts(cx, cy){
      const pts = targets.pts.slice(); for(let i=pts.length-1;i>0;i--){ const j = Math.random()*(i+1)|0; [pts[i],pts[j]] = [pts[j],pts[i]]; }
      parts = []; buckets = [[],[],[],[]];
      pts.forEach(([tx,ty]) => {
        const a = Math.random()*6.283, sp = 90 + Math.random()*360, ci = Math.random()*4|0;
        const q = {x:cx + (Math.random()-.5)*40*k, y:cy + (Math.random()-.5)*50*k, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp - 90, tx, ty, d:Math.random()*.7, ph:Math.random()*6.3, s:1.6 + Math.random()*1.4, ci};
        parts.push(q); buckets[ci].push(q);
      });
    }

    /* ---- input ---- */
    cv.addEventListener('pointerdown', e => { if(state !== 'aim') return; drag = true; hinting = false; y0 = e.clientY; cv.setPointerCapture(e.pointerId); el.classList.add('touched'); });
    cv.addEventListener('pointermove', e => { if(drag) pull = Math.max(0, Math.min(90, e.clientY - y0)); });
    const release = () => { if(!drag) return; drag = false; if(pull >= 24) shoot(pull); else { pull = 0; hinting = true; } };
    cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
    addEventListener('keydown', e => { if(!el.isConnected) return; if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); shoot(70); } });

    /* ---- main loop ---- */
    function frame(now){
      if(!el.isConnected || state === 'gone') return;
      const dt = Math.min(.033, (now-last)/1000); last = now; const T = now/1000;
      g.setTransform(dpr,0,0,dpr,0,0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0,0,W,H);
      for(const s of stars){ g.globalAlpha = .25 + .3*Math.sin(T*1.4 + s.p); g.fillStyle = '#fff4cf'; g.beginPath(); g.arc(s.x,s.y,s.r,0,6.3); g.fill(); }
      g.globalAlpha = 1;

      if(state === 'aim'){
        const p = (drag || !hinting) ? pull : 8 + 8*Math.sin(T*4.2);
        drawLantern(false, T); drawBow(p, 1, true);
        requestAnimationFrame(frame); return;
      }
      if(state === 'fly'){
        const kk = Math.min(1, (now - fly.t0)/1000/fly.dur), e = kk*kk;
        const x = fly.sx + (fly.tx - fly.sx)*e, y = fly.sy + (fly.ty - fly.sy)*e;
        const dx0 = fly.tx - fly.sx, dy0 = fly.ty - fly.sy, dl = Math.hypot(dx0,dy0), dx = dx0/dl, dy = dy0/dl;
        for(let i=0;i<3;i++) sparks.push({x:x - dx*(100*k - i*6) + (Math.random()-.5)*5, y:y - dy*(100*k - i*6) + (Math.random()-.5)*5, vx:(Math.random()-.5)*40, vy:(Math.random()-.5)*40, life:.45, ci:Math.random()*4|0});
        drawLantern(false, T); drawBow(0, 1, false); drawArrow(x, y, dx, dy);
        if(kk >= 1){ state = 'flash'; tState = now; flashA = .55; }
      } else if(state === 'flash'){
        drawLantern(true, T); drawBow(0, 1, false);
        if(now - tState > 170){
          if(!ready){ targets = build(); ready = true; }
          const [cx, cy] = lanternPos(T); spawnParts(cx, cy); state = 'swarm'; tState = now;
        }
      }
      /* trail sparks */
      g.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(s => (s.life -= dt) > 0);
      for(const s of sparks){ s.x += s.vx*dt; s.y += s.vy*dt; g.globalAlpha = s.life/.45; g.fillStyle = COLS[s.ci]; g.fillRect(s.x, s.y, 2.4, 2.4); }
      g.globalAlpha = 1;

      if(flashA > 0){ g.globalCompositeOperation = 'lighter'; const fg = g.createRadialGradient(W/2,H*.3,0,W/2,H*.3,Math.max(W,H)*.7); fg.addColorStop(0,`rgba(255,226,150,${flashA})`); fg.addColorStop(1,'rgba(255,226,150,0)'); g.fillStyle = fg; g.fillRect(0,0,W,H); flashA = Math.max(0, flashA - dt*2.4); }

      if(state === 'swarm'){
        const t = (now - tState)/1000, tB = .65, outT = 4.0, op = Math.max(0, Math.min(1, (t - outT)/1.1));
        if(t > outT && !el.classList.contains('out')) finish(false);
        /* bow + rope fade away */
        const fade = Math.max(0, 1 - t/.8); if(fade > 0){ g.globalCompositeOperation = 'source-over'; drawBow(0, fade, false); }
        /* soft glow behind the text once it has formed */
        const gl = Math.max(0, Math.min(1, (t - 1.5)/1.2))*(1 - op);
        if(gl > 0){ g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(W/2,targets.cy,0,W/2,targets.cy,W*.7); gr.addColorStop(0,`rgba(255,200,90,${.2*gl})`); gr.addColorStop(1,'rgba(255,200,90,0)'); g.fillStyle = gr; g.fillRect(0,0,W,H); }
        for(const p of parts){
          if(op > 0){ p.vy -= 260*dt; p.vx *= Math.pow(.98, dt*60); p.x += p.vx*dt; p.y += p.vy*dt; }
          else if(t < tB + p.d){ const dr = Math.pow(.96, dt*60); p.vx *= dr; p.vy *= dr; p.x += p.vx*dt + Math.sin(T*5 + p.ph)*.4; p.y += p.vy*dt; }
          else if(t < tB + p.d + 1.3){ p.vx += (p.tx - p.x)*16*dt; p.vy += (p.ty - p.y)*16*dt; const dr = Math.pow(.87, dt*60); p.vx *= dr; p.vy *= dr; p.x += p.vx*dt; p.y += p.vy*dt; }
          else { p.x = p.tx + Math.sin(T*2.3 + p.ph)*.7; p.y = p.ty + Math.cos(T*1.9 + p.ph)*.7; }
        }
        g.globalCompositeOperation = 'lighter';
        for(let b=0;b<4;b++){ g.fillStyle = COLS[b]; g.globalAlpha = (.65 + .35*Math.sin(T*3 + b*1.7))*(1 - op); for(const p of buckets[b]) g.fillRect(p.x, p.y, p.s, p.s); }
        g.globalAlpha = 1;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }catch(err){ console.error(err); body.classList.remove('intro-on'); const x = document.getElementById('intro'); if(x) x.remove(); }
})();

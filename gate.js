/* ====== Yahan badlein ====== */
const GATE = {
  password: 'Crimepartner',            // chote ya bare harf chalein, spelling sahi honi chahiye
  hint: 'Full form of CP?',
  opensAt: '2026-12-27T00:00:00',      // phone ke apne waqt ke hisab se
};
/* =========================== */
(function(){
  const q = location.search, T = new Date(GATE.opensAt).getTime();
  let done = false; try { done = localStorage.getItem('gate-open') === '1'; } catch(e){}
  if (done || q.includes('nogate')) return;

  const css = document.createElement('style');
  css.textContent = `.gate{position:fixed;inset:0;z-index:300;background:radial-gradient(#0f3335,#041213);color:#f0d28a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1rem;text-align:center;perspective:900px;padding:1rem;transition:opacity 1s,transform 1s}
.gate.out{opacity:0;transform:scale(1.4);pointer-events:none}
.lock{position:relative;width:110px;height:150px;transform-style:preserve-3d;animation:lk 7s ease-in-out infinite}
.lock .sh{position:absolute;left:25px;top:0;width:60px;height:70px;border:12px solid #d4a64a;border-bottom:0;border-radius:40px 40px 0 0;transition:transform .8s}
.lock .bd{position:absolute;left:0;bottom:0;width:110px;height:90px;border-radius:14px;background:linear-gradient(135deg,#f0d28a,#b8892f);box-shadow:6px 8px 0 #7d5c1e,0 0 40px #d4a64a66}
.lock .bd:after{content:'';position:absolute;left:47px;top:26px;width:16px;height:30px;border-radius:8px;background:#5a3f12}
.lock.shake{animation:sk .5s}.lock.free .sh{transform:translateY(-22px) rotateY(180deg)}
@keyframes lk{50%{transform:rotateY(35deg) rotateX(8deg)}0%,100%{transform:rotateY(-35deg) rotateX(8deg)}}
@keyframes sk{25%{transform:rotateZ(-12deg)}75%{transform:rotateZ(12deg)}}
.gate h1{font:2rem 'Aref Ruqaa',serif;margin:0}.gate p{margin:0;opacity:.85}
.cd{display:flex;gap:.6rem}.cd div{min-width:62px;padding:.5rem .2rem;background:#0b2224;border:1px solid #d4a64a;border-radius:10px;box-shadow:0 5px 0 #7d5c1e}
.cd b{display:block;font-size:1.7rem}.cd small{font-size:.7rem;opacity:.8}
.sabr{display:none;font:1.8rem 'Aref Ruqaa',serif;padding:1rem;animation:pop .8s}@keyframes pop{from{transform:scale(.2) rotateX(90deg);opacity:0}}
.gate.rev .sabr{display:block}.gate.rev.ask .sabr{display:none}.gate.rev .lock{display:block}.gate.rev h1{display:none}
.pw{display:none;flex-direction:column;align-items:center;gap:.8rem}.gate.ask .pw{display:flex}.gate.rev .cd,.gate.rev .wait{display:none}.gate.ask h1{display:block}
.pw .code{font:700 1.6rem 'Amiri',serif;padding:.4rem 1rem;border:2px dashed #d4a64a;border-radius:10px;text-shadow:0 0 14px #ffd978}
.pw input{font:inherit;font-size:1.2rem;text-align:center;padding:.5rem;border-radius:10px;border:2px solid #d4a64a;background:#0b2224;color:#f0d28a;width:220px}
.pw .btn{margin:0}`;
  css.textContent += `.lock.break .sh{animation:shup 1s forwards}.lock.break .bd{animation:bdfall 1s .1s forwards}
@keyframes shup{to{transform:translateY(-70vh) rotate(260deg);opacity:0}}@keyframes bdfall{to{transform:translateY(90vh) rotateZ(40deg) rotateX(120deg);opacity:0}}
.fin{position:fixed;inset:0;z-index:310;background:#041213;display:flex;align-items:center;justify-content:center;perspective:1100px;overflow:hidden;transition:opacity 1.3s}
.fin.end{opacity:0;pointer-events:none}
.fin .glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#ffd97866,transparent 55%);opacity:0;transition:opacity 1.5s}.fin.open .glow{opacity:1}
.fin .nm{position:relative;font:700 clamp(2.4rem,11vw,5rem)/1.2 'Aref Ruqaa',serif;color:#f0d28a;text-align:center;text-shadow:0 2px 0 #a57c2c,0 5px 0 #6d4f1a,0 12px 24px #000,0 0 40px #ffd978;transform:scale(.3);opacity:0;transition:transform 2s .5s,opacity 1.5s .5s}
.fin.open .nm{transform:scale(1);opacity:1}.fin .nm small{display:block;font-size:.35em;color:#fff4cf}
.fin .dl,.fin .dr{position:absolute;top:0;width:50%;height:100%;background:linear-gradient(#14484a,#0b2224);border:4px solid #d4a64a;transition:transform 1.8s cubic-bezier(.6,0,.2,1)}
.fin .dl{left:0;transform-origin:left;border-right-width:2px}.fin .dr{right:0;transform-origin:right;border-left-width:2px}
.fin.open .dl{transform:rotateY(-105deg)}.fin.open .dr{transform:rotateY(105deg)}
.rain{position:fixed;top:-60px;z-index:320;width:22px;height:30px;border-radius:40% 40% 30% 30%;background:radial-gradient(#fff4cf,#ffb84a 60%,#a85a18);box-shadow:0 0 18px 6px #ffd97888;pointer-events:none;animation:rn linear forwards}
@keyframes rn{to{transform:translate(30px,115vh) rotate(25deg)}}
`;
  css.textContent += `.gate{overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#17575a 0%,#0a2a2d 45%,#030d0e 100%)}
.gate>*:not(canvas){position:relative;z-index:2}
.gate canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1}
.halo{position:absolute!important;z-index:1!important;left:50%;top:38%;width:min(120vw,520px);aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:1px solid #d4a64a55;box-shadow:0 0 60px #d4a64a22 inset,0 0 80px #d4a64a1a;animation:hl 18s linear infinite;pointer-events:none}
.halo:before,.halo:after{content:'';position:absolute;inset:11%;border-radius:50%;border:1px dashed #d4a64a66}.halo:after{inset:24%;border-style:solid;border-color:#d4a64a33}
@keyframes hl{to{rotate:360deg}}
.gate h1{background:linear-gradient(90deg,#b8892f,#fff1c4,#b8892f);background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:sh 4s linear infinite;text-shadow:none;font-size:1.9rem;line-height:1.35}
@keyframes sh{to{background-position:-200% 0}}
.cd div{background:linear-gradient(#123c3f,#082123);border-color:#d4a64acc;box-shadow:0 6px 0 #7d5c1e,0 14px 24px #0009,0 0 22px #d4a64a33;position:relative}
.cd div:after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#d4a64a44}
.cd b{font:700 1.9rem 'Amiri',Georgia,serif;color:#fff1c4;text-shadow:0 0 12px #ffd97899}
.lock{margin-bottom:.6rem}`;
  document.head.append(css);

  const g = document.createElement('div'); g.className = 'gate';
  g.innerHTML = `<div class="lock"><div class="sh"></div><div class="bd"></div></div>
<h1>Kuch khaas aap ka intezar kar raha hai</h1>
<p class="wait">Jab ginti khatam hogi, tab raaz khulega</p>
<div class="cd"><div><b id="gd">0</b><small>din</small></div><div><b id="gh">0</b><small>ghante</small></div><div><b id="gm">0</b><small>minute</small></div><div><b id="gs">0</b><small>second</small></div></div>
<div class="sabr" id="gz">Abhi sabr kro jaldi kis baat ki ha 🙈</div>
<div class="pw"><p>Hint:</p><div class="code" id="gc"></div><input id="gi" placeholder="Password yahan likhein" autocomplete="off"><button type="button" class="btn gold" id="gb">Taala kholo</button></div>`;
  document.body.append(g); document.body.style.overflow = 'hidden';

  // gehra aasman: tairte sunehre zarray
  const halo = document.createElement('div'); halo.className = 'halo'; g.prepend(halo);
  const cv = document.createElement('canvas'); g.prepend(cv); const x = cv.getContext('2d');
  let w, h; const fit = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const P = Array.from({length:90}, () => ({x:Math.random(), y:Math.random(), z:Math.random()*.9+.1, p:Math.random()*6}));
  (function sky(t){
    if (!g.isConnected) return; x.clearRect(0,0,w,h);
    for (const p of P) { p.y -= .0004*p.z; if (p.y < 0) p.y = 1;
      const a = .35 + .65*Math.abs(Math.sin(t/900 + p.p)); x.globalAlpha = a*p.z; x.fillStyle = p.z > .7 ? '#fff4cf' : '#e0b85a';
      x.shadowColor = '#ffd978'; x.shadowBlur = 8*p.z; x.beginPath(); x.arc(p.x*w, p.y*h, 1+2.2*p.z, 0, 7); x.fill(); }
    requestAnimationFrame(sky);
  })(0);
  const $ = id => g.querySelector('#' + id), lock = g.querySelector('.lock');
  g.querySelector('.lock').onclick = () => { if (!g.classList.contains('rev')) { lock.classList.remove('shake'); void lock.offsetWidth; lock.classList.add('shake'); } };

  let shown = false;
  function tick(){
    let ms = T - Date.now(); if (q.includes('gatetest')) ms = 0;
    if (ms <= 0) { reveal(); return; }
    const s = Math.floor(ms/1000);
    $('gd').textContent = Math.floor(s/86400); $('gh').textContent = Math.floor(s%86400/3600);
    $('gm').textContent = Math.floor(s%3600/60); $('gs').textContent = s%60;
    setTimeout(tick, 250);
  }
  function reveal(){
    if (shown) return; shown = true; g.classList.add('rev');
    $('gc').textContent = GATE.hint;
    setTimeout(() => g.classList.add('ask'), 3200);
    if (window.burst) burst(innerWidth/2, innerHeight/2, 150);
  }
  function open(){
    if ($('gi').value.trim().toLowerCase() !== GATE.password.toLowerCase()) { lock.classList.remove('shake'); void lock.offsetWidth; lock.classList.add('shake'); $('gi').value = ''; $('gi').placeholder = 'Dobara koshish karein'; return; }
    try { localStorage.setItem('gate-open', '1'); } catch(e){}
    if (window.track) track('Taala khul gaya (sahi password)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, B = (n = 120) => window.burst && burst(innerWidth/2, innerHeight/2, n);
    if (calm) { g.remove(); document.body.style.overflow = ''; return; }
    const T = (fn, ms) => setTimeout(fn, ms);
    // 1. taala toot'ta hai
    lock.classList.add('break'); g.querySelectorAll('.pw,h1').forEach(e => e.style.opacity = 0); B(160);
    // 2. darwaze, 4. naam
    const nm = 'Alima ' + (typeof CONFIG !== 'undefined' ? CONFIG.herName : 'Shanzay');
    const f = document.createElement('div'); f.className = 'fin';
    f.innerHTML = `<div class="glow"></div><div class="nm"><small>Mubarak ho</small>${nm}</div><div class="dl"></div><div class="dr"></div>`;
    T(() => { document.body.append(f); }, 900);
    T(() => g.remove(), 1400);
    T(() => { f.classList.add('open'); B(200); }, 1600);
    // 5. fanoos ki baarish (thori si)
    T(() => { for (let i = 0; i < 14; i++) { const l = document.createElement('i'); l.className = 'rain'; l.style.cssText = `left:${Math.random()*94}vw;animation-duration:${4+Math.random()*3}s;animation-delay:${Math.random()*1.5}s;scale:${.6+Math.random()*.7}`; document.body.append(l); T(() => l.remove(), 9000); } }, 1800);
    T(() => { f.classList.add('end'); document.body.style.overflow = ''; }, 4600);
    T(() => f.remove(), 6000);
  }
  $('gb').onclick = open; $('gi').onkeydown = e => { if (e.key === 'Enter') open(); };
  tick();
})();

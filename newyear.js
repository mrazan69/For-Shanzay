(function(){
  const css = document.createElement('style');
  css.textContent = `.ny{position:fixed;inset:0;z-index:96;overflow-y:auto;overflow-x:hidden;background:radial-gradient(ellipse at 50% 0%,#2a1a55,#0d1f3a 45%,#040b14);color:#fff;perspective:1000px;text-align:center;padding:4.5rem 1rem 6rem;animation:nyin .8s ease-out}
body.ny-open #sky{z-index:97!important}
@keyframes nyin{from{opacity:0;transform:scale(1.2)}}
.ny .x{position:fixed;right:.7rem;top:calc(.6rem + env(safe-area-inset-top));z-index:3;font:inherit;color:#ffe9a8;background:#0b1630cc;border:1px solid #ffd978;border-radius:99px;padding:.2rem .9rem}
.ny .fl{position:fixed;z-index:1;bottom:-3rem;pointer-events:none;animation:nyup linear infinite}
@keyframes nyup{to{transform:translateY(-115vh) rotate(40deg)}}
.ny .blk{position:relative;z-index:2;max-width:430px;margin:0 auto 1.6rem;padding:1.2rem 1rem;border:1px solid rgba(255,217,120,.55);border-radius:20px;background:rgba(14,22,52,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 8px 0 rgba(125,92,30,.55),0 0 36px rgba(255,200,100,.18);opacity:0;transform:rotateX(70deg) translateY(40px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.ny .blk.on{opacity:1;transform:none}
.ny h1{font:700 2.3rem/1.15 'Amiri',Georgia,serif;margin:.2rem 0;letter-spacing:.06em;background:linear-gradient(90deg,#ffb84a,#fff4cf,#ff9ecf,#fff4cf,#ffb84a);background-size:250%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nysh 5s linear infinite}
@keyframes nysh{to{background-position:-250% 0}}
.ny .yr{font:700 4.2rem/1 'Amiri',Georgia,serif;color:#ffd978;text-shadow:0 3px 0 #a57c2c,0 6px 0 #6d4f1a,0 0 40px #ffb84a}
.ny .pyari{font:2rem/1.5 'Aref Ruqaa','Amiri',serif;font-style:italic;color:#ffc2e0;text-shadow:0 0 18px #ff7ab8}
.ny .ur{font:1.45rem/2.1 'Amiri','Aref Ruqaa',serif;direction:rtl;margin:0}
.ny .thx{font:700 1.25rem/1.5 'Amiri',Georgia,serif;letter-spacing:.04em;color:#bff3ff;text-shadow:0 0 16px #38d4ff}
.ny ul{list-style:none;margin:0;padding:0;text-align:left}.ny li{padding:.45rem .2rem;font-size:1.08rem;line-height:1.5;border-bottom:1px dashed rgba(255,217,120,.25)}.ny li:last-child{border:0}
.ny h2{font:700 1.35rem 'Amiri',Georgia,serif;color:#ffd978;margin:.1rem 0 .5rem;letter-spacing:.05em}
.ny .joke{font-size:1.1rem;line-height:1.6;color:#ffe3a8}
.ny .ff{font:700 1.8rem 'Aref Ruqaa','Amiri',serif;color:#ffd978;text-shadow:0 0 22px #ffb84a}
.ny .em{font-size:1.7rem;letter-spacing:.1em;line-height:1.8;margin-top:.4rem}`;
  document.head.append(css);

  const html = `
<div class="blk"><div class="em">🎊🥳✨</div><h1>HAPPY NEW YEAR</h1><div class="yr">2027</div><div class="em">✨🥳🎊</div><div class="pyari">🌸🦋 Meri Pyari Dost 🦋🌸</div><div class="em">🎆🎇🪄🎉🎀💐🎈🕊️</div></div>
<div class="blk"><p class="ur">نیا سال آ رہا ہے 🥹✨ لوگ نئے سال میں بہت کچھ نیا مانگیں گے 🤌🏻👀 لیکن مجھے تو تمہاری وہی پرانی والی دوستی چاہیے 🤝🌍🫶🏻</p></div>
<div class="blk"><div class="thx">💫🤍 "Thank you for being such a good friend" 🤍💫</div></div>
<div class="blk"><h2>🤲🏻 Allah kare is naye saal mein 🤲🏻</h2><ul>
<li>🌈 Tumhara har khwab poora ho ✨</li><li>💐 Har dua qubool ho 🕊️</li><li>😊 Chehre se smile kabhi na jaye 🌸</li><li>🏆 Har kaam mein kamyabi mile 🚀</li><li>💪🏻 Sehat aur khushiyan saath rahein 🍀</li></ul></div>
<div class="blk"><h2>🫱🏻‍🫲🏻 Wada Karo 👀</h2><ul>
<li>🍕 Treat dena band nahi karogi 😋🍟</li><li>😂 Hamari bakwas kabhi khatam nahi hogi 🤪</li><li>🥊 Laraiyan bhi chalti rahengi 😤🔥</li><li>🙈 Tum 1000 baar naraz, main 1000 baar manaunga 🍫🍦</li></ul></div>
<div class="blk"><div class="joke">📢😜 Aur haan! Purane saal ka udhaar naye saal mein maaf nahi hoga 💸🤣</div></div>
<div class="blk"><h2>🎉🎊 نیا سال مبارک ہو 🎊🎉</h2><p class="ur">🤲🏻 اللہ ہماری دوستی ہمیشہ سلامت رکھے، آمین ثم آمین 🌙⭐✨</p></div>
<div class="blk"><div class="em">🤝🎀🧸</div><div class="ff">Friends Forever</div><div class="em">🧸🎀🤝</div><div class="em">🎆✨🥳💐🦋🌸🕊️💫🎈🎊</div></div>`;

  function open(){
    const o = document.createElement('div'); o.className = 'ny';
    o.innerHTML = '<button class="x" type="button">Band karo</button>' + html;
    const fl = ['🦋','🌸','🎈','✨','🕊️','💫','🎊','💐'];
    for (let i = 0; i < 14; i++) { const f = document.createElement('span'); f.className = 'fl'; f.textContent = fl[i % fl.length];
      f.style.cssText = `left:${Math.random()*92}vw;font-size:${1.2+Math.random()*1.4}rem;animation-duration:${9+Math.random()*9}s;animation-delay:${-Math.random()*12}s`; o.append(f); }
    document.body.append(o); document.body.classList.add('ny-open');
    o.querySelector('.x').onclick = () => { clearInterval(t); o.remove(); document.body.classList.remove('ny-open'); };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); if (window.burst) { const r = e.target.getBoundingClientRect(); burst(r.left + r.width/2, r.top + 30, 40); } io.unobserve(e.target); } }), {root:o, threshold:.3});
    o.querySelectorAll('.blk').forEach(b => io.observe(b));
    const t = setInterval(() => window.burst && burst(innerWidth*(.15+Math.random()*.7), innerHeight*(.1+Math.random()*.3), 90), 1400);
    if (window.burst) [0,400,900].forEach(d => setTimeout(() => burst(innerWidth*(.2+Math.random()*.6), innerHeight*.3, 140), d));
  }
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn gold'; b.textContent = 'Naye saal ka paigham 🎊'; b.onclick = open;
  const prev = document.querySelector('#closing ~ .btn') || document.getElementById('closing');
  prev.after(b);
})();

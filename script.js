/* ====== Yahan apni marzi se badlein ====== */
const CONFIG = {
  herName: "Alima Baji",
  fromName: "Aapka cousin",
  letter: [
    "Assalamu alaikum Alima Baji,",
    "Aaj ka din sirf aapka nahi, poore khandan ka hai. Alima ban'na raaton ki neend, dino ki mehnat aur sabr ka naam hai, aur aapne ye sab kar dikhaya.",
    "Hum sab ko aap par fakhar hai. Allah aapke ilm ko aapke liye, hamare liye aur poori ummat ke liye nafa'bakhsh banaye.",
    "Humesha hamari rahnuma bani rahein."
  ],
  wishes: [
    ["Ilm mein barkat", "Jo seekha hai wo dil mein utre aur amal mein nazar aaye."],
    ["Sehat aur sukoon", "Aapka har din aasaan aur har raat sukoon bhari ho."],
    ["Izzat aur khushiyan", "Dunya aur aakhirat dono mein aapko bulandi mile."]
  ],
  surprise: "Aap sirf hamari Alima baji nahi, hamari dua'on ki wajah hain. Dher saara pyaar aur mubarak baad!",
  duas: [
    ["رَبِّ زِدْنِي عِلْمًا", "Aye mere Rabb, mere ilm mein izafa farma."],
    ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا", "Aye Allah, main tujh se faida mand ilm maangti hu."],
    ["بَارَكَ اللَّهُ لَكِ", "Allah aapko barkat de."],
    ["مَاشَاءَ اللَّهُ", "Jo Allah chahe, bahut khoob."]
  ]
};
/* ========================================= */

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Star sky + confetti share one canvas */
const cv = $('sky'), cx = cv.getContext('2d');
let W, H, stars = [], bits = [];
function resize(){
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  stars = Array.from({length: Math.floor(W*H/9000)}, () => ({
    x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.4+.3, p: Math.random()*6.28
  }));
}
addEventListener('resize', resize); resize();

function burst(x, y, n = 90){
  const cols = ['#d4a64a','#f0d28a','#c9808a','#f7efdb'];
  for(let i=0;i<n;i++){
    const a = Math.random()*6.28, s = Math.random()*6+2;
    bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3,g:.12,life:110+Math.random()*50,
      c:cols[i%cols.length],w:Math.random()*6+3,rot:Math.random()*6});
  }
}
function frame(t){
  cx.clearRect(0,0,W,H);
  for(const s of stars){
    cx.globalAlpha = .35 + .35*Math.sin(t/900 + s.p);
    cx.fillStyle = '#fff4cf';
    cx.beginPath(); cx.arc(s.x,s.y,s.r,0,6.28); cx.fill();
  }
  cx.globalAlpha = 1;
  bits = bits.filter(b => b.life-- > 0);
  for(const b of bits){
    b.vy += b.g; b.x += b.vx; b.y += b.vy; b.rot += .15;
    cx.save(); cx.translate(b.x,b.y); cx.rotate(b.rot);
    cx.globalAlpha = Math.min(1, b.life/40);
    cx.fillStyle = b.c; cx.fillRect(-b.w/2,-b.w/4,b.w,b.w/2); cx.restore();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* Fill content */
document.title = `${CONFIG.herName}, Mubarak Ho`;
$('letter').innerHTML = CONFIG.letter.map(l => `<p>${l}</p>`).join('') +
  `<p class="sign">${CONFIG.fromName}</p>`;
$('wishList').innerHTML = CONFIG.wishes.map(([t,d]) => `<li><b>${t}</b>${d}</li>`).join('');
$('surpriseText').textContent = CONFIG.surprise;
$('from').textContent = `${CONFIG.fromName} ki taraf se, pyaar ke saath`;

let di = 0;
function showDua(){
  const [ar, ur] = CONFIG.duas[di % CONFIG.duas.length];
  $('duaArabic').textContent = ar; $('duaMeaning').textContent = ur; di++;
}
showDua();
$('moreDua').onclick = showDua;

/* Lantern gate */
$('lantern').onclick = () => {
  const gate = $('gate');
  if(gate.classList.contains('lit')) return;
  gate.classList.add('lit');
  burst(innerWidth/2, innerHeight/2.4, 70);
  setTimeout(() => {
    gate.classList.add('out');
    setTimeout(() => {
      gate.remove(); $('site').hidden = false;
      document.body.classList.remove('locked'); scrollTo(0,0);
    }, reduce ? 0 : 900);
  }, reduce ? 0 : 1300);
};

$('surprise').onclick = e => {
  const r = e.target.getBoundingClientRect();
  burst(r.left + r.width/2, r.top + r.height/2, 140);
  $('surpriseText').hidden = false;
  $('surpriseText').scrollIntoView({behavior:'smooth', block:'center'});
};

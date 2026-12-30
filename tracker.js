/* ====== Yahan badlein ====== */
const TRACK = {
  topic: 'alima-sz-m4q8x2vk',   // ntfy app mein yehi naam subscribe karein
  goatcounter: '',               // goatcounter.com par free site banayein, uska code yahan likhein (misal: 'alimasite')
};
/* =========================== */
(function(){
  const q = location.search;
  const dbg = /[?&]trackdebug/.test(q);
  try { if (/[?&]me(=|&|$)/.test(q)) localStorage.setItem('me', '1'); } catch(e){}
  let mine = false; try { mine = localStorage.getItem('me') === '1'; } catch(e){}
  const quiet = !dbg && (mine || location.protocol === 'file:' || /nogate|gatetest/.test(q));
  window.track = () => {};
  if (quiet) return;

  const ua = navigator.userAgent;
  let phone = '';
  const ready = (async () => {
    try {
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        const h = await navigator.userAgentData.getHighEntropyValues(['model','platform','platformVersion']);
        phone = [h.model, h.platform && (h.platform + ' ' + (h.platformVersion || ''))].filter(Boolean).join(' | ');
      }
    } catch(e){}
    if (!phone) {
      const a = ua.match(/Android[^;]*;\s*([^)]+)\)/); const i = ua.match(/iPhone|iPad/); const os = ua.match(/OS (\d+[_\d]*)/);
      phone = a ? (a[1].replace(/ Build.*/, '').trim() === 'K' ? 'Android (model browser ne chhupa diya)' : a[1].replace(/ Build.*/, '')) : i ? i[0] + (os ? ' (iOS ' + os[1].replace(/_/g, '.') + ')' : '') : 'pata nahi';
    }
  })();
  const br = /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV/.test(ua) ? 'Facebook' : /WhatsApp/.test(ua) ? 'WhatsApp' : /SamsungBrowser/.test(ua) ? 'Samsung Browser' : /Firefox/.test(ua) ? 'Firefox' : /Edg/.test(ua) ? 'Edge' : /Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Browser';
  const page = (document.body.dataset.page || 'home');

  if (TRACK.goatcounter) { const s = document.createElement('script'); s.async = true;
    s.dataset.goatcounter = 'https://' + TRACK.goatcounter + '.goatcounter.com/count'; s.src = '//gc.zgo.at/count.js'; document.head.append(s); }

  const lastAt = {};
  window.track = async function(what){
    const n = Date.now(); if (lastAt[what] && n - lastAt[what] < 2500) return; lastAt[what] = n;
    await Promise.race([ready, new Promise(r => setTimeout(r, 1500))]);
    if (!phone) phone = (ua.match(/Android [\d.]+/) || ua.match(/iPhone|iPad/) || ['pata nahi'])[0] + ' (model nahi mila)';
    const when = new Date().toLocaleString('en-GB', {hour12:true});
    const msg = what + '\nPage: ' + page + '\nPhone: ' + phone + '\nBrowser: ' + br + '\nScreen: ' + screen.width + 'x' + screen.height + '\nWaqt: ' + when + '\nTimezone: ' + Intl.DateTimeFormat().resolvedOptions().timeZone;
    const note = t => { if (!dbg) return; const d = document.createElement('div'); d.textContent = t;
      d.style.cssText = 'position:fixed;left:8px;right:8px;bottom:70px;z-index:9999;background:#000d;color:#9f9;padding:8px;border-radius:8px;font:12px monospace;white-space:pre-wrap'; document.body.append(d); setTimeout(() => d.remove(), 6000); };
    // seedha GET link (jaise browser mein kholna), is mein browser ki "ijazat" wali rukawat nahi aati
    const url = 'https://ntfy.sh/' + TRACK.topic + '/publish?title=' + encodeURIComponent('Alima site') + '&tags=bell&message=' + encodeURIComponent(msg);
    try { fetch(url, {mode:'no-cors', keepalive:true}).then(() => note('ntfy ko bhej diya (jawab nahi dekh sakte)'), err => {
        note('fetch nahi chala, doosra tareeqa: ' + err); new Image().src = url; }); }
    catch(e){ note('code error: ' + e); new Image().src = url; }
  };

  track('Site khuli');
  document.addEventListener('click', e => {
    if (e.target.closest('.seal')) return track('Khat ka lifafa khola');
    if (e.target.closest('.moon')) return track('Chaand par tap kiya');
    const b = e.target.closest('button'); if (!b) return;
    const t = b.textContent;
    if (t.includes('Ameen, diya')) track('Diya jalaya');
    else if (t.includes('Apna certificate')) track('Certificate khola');
    else if (t.includes('Save karo')) track('Certificate save kiya');
    else if (t.includes('Naye saal')) track('Naye saal ka paigham khola');
    else if (t.includes('Taala kholo')) track('Password likh kar taala kholne ki koshish');
  }, true);
})();

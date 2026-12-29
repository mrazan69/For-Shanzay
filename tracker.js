/* ====== Yahan badlein ====== */
const TRACK = {
  topic: 'alima-sz-m4q8x2vk',   // ntfy app mein yehi naam subscribe karein
  goatcounter: '',               // goatcounter.com par free site banayein, uska code yahan likhein (misal: 'alimasite')
};
/* =========================== */
(function(){
  const q = location.search;
  try { if (q.includes('me')) localStorage.setItem('me', '1'); } catch(e){}
  let mine = false; try { mine = localStorage.getItem('me') === '1'; } catch(e){}
  const quiet = mine || location.protocol === 'file:' || /nogate|gatetest/.test(q);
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
      phone = a ? a[1].replace(/ Build.*/, '') : i ? i[0] + (os ? ' (iOS ' + os[1].replace(/_/g, '.') + ')' : '') : 'pata nahi';
    }
  })();
  const br = /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV/.test(ua) ? 'Facebook' : /WhatsApp/.test(ua) ? 'WhatsApp' : /SamsungBrowser/.test(ua) ? 'Samsung Browser' : /Firefox/.test(ua) ? 'Firefox' : /Edg/.test(ua) ? 'Edge' : /Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Browser';
  const page = (document.body.dataset.page || 'home');

  if (TRACK.goatcounter) { const s = document.createElement('script'); s.async = true;
    s.dataset.goatcounter = 'https://' + TRACK.goatcounter + '.goatcounter.com/count'; s.src = '//gc.zgo.at/count.js'; document.head.append(s); }

  const lastAt = {};
  window.track = async function(what){
    const n = Date.now(); if (lastAt[what] && n - lastAt[what] < 2500) return; lastAt[what] = n;
    await ready;
    const when = new Date().toLocaleString('en-GB', {hour12:true});
    const msg = what + '\nPage: ' + page + '\nPhone: ' + phone + '\nBrowser: ' + br + '\nScreen: ' + screen.width + 'x' + screen.height + '\nWaqt: ' + when + '\nTimezone: ' + Intl.DateTimeFormat().resolvedOptions().timeZone;
    try { fetch('https://ntfy.sh/' + TRACK.topic, {method:'POST', body:msg, headers:{Title:'Alima site', Tags:'bell'}, keepalive:true}).catch(() => {}); } catch(e){}
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path:'event/' + what, title:what, event:true}); } catch(e){}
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

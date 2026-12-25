/* Asli 3D duniya: Three.js (JS) + GLSL shader. Na chale to purana design waisa hi rehta hai. */
(function(){
  if (!window.THREE || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const T = THREE, page = document.body.dataset.page || 'index';
  const tint = {index:[.95,.7,.25], safar:[.2,.75,.7], khat:[.9,.35,.45], dua:[.45,.4,.95]}[page] || [.95,.7,.25];
  const low = (navigator.deviceMemory || 4) <= 3;
  let r; try { r = new T.WebGLRenderer({antialias:!low, powerPreference:'low-power'}); } catch(e){ return; }
  r.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : 1.75)); r.setSize(innerWidth, innerHeight);
  const cv = r.domElement; cv.id = 'world'; cv.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none';
  document.body.prepend(cv);
  ['sky','deep'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
  const st = document.createElement('style');
  st.textContent = '.stop,.duaitem,.fam{background:rgba(8,34,36,.55)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(212,166,74,.6)!important}';
  document.head.append(st);

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, innerWidth/innerHeight, .1, 200);
  cam.position.set(0, 0, 9);

  // GLSL: behta hua sunehra noor
  const U = {t:{value:0}, s:{value:0}, c:{value:new T.Vector3(...tint)}};
  const sky = new T.Mesh(new T.PlaneGeometry(2,2), new T.ShaderMaterial({uniforms:U, depthTest:false, depthWrite:false,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:`varying vec2 v;uniform float t,s;uniform vec3 c;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float a=.5,o=0.;for(int i=0;i<5;i++){o+=a*n(p);p*=2.;a*=.5;}return o;}
    void main(){vec2 p=v*vec2(2.,1.4);float w=fbm(p*1.6+vec2(t*.04,s*.5+t*.02));float b=smoothstep(.35,.9,fbm(p+w*1.4-vec2(0.,t*.03)));
    vec3 base=mix(vec3(.01,.05,.06),vec3(.03,.16,.17),v.y);vec3 col=base+c*b*.38*(1.-v.y*.6)+vec3(1.,.85,.5)*pow(w,5.)*.25;
    gl_FragColor=vec4(col,1.);}`}));
  sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);

  // taare
  const N = low ? 700 : 1600, pos = new Float32Array(N*3);
  for (let i = 0; i < N; i++) { pos[i*3] = (Math.random()-.5)*70; pos[i*3+1] = (Math.random()-.5)*50; pos[i*3+2] = -Math.random()*60 + 5; }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(pos, 3));
  const stars = new T.Points(sg, new T.PointsMaterial({color:0xffe7a8, size:.12, transparent:true, opacity:.9, depthWrite:false}));
  scene.add(stars);

  // sunehra chaand
  const sh = new T.Shape(); sh.absarc(0,0,1,.7885,Math.PI*2-.7885,false); sh.absarc(.38,0,.78,Math.PI*2-1.1397,1.1397,true);
  const gold = new T.MeshStandardMaterial({color:0xd4a64a, metalness:.85, roughness:.3, emissive:0x6a4a10, emissiveIntensity:.6});
  const moon = new T.Mesh(new T.ExtrudeGeometry(sh, {depth:.25, bevelEnabled:true, bevelThickness:.06, bevelSize:.05, bevelSegments:3, curveSegments:48}), gold);
  moon.scale.setScalar(2.2); moon.position.set(3.6, 2.4, -3); scene.add(moon);
  scene.add(new T.AmbientLight(0x88aaa8, .5));
  const key = new T.PointLight(0xffd88a, 2.2, 40); key.position.set(2, 3, 5); scene.add(key);
  const rim = new T.PointLight(0x40e0c0, 1.2, 40); rim.position.set(-6, -2, 2); scene.add(rim);

  // asli 3D fanoos
  const lamps = [];
  for (let i = 0; i < 6; i++) {
    const g = new T.Group(), lit = new T.MeshStandardMaterial({color:0xffc861, emissive:0xff9a2a, emissiveIntensity:1.3, metalness:.3, roughness:.5});
    g.add(new T.Mesh(new T.CylinderGeometry(.34,.3,.9,6), lit));
    const cap = new T.Mesh(new T.ConeGeometry(.42,.35,6), gold); cap.position.y = .62; g.add(cap);
    const base = new T.Mesh(new T.CylinderGeometry(.22,.3,.14,6), gold); base.position.y = -.52; g.add(base);
    const cord = new T.Mesh(new T.CylinderGeometry(.012,.012,6,4), gold); cord.position.y = 3.8; g.add(cord);
    g.position.set((i-2.5)*2.6 + (Math.random()-.5), 3 - Math.random()*1.5, -2 - Math.random()*6);
    g.userData = {p:Math.random()*6, a:.15+Math.random()*.15}; lamps.push(g); scene.add(g);
  }
  // sunehri dhool
  const dn = low ? 60 : 140, dp = new Float32Array(dn*3);
  for (let i = 0; i < dn*3; i++) dp[i] = (Math.random()-.5)*(i%3 === 2 ? 14 : 20);
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dust = new T.Points(dg, new T.PointsMaterial({color:0xfff0b0, size:.07, transparent:true, opacity:.7, depthWrite:false, blending:T.AdditiveBlending}));
  scene.add(dust);

  let mx = 0, my = 0, sx = 0, vis = true;
  addEventListener('pointermove', e => { mx = e.clientX/innerWidth - .5; my = e.clientY/innerHeight - .5; });
  addEventListener('deviceorientation', e => { if (e.gamma != null) { mx = Math.max(-.5, Math.min(.5, e.gamma/60)); my = Math.max(-.5, Math.min(.5, (e.beta-45)/60)); } });
  addEventListener('resize', () => { r.setSize(innerWidth, innerHeight); cam.aspect = innerWidth/innerHeight; cam.updateProjectionMatrix(); });
  document.addEventListener('visibilitychange', () => { vis = !document.hidden; if (vis) loop(); });

  const clock = new T.Clock();
  function loop(){
    if (!vis) return;
    const t = clock.getElapsedTime(), max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    sx += (scrollY/max - sx)*.06; U.t.value = t; U.s.value = sx;
    cam.position.x += (mx*2.2 - cam.position.x)*.04; cam.position.y += (-my*1.4 - sx*2 - cam.position.y)*.04; cam.position.z = 9 - sx*10;
    cam.lookAt(0, -sx*2, -6);
    moon.rotation.y = Math.sin(t*.4)*.5; moon.position.y = 2.4 + Math.sin(t*.6)*.15 - sx*2;
    stars.rotation.z = t*.004 + sx*.3; dust.rotation.y = t*.03; dust.position.y = (t*.15) % 3;
    lamps.forEach(l => { l.rotation.z = Math.sin(t*.8 + l.userData.p)*l.userData.a; l.rotation.y = t*.3 + l.userData.p; l.children[0].material.emissiveIntensity = 1.1 + Math.sin(t*3 + l.userData.p)*.25; });
    r.render(scene, cam); requestAnimationFrame(loop);
  }
  loop();
})();

// Three.js se carga aparte: si la red falla, el resto del sitio sigue funcionando

// Idioma: el inglés es el texto del HTML; el español vive aquí
const ES = {
  role: 'Desarrollador web y de bases de datos',
  bio: 'Estudiante de Ingeniería en Sistemas en la Universidad Nacional de Costa Rica. Construyo aplicaciones web y las bases de datos que las sostienen.',
  coords: 'Costa Rica',
  about_p1: 'Estoy en el séptimo semestre de Ingeniería en Sistemas y terminé hace poco un diplomado en Programación de Aplicaciones Informáticas. Modelo los datos, escribo el backend, construyo la interfaz y lo publico.',
  about_p2: 'Mi trabajo más reciente es una plataforma inmobiliaria que está en producción y se despliega sola.',
  tc_more: 'Más información',
  p3_t: 'Simulador de sistema operativo', p4_t: 'Sistema de restaurante',
  s1_k: 'Terminado', s2_k: 'Estudiando', s3_k: 'Ahora',
  skip: 'Saltar a los proyectos', nav_about: 'Sobre mí', nav_projects: 'Proyectos', nav_path: 'Trayectoria', nav_contact: 'Contacto',
  lead: 'Construyo aplicaciones web y las bases de datos que las sostienen, desde el modelo de datos hasta la interfaz.',
  where: 'Estudiante de Ingeniería en Sistemas en la Universidad Nacional de Costa Rica.',
  cta_projects: 'Ver mis proyectos', cta_contact: 'Escríbeme',
  about_h: 'Me gusta llevar un proyecto desde el modelo de datos hasta el despliegue.',
  about_p: 'Estoy en el séptimo semestre de Ingeniería en Sistemas y terminé hace poco un diplomado en Programación de Aplicaciones Informáticas. Modelo los datos, escribo el backend, construyo la interfaz y lo publico. Mi trabajo más reciente es una plataforma inmobiliaria que está en producción y se despliega sola.',
  st_back: 'Backend', st_front: 'Frontend', st_db: 'Bases de datos', st_tools: 'Flujo de trabajo',
  proj_h: 'Proyectos seleccionados',
  tc_p: 'Plataforma inmobiliaria de casas y fincas en Costa Rica, en línea en tecnocasascr.com. Los visitantes buscan, guardan favoritos, comparan propiedades y contactan a la agencia por WhatsApp, en español o inglés y con precios en colones y dólares. El dueño publica desde un panel privado. Cada push ejecuta las pruebas y despliega a producción.',
  tc_live: 'Visitar el sitio', tc_repo: 'Detalles del proyecto',
  p1: 'Una app de citas que conecta personas por sus gustos en música, comida y deporte. Convierte la actividad de los usuarios en estadísticas SQL y delega tareas especializadas, como el inicio de sesión con rostro y la moderación de mensajes, a APIs externas.',
  p2: 'Una aplicación web inspirada en Spotify con dos caras: el cliente explora música, arma playlists y elige un plan de suscripción, y el administrador gestiona el catálogo y los usuarios y consulta reportes.',
  p3: 'Una simulación en C del corazón de un sistema operativo: planificación de procesos con FCFS y Round Robin, bloqueos de E/S, memoria Buddy, paginación NRU y trabajo distribuido entre computadoras, mostrado en vivo en la terminal.',
  p4: 'Un proyecto grupal del curso Programación IV: un sistema de gestión de restaurante construido en equipo e integrado en un repositorio central.',
  path_h: 'De dónde vengo',
  s1_t: 'Programación de Aplicaciones', s1_p: 'Diplomado, finalizado.',
  s2_t: 'Ingeniería en Sistemas', s2_p: 'Universidad Nacional, séptimo semestre.',
  s3_t: 'Tecno Casas', s3_p: 'Una plataforma inmobiliaria en producción.',
  contact_h: '¿Tienes un proyecto en mente? Hablemos.',
  foot: 'Diseñado y construido por Denilson Quesada Chaves.'
};
const TITLE = { en: document.title, es: 'Denilson Quesada Chaves | Desarrollo web y bases de datos' };
const nodes = [...document.querySelectorAll('[data-i18n]')];
const EN = {}; nodes.forEach(n => { EN[n.dataset.i18n] = EN[n.dataset.i18n] ?? n.textContent; });
function setLang(l) {
  nodes.forEach(n => { n.textContent = (l === 'es' ? ES : EN)[n.dataset.i18n]; });
  document.documentElement.lang = l; document.title = TITLE[l];
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
const qs = new URLSearchParams(location.search).get('lang');
let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang([qs, saved].find(v => v === 'en' || v === 'es') || 'en');
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Foco de luz que sigue al cursor e inclinación 3D
addEventListener('pointermove', e => { root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px'); });
document.querySelectorAll('[data-tilt]').forEach(el => {
  const k = +el.dataset.tilt || 8;
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * k + 'deg'); el.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * k * .7) + 'deg'); });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
});

// Menú: sección activa
const links = [...document.querySelectorAll('nav a')];
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('.sec').forEach(s => io.observe(s));

// Transición 3D de cada sección al entrar y salir de pantalla
const secs = [...document.querySelectorAll('.sec')];
function flip() {
  const vh = innerHeight;
  secs.forEach(s => {
    const r = s.getBoundingClientRect();
    const enter = clamp((r.top - vh * .6) / (vh * .4), 0, 1), leave = clamp((vh * .3 - r.bottom) / (vh * .3), 0, 1);
    const k = enter + leave;
    if (!k) { s.style.transform = ''; s.style.opacity = '1'; return; }
    // las secciones altas giran menos y desde su borde, para que el título no salga disparado
    const tall = Math.min(1, vh * .9 / r.height);
    s.style.transformOrigin = enter >= leave ? '50% 0' : '50% 100%';
    s.style.transform = `perspective(1200px) translateY(${enter * 36}px) translateZ(${-k * 60}px) rotateX(${(enter * 8 - leave * 6) * tall}deg)`;
    s.style.opacity = String(Math.max(0, 1 - k));
  });
}

// Planeta: empieza en su ventana y al bajar se convierte en el fondo
const canvas = document.getElementById('scene'), stage = document.querySelector('.stage');
let THREE = null, renderer = null;
let draw = () => {};
async function initPlanet() {
  try { THREE = await import('three'); renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
  try { await Promise.race([document.fonts.load('500 36px Geist'), new Promise(r => setTimeout(r, 1200))]); } catch (e) {}
  const R = 1.9, DEG = Math.PI / 180, FOV = 38, CAMZ = 11;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, .1, 100);
  camera.position.set(0, 0, CAMZ);
  const system = new THREE.Group(); scene.add(system);
  const globe = new THREE.Group(); system.add(globe);
  const ll = (lat, lon, r = R) => new THREE.Vector3(r * Math.cos(lat * DEG) * Math.sin(lon * DEG), r * Math.sin(lat * DEG), r * Math.cos(lat * DEG) * Math.cos(lon * DEG));

  globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * .985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x14080c })));
  const N = 3200, pos = new Float32Array(N * 3), gold = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = gold * i; pos.set([Math.cos(a) * r * R, y * R, Math.sin(a) * r * R], i * 3); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dotMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { px: { value: renderer.getPixelRatio() }, soft: { value: 0 } },
    vertexShader: 'uniform float px;uniform float soft;varying float v;void main(){v=dot(normalize(normalMatrix*position),vec3(0.,0.,1.));gl_PointSize=px*(1.2+2.2*max(v,0.))*(1.+soft*1.8);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float soft;varying float v;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float edge=1.-smoothstep(.5-.03-soft*.47,.5,d);gl_FragColor=vec4(.96,.64,.69,mix(.05,.85,smoothstep(-.15,.85,v))*edge*(1.-soft*.3));}'
  });
  globe.add(new THREE.Points(dg, dotMat));
  system.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 64), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 n;void main(){float i=pow(.68-dot(n,vec3(0.,0.,1.)),3.);gl_FragColor=vec4(.84,.13,.25,1.)*i*.55;}'
  })));

  const cr = ll(9.93, -84.08);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 16), new THREE.MeshBasicMaterial({ color: 0xff4d6a })); dot.position.copy(cr); globe.add(dot);
  const pulse = new THREE.Mesh(new THREE.RingGeometry(.07, .09, 48), new THREE.MeshBasicMaterial({ color: 0xff4d6a, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  pulse.position.copy(cr); pulse.lookAt(cr.clone().multiplyScalar(2)); globe.add(pulse);
  const arcs = [[40.7, -74], [40.4, -3.7], [-23.5, -46.6], [35.7, 139.7], [19.4, -99.1]].map(([la, lo], i) => {
    const b = ll(la, lo), mid = cr.clone().add(b).normalize().multiplyScalar(R * (1 + cr.distanceTo(b) * .22));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.QuadraticBezierCurve3(cr, mid, b).getPoints(72)), new THREE.LineBasicMaterial({ color: 0xf4a3b0, transparent: true, opacity: .7, depthWrite: false }));
    globe.add(line); return { line, off: i * .27 };
  });

  function chip(text) {
    const c = document.createElement('canvas'); c.width = 300; c.height = 84; const x = c.getContext('2d');
    x.fillStyle = 'rgba(18,8,12,.92)'; x.strokeStyle = 'rgba(244,163,176,.6)'; x.lineWidth = 3;
    x.beginPath(); x.roundRect(4, 4, 292, 76, 38); x.fill(); x.stroke();
    x.fillStyle = '#f1e9e6'; x.font = '500 36px Geist,"Segoe UI",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 150, 44);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); s.scale.set(1.35, .378, 1); s.renderOrder = 5; return s;
  }
  const orbiters = [];
  [{ r: 3.0, tilt: [1.2, 0, .25], speed: .16, items: ['SQL', 'PHP', 'Laravel', 'Java'] }, { r: 3.9, tilt: [1.05, 0, -.4], speed: -.11, items: ['JavaScript', 'C', 'Vue', 'Node'] }].forEach((cfg, ri) => {
    const g = new THREE.Group(); g.rotation.set(...cfg.tilt); system.add(g);
    const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xf4a3b0, transparent: true, opacity: .2 })));
    cfg.items.forEach((t, i) => { const s = chip(t); g.add(s); orbiters.push({ s, r: cfg.r, a: i / cfg.items.length * Math.PI * 2 + ri, v: cfg.speed }); });
  });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const SN = innerWidth < 700 ? 400 : 900, sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) { const r = 16 + rnd() * 40, th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1); sp.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th) - 8], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xf1e9e6, size: .05, transparent: true, opacity: .5, depthWrite: false })));

  const halfH = Math.tan(FOV / 2 * DEG) * CAMZ;
  let w = 1, h = 1, t0 = 0, mx = 0, my = 0, blurPx = -1;
  const sm = { x: 0, y: 0, s: 1 };
  function layout() { w = innerWidth; h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  addEventListener('resize', layout);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  const clock = new THREE.Clock();
  draw = function (dt, snap) {
    t0 += dt;
    const sy = scrollY, max = Math.max(1, document.documentElement.scrollHeight - h);
    const k = clamp(sy / (h * 1.4), 0, 1), kk = k * k * (3 - 2 * k);
    // el planeta nace en la ventana (.stage) y, al bajar, se centra y crece como fondo
    const r = stage.getBoundingClientRect(), wpp = 2 * halfH / h;
    const sh = Math.min(r.height * .78, 736); // tamaño y posición de la ventana original del planeta (78% de la pantalla)
    const ax = ((r.left + r.width / 2) / w - .5) * 2 * halfH * (w / h), ay = -((r.top + sh / 2) / h - .5) * 2 * halfH;
    const s0 = Math.min(r.width, sh) * .5 * wpp / 3.7;
    const tx = ax * (1 - kk), ty = ay * (1 - kk), ts = s0 + (1.5 - s0) * kk;
    const e = snap ? 1 : .12;
    sm.x += (tx - sm.x) * e; sm.y += (ty - sm.y) * e; sm.s += (ts - sm.s) * e;
    system.position.set(sm.x, sm.y, 0); system.scale.setScalar(sm.s);
    system.rotation.y += (mx * .4 - system.rotation.y) * .08;
    system.rotation.x += (my * .25 + .1 + kk * .25 - system.rotation.x) * .08;
    globe.rotation.y = 84.08 * DEG + Math.sin(t0 * .2) * .55 + (sy / max) * Math.PI * 2;
    const ph = (t0 * .9) % 1; pulse.scale.setScalar(1 + ph * 4); pulse.material.opacity = (1 - ph) * .7;
    arcs.forEach(a => { const f = ((t0 * .22 + a.off) % 1.6); a.line.geometry.setDrawRange(0, Math.floor(Math.min(f, 1) * 73)); a.line.material.opacity = f > 1 ? Math.max(0, .7 - (f - 1) * 1.2) : .7; });
    orbiters.forEach(o => { o.a += o.v * dt * (1 + kk * 2.5); o.s.position.set(Math.cos(o.a) * o.r, 0, Math.sin(o.a) * o.r); });
    canvas.style.opacity = String(1 - kk * .72);
    dotMat.uniforms.soft.value = kk; orbiters.forEach(o => { o.s.material.opacity = 1 - kk * .55; });
    renderer.render(scene, camera);
  };
  layout();
  if (reduce) draw(0, true);
}

const coordsEl = document.querySelector('.coords');
function frame(snap) {
  root.style.setProperty('--p', clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1).toFixed(3));
  if (!reduce) flip();
  if (!reduce) { // la ubicación sube más rápido que el contenido y desaparece antes de que aparezca el texto
    const sy = scrollY; coordsEl.style.transform = `translateY(${(-sy * .5).toFixed(1)}px)`; coordsEl.style.opacity = String(clamp(1 - sy / (innerHeight * .05), 0, 1));
  }
}
const clock2 = performance.now(); let last = clock2;
if (reduce) { frame(); draw(0, true); addEventListener('scroll', () => { frame(); draw(0, true); }, { passive: true }); addEventListener('resize', () => draw(0, true)); }
else (function loop(now) { requestAnimationFrame(loop); const dt = Math.min((now - last) / 1000, .05); last = now; if (document.hidden) return; frame(); draw(dt); })(clock2);
initPlanet();

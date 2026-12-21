import * as THREE from 'three';

// Idioma: el inglés es el texto del HTML; el español vive aquí
const ES = {
  skip: 'Saltar a los proyectos', nav_about: 'Sobre mí', nav_projects: 'Proyectos', nav_path: 'Trayectoria', nav_contact: 'Contacto',
  lead: 'Construyo aplicaciones web y las bases de datos que las sostienen, desde el modelo de datos hasta la interfaz.',
  where: 'Estudiante de Ingeniería en Sistemas en la Universidad Nacional de Costa Rica.',
  cta_projects: 'Ver mis proyectos', cta_contact: 'Escríbeme',
  coords: 'Trabajando desde San José, Costa Rica',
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
const EN = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.textContent]));
function setLang(l) {
  nodes.forEach(n => { n.textContent = (l === 'es' ? ES : EN)[n.dataset.i18n]; });
  document.documentElement.lang = l; document.title = TITLE[l];
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
const q = new URLSearchParams(location.search).get('lang');
let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang([q, saved].find(v => v === 'en' || v === 'es') || 'en');
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

// Línea de tiempo y paneles inclinados
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); o.unobserve(e.target); } }), { threshold: .4 })
  .observe(document.querySelector('.steps'));
function tilt(el, kx, ky) {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--ry', (x * kx).toFixed(1) + 'deg'); el.style.setProperty('--rx', (-y * ky).toFixed(1) + 'deg');
  });
  el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
}
document.querySelectorAll('.project').forEach(p => tilt(p, 14, 10));
document.querySelectorAll('.devices').forEach(d => tilt(d, 8, 6));

// Globo de puntos con Costa Rica marcada, arcos y tecnologías en órbita
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('scene');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { renderer = null; }
if (renderer) {
  const R = 1.9, DEG = Math.PI / 180;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  camera.position.set(0, .3, 11);
  const system = new THREE.Group(); scene.add(system);
  const globe = new THREE.Group(); system.add(globe);
  const ll = (lat, lon, r = R) => new THREE.Vector3(r * Math.cos(lat * DEG) * Math.sin(lon * DEG), r * Math.sin(lat * DEG), r * Math.cos(lat * DEG) * Math.cos(lon * DEG));

  globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * .985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x14080c })));
  const N = 3200, pos = new Float32Array(N * 3), gold = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = gold * i;
    pos.set([Math.cos(a) * r * R, y * R, Math.sin(a) * r * R], i * 3);
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  globe.add(new THREE.Points(dg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { px: { value: renderer.getPixelRatio() } },
    vertexShader: 'uniform float px;varying float v;void main(){v=dot(normalize(normalMatrix*position),vec3(0.,0.,1.));gl_PointSize=px*(1.2+2.2*max(v,0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying float v;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(.96,.64,.69,mix(.05,.85,smoothstep(-.15,.85,v)));}'
  })));
  system.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 64), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 n;void main(){float i=pow(.68-dot(n,vec3(0.,0.,1.)),3.);gl_FragColor=vec4(.84,.13,.25,1.)*i*.55;}'
  })));

  // Costa Rica
  const cr = ll(9.93, -84.08);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 16), new THREE.MeshBasicMaterial({ color: 0xff4d6a }));
  dot.position.copy(cr); globe.add(dot);
  const pulse = new THREE.Mesh(new THREE.RingGeometry(.07, .09, 48), new THREE.MeshBasicMaterial({ color: 0xff4d6a, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  pulse.position.copy(cr); pulse.lookAt(cr.clone().multiplyScalar(2)); globe.add(pulse);

  // Arcos hacia otros lugares
  const arcs = [[40.7, -74], [40.4, -3.7], [-23.5, -46.6], [35.7, 139.7], [19.4, -99.1]].map(([la, lo], i) => {
    const b = ll(la, lo), mid = cr.clone().add(b).normalize().multiplyScalar(R * (1 + cr.distanceTo(b) * .22));
    const pts = new THREE.QuadraticBezierCurve3(cr, mid, b).getPoints(72);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xf4a3b0, transparent: true, opacity: .7, depthWrite: false }));
    globe.add(line); return { line, off: i * .27 };
  });

  // Tecnologías en órbita
  function chip(text) {
    const c = document.createElement('canvas'); c.width = 300; c.height = 84; const x = c.getContext('2d');
    x.fillStyle = 'rgba(18,8,12,.92)'; x.strokeStyle = 'rgba(244,163,176,.6)'; x.lineWidth = 3;
    x.beginPath(); x.roundRect(4, 4, 292, 76, 38); x.fill(); x.stroke();
    x.fillStyle = '#f1e9e6'; x.font = '500 36px Geist,"Segoe UI",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 150, 44);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
    s.scale.set(1.35, .378, 1); s.renderOrder = 5; return s;
  }
  const RINGS = [
    { r: 3.0, tilt: [1.2, 0, .25], speed: .16, items: ['SQL', 'PHP', 'Laravel', 'Java'] },
    { r: 3.9, tilt: [1.05, 0, -.4], speed: -.11, items: ['JavaScript', 'C', 'Vue', 'Node'] }
  ];
  const orbiters = [];
  RINGS.forEach((cfg, ri) => {
    const g = new THREE.Group(); g.rotation.set(...cfg.tilt); system.add(g);
    const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xf4a3b0, transparent: true, opacity: .2 })));
    cfg.items.forEach((t, i) => { const s = chip(t); g.add(s); orbiters.push({ s, r: cfg.r, a: i / cfg.items.length * Math.PI * 2 + ri, v: cfg.speed }); });
  });

  // Estrellas
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const SN = innerWidth < 700 ? 400 : 900, sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) { const r = 16 + rnd() * 40, th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1); sp.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th) - 8], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xf1e9e6, size: .05, transparent: true, opacity: .5, depthWrite: false })));

  let aspect = 1, mx = 0, my = 0, p = 0, t0 = 0, ease = 1; // ease=1 coloca el globo sin animar en el primer cuadro
  function layout() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix(); }
  addEventListener('resize', () => { layout(); draw(0); });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  addEventListener('scroll', () => { p = Math.min(scrollY / innerHeight, 1.6); if (reduce) draw(0); }, { passive: true });
  const clock = new THREE.Clock();
  function draw(dt) {
    t0 += dt;
    const narrow = aspect < .85, k = Math.min(p, 1);
    const tx = narrow ? 0 : Math.min(3.6, aspect * 2), ty = (narrow ? 2.3 : .2) + k * .8;
    system.position.x += (tx + k * (narrow ? 0 : 1) - system.position.x) * ease; system.position.y += (ty - system.position.y) * ease;
    system.scale.setScalar((narrow ? .5 : .72) * (1 - k * .3));
    system.rotation.y += (mx * .4 - system.rotation.y) * ease * .66;
    system.rotation.x += (my * .25 + .1 - system.rotation.x) * ease * .66;
    globe.rotation.y = 84.08 * DEG + Math.sin(t0 * .2) * .55; // Costa Rica siempre queda a la vista
    const ph = (t0 * .9) % 1; pulse.scale.setScalar(1 + ph * 4); pulse.material.opacity = (1 - ph) * .7;
    arcs.forEach(a => { const f = ((t0 * .22 + a.off) % 1.6); a.line.geometry.setDrawRange(0, Math.floor(Math.min(f, 1) * 73)); a.line.material.opacity = f > 1 ? Math.max(0, .7 - (f - 1) * 1.2) : .7; });
    orbiters.forEach(o => { o.a += o.v * dt; o.s.position.set(Math.cos(o.a) * o.r, 0, Math.sin(o.a) * o.r); });
    canvas.style.opacity = String(1 - Math.min(p, 1) * .92);
    renderer.render(scene, camera); ease = .06;
  }
  layout();
  if (reduce) draw(0);
  else (function loop() { requestAnimationFrame(loop); if (!document.hidden) draw(Math.min(clock.getDelta(), .05)); else clock.getDelta(); })();
}

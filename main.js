import * as THREE from 'three';

/* ---------- Idioma ---------- */
const ES = {
  skip: 'Saltar a los proyectos', nav_about: 'Sobre mí', nav_projects: 'Proyectos', nav_path: 'Trayectoria', nav_contact: 'Contacto',
  lead: 'Estudiante de Ingeniería en Sistemas. Construyo aplicaciones web y las bases de datos que las sostienen.',
  where: 'Universidad Nacional de Costa Rica, séptimo semestre.',
  cta_projects: 'Ver mis proyectos', cta_contact: 'Escríbeme',
  about_h: 'Aprendo construyendo todo el proyecto.',
  about_p: 'Estoy en el séptimo semestre de Ingeniería en Sistemas en la Universidad Nacional de Costa Rica y terminé hace poco un diplomado en Programación de Aplicaciones Informáticas. Cada proyecto lo llevo desde el modelo de datos hasta la interfaz, para entender cómo encaja cada capa.',
  st_back: 'Backend', st_front: 'Frontend', st_db: 'Bases de datos', st_tools: 'Herramientas',
  proj_h: 'Proyectos seleccionados', code: 'Ver el código',
  p1: 'Una app de citas que conecta personas por sus gustos en música, comida y deporte. Convierte la actividad de los usuarios en estadísticas SQL y delega tareas especializadas, como el inicio de sesión con rostro y la moderación de mensajes, a APIs externas.',
  p2: 'Una aplicación web inspirada en Spotify con dos caras: el cliente explora música, arma playlists y elige un plan de suscripción, y el administrador gestiona el catálogo y los usuarios y consulta reportes.',
  p3: 'Una simulación en C del corazón de un sistema operativo: planificación de procesos con FCFS y Round Robin, bloqueos de E/S, memoria Buddy, paginación NRU y trabajo distribuido entre computadoras, mostrado en vivo en la terminal.',
  p4: 'Un proyecto grupal del curso Programación IV: un sistema de gestión de restaurante construido en equipo e integrado en un repositorio central.',
  path_h: 'De dónde vengo',
  s1_t: 'Programación de Aplicaciones', s1_p: 'Diplomado, finalizado.',
  s2_t: 'Ingeniería en Sistemas', s2_p: 'Universidad Nacional, séptimo semestre.',
  s3_t: 'Proyectos construidos', s3_p: 'CitaMatch, una réplica de Spotify y un simulador de SO.',
  contact_h: 'Hablemos.', contact_p: '¿Tienes una pregunta, una idea o un proyecto en mente? Escríbeme un correo.',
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
const pick = [q, saved].find(v => v === 'en' || v === 'es');
setLang(pick || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'));
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------- Línea de tiempo y paneles inclinados ---------- */
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); o.unobserve(e.target); } }), { threshold: .4 })
  .observe(document.querySelector('.steps'));
document.querySelectorAll('.project').forEach(p => {
  p.addEventListener('pointermove', e => {
    const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    p.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg'); p.style.setProperty('--rx', (-y * 10).toFixed(1) + 'deg');
  });
  p.addEventListener('pointerleave', () => { p.style.setProperty('--ry', '0deg'); p.style.setProperty('--rx', '0deg'); });
});

/* ---------- Escena 3D ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('scene');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { renderer = null; }
if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  camera.position.set(0, .3, 11);
  const system = new THREE.Group(); scene.add(system);

  // Planeta con franjas y atmósfera
  const tc = document.createElement('canvas'); tc.width = 1024; tc.height = 512;
  const g = tc.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  [[0, '#7f1d1d'], [.18, '#e11d48'], [.32, '#fb7185'], [.45, '#be123c'], [.6, '#f43f5e'], [.78, '#9f1239'], [1, '#4c0519']].forEach(([o, c]) => grad.addColorStop(o, c));
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,228,230' : '60,5,20'},${.04 + rnd() * .07})`; g.fillRect(0, rnd() * 512, 1024, 2 + rnd() * 14); }
  const tex = new THREE.CanvasTexture(tc); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(1.6, 96, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: .08, emissive: 0x4c0519, emissiveIntensity: .55 }));
  system.add(planet);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.78, 64, 64), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 n;void main(){float i=pow(.72-dot(n,vec3(0.,0.,1.)),4.);gl_FragColor=vec4(1.,.25,.38,1.)*i*1.1;}'
  }));
  system.add(atmo);
  scene.add(new THREE.AmbientLight(0x6b1f33, 1.1));
  const sun = new THREE.DirectionalLight(0xffd6dc, 2.6); sun.position.set(-5, 3, 6); scene.add(sun);
  const warm = new THREE.PointLight(0xe11d48, 38, 20); warm.position.set(4, -2, 3); scene.add(warm);

  // Anillos inclinados con tecnologías en órbita
  const COLORS = ['#fb7185', '#fda4af', '#fdba74', '#fde047', '#f87171', '#fb923c', '#fecdd3', '#fcd34d'];
  function label(text, color) {
    const c = document.createElement('canvas'); c.width = 320; c.height = 96; const x = c.getContext('2d');
    x.fillStyle = 'rgba(20,7,11,.88)'; x.strokeStyle = color; x.lineWidth = 4;
    x.beginPath(); x.roundRect(6, 6, 308, 84, 42); x.fill(); x.stroke();
    x.fillStyle = color; x.font = '700 40px "Schibsted Grotesk","Segoe UI",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 160, 50);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.scale.set(1.55, .465, 1); s.renderOrder = 5; return s;
  }
  const RINGS = [
    { r: 2.7, tilt: [1.2, 0, .2], speed: .22, items: ['SQL', 'C'] },
    { r: 3.6, tilt: [1.02, 0, -.32], speed: -.15, items: ['PHP', 'JS', 'Java'] },
    { r: 4.6, tilt: [1.3, 0, .5], speed: .1, items: ['Vue', 'React', 'Node'] }
  ];
  const orbiters = []; let ci = 0;
  RINGS.forEach((cfg, ri) => {
    const grp = new THREE.Group(); grp.rotation.set(...cfg.tilt); system.add(grp);
    const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r)); }
    grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xfda4af, transparent: true, opacity: ri === 1 ? .22 : .35 })));
    cfg.items.forEach((t, i) => { const s = label(t, COLORS[ci++ % COLORS.length]); grp.add(s); orbiters.push({ s, r: cfg.r, a: i / cfg.items.length * Math.PI * 2 + ri, v: cfg.speed }); });
  });
  const moonG = new THREE.Group(); moonG.rotation.set(.9, 0, -.5); system.add(moonG);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(.2, 32, 32), new THREE.MeshStandardMaterial({ color: 0xfecdd3, roughness: .6, emissive: 0x9f1239, emissiveIntensity: .4 }));
  moonG.add(moon);

  // Estrellas
  const N = innerWidth < 700 ? 600 : 1400, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const r = 14 + rnd() * 40, th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1); pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th) - 8], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xfecdd3, size: .06, transparent: true, opacity: .75, depthWrite: false }));
  scene.add(stars);

  // Layout, ratón y scroll
  let aspect = 1, tx = 0, ty = 0, mx = 0, my = 0, p = 0;
  function layout() {
    const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix();
  }
  addEventListener('resize', () => { layout(); draw(0); });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  addEventListener('scroll', () => { p = Math.min(scrollY / innerHeight, 1.6); if (reduce) draw(0); }, { passive: true });
  const clock = new THREE.Clock(); let t0 = 0;
  function draw(dt) {
    t0 += dt;
    const narrow = aspect < .85;
    const baseX = narrow ? 0 : Math.min(3.7, aspect * 2.1), baseY = narrow ? 2.1 : .25;
    const k = Math.min(p, 1);
    tx = baseX + (narrow ? 0 : k * 1.2); ty = baseY + k * (narrow ? 1.5 : .6);
    system.position.x += (tx - system.position.x) * .06; system.position.y += (ty - system.position.y) * .06;
    const sc = (narrow ? .55 : .74) * (1 - k * .35); system.scale.setScalar(sc);
    system.rotation.y += ((mx * .5) - system.rotation.y) * .04;
    system.rotation.x += ((my * .3 + .08) - system.rotation.x) * .04;
    planet.rotation.y += dt * .12; atmo.rotation.y = planet.rotation.y;
    orbiters.forEach(o => { o.a += o.v * dt; o.s.position.set(Math.cos(o.a) * o.r, 0, Math.sin(o.a) * o.r); });
    moon.position.set(Math.cos(t0 * .6) * 2.2, 0, Math.sin(t0 * .6) * 2.2);
    stars.rotation.y += dt * .004;
    canvas.style.opacity = String(1 - Math.min(p, 1) * .8);
    renderer.render(scene, camera);
  }
  layout();
  if (reduce) { system.position.set(innerWidth / innerHeight < .85 ? 0 : Math.min(3.7, innerWidth / innerHeight * 2.1), .25, 0); draw(0); }
  else (function loop() { requestAnimationFrame(loop); if (!document.hidden) draw(Math.min(clock.getDelta(), .05)); else clock.getDelta(); })();
}

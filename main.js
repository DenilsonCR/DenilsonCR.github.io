// Idioma: el inglés es el texto del HTML; el español vive aquí
const ES = {
  skip: 'Saltar a los proyectos', nav_about: 'Sobre mí', nav_projects: 'Proyectos', nav_path: 'Trayectoria', nav_contact: 'Contacto',
  role: 'Desarrollador web y de bases de datos',
  tagline: 'Construyo aplicaciones web y las bases de datos que las sostienen, desde el modelo de datos hasta la interfaz.',
  email: 'Correo',
  about_h: 'Sobre mí',
  about_p1: 'Estoy en el séptimo semestre de Ingeniería en Sistemas en la Universidad Nacional de Costa Rica y terminé hace poco un diplomado en Programación de Aplicaciones Informáticas.',
  about_p2: 'Me gusta llevar un proyecto de principio a fin: modelar los datos, escribir el backend, construir la interfaz y publicarlo. Mi trabajo más reciente es una plataforma inmobiliaria que está en producción y se despliega sola.',
  proj_h: 'Proyectos',
  tc_p: 'Plataforma inmobiliaria de casas y fincas en Costa Rica, en línea en tecnocasascr.com. Los visitantes buscan, guardan favoritos, comparan propiedades y contactan a la agencia por WhatsApp, en español o inglés y con precios en colones y dólares. El dueño publica desde un panel privado. Cada push ejecuta las pruebas y despliega a producción.',
  tc_live: 'Visitar el sitio', tc_repo: 'Detalles del proyecto',
  p1: 'Una app de citas que conecta personas por sus gustos en música, comida y deporte. Convierte la actividad de los usuarios en estadísticas SQL y delega tareas especializadas, como el inicio de sesión con rostro y la moderación de mensajes, a APIs externas.',
  p2: 'Una aplicación web inspirada en Spotify con dos caras: el cliente explora música, arma playlists y elige un plan de suscripción, y el administrador gestiona el catálogo y los usuarios y consulta reportes.',
  p3: 'Una simulación en C del corazón de un sistema operativo: planificación de procesos con FCFS y Round Robin, bloqueos de E/S, memoria Buddy, paginación NRU y trabajo distribuido entre computadoras, mostrado en vivo en la terminal.',
  p4: 'Un proyecto grupal del curso Programación IV: un sistema de gestión de restaurante construido en equipo e integrado en un repositorio central.',
  path_h: 'Trayectoria',
  s2: 'Ingeniería en Sistemas, séptimo semestre.', s1_t: 'Programación de Aplicaciones', s1: 'Diplomado, finalizado.',
  skills_h: 'Herramientas',
  st_back: 'Backend', st_front: 'Frontend', st_db: 'Bases de datos', st_tools: 'Flujo de trabajo',
  contact_h: 'Contacto', contact_p: '¿Tienes una pregunta, una idea o un proyecto en mente? Escríbeme un correo.',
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

// Resalta en el menú la sección visible
const links = [...document.querySelectorAll('.side nav a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => io.observe(s));

const i18n = {
  en: {
    'nav.github': 'GitHub',
    'nav.dockerhub': 'Docker Hub',
    'nav.nexus': 'NEXUS',
    'nav.getstarted': 'Get started',
    'hero.badge': 'Open source · MIT License · NEXUS Ecosystem',
    'hero.title': 'Docker updates.<br/><span class="accent">Always under control.</span>',
    'hero.sub': 'Detect when your Docker images have new versions available — using SHA256 digest comparison, not just tags. Notify, update or rollback with one click.',
    'hero.install': 'Quick install',
    'hero.cta': 'View on GitHub →',
    'hero.stat1': 'digest comparison',
    'hero.stat2': 'rollback support',
    'hero.stat3': 'license',
    'screen.placeholder': 'Add your screenshot here',
    'why.label': 'Why NEXUS Watcher',
    'why.title': 'Watchtower updates blindly.<br/>NEXUS Watcher is <span class="accent">precise</span>.',
    'why.desc': 'Watchtower checks tags — but if your image is tagged latest and the content changes, it won\'t know. NEXUS Watcher compares SHA256 digests directly against the registry. No false negatives. No surprises.',
    'compare.1': '✓ Digest-based — catches latest changes',
    'compare.2': '✓ Rollback to previous digest',
    'compare.3': '✓ Notify only or auto-update mode',
    'compare.4': '✓ Configurable interval from the UI',
    'features.label': 'Features',
    'features.title': 'Everything you need to keep<br/>your images up to date.',
    'f1.title': 'Digest-based detection',
    'f1.desc': 'Compares SHA256 local digest vs registry. Catches updates even when the tag stays the same — perfect for latest.',
    'f2.title': 'Two scan modes',
    'f2.desc': 'Notify only — detect and show in dashboard, you decide. Or auto-update — pull and recreate containers automatically.',
    'f3.title': 'Rollback support',
    'f3.desc': 'Saves the previous digest before updating. If something breaks, one click restores the previous version.',
    'f4.title': 'Configurable interval',
    'f4.desc': '1h, 3h, 6h, 12h or 24h — choose from the Settings tab. Applied live without restarting the container.',
    'f5.title': 'Telegram alerts',
    'f5.desc': 'Instant notification when an update is found or applied. Configure bot token and chat ID from the UI.',
    'f6.title': 'Full EN/ES i18n',
    'f6.desc': 'English and Spanish UI out of the box. Preference saved locally — switch with one click.',
    'f7.title': 'Authentication',
    'f7.desc': 'JWT login with configurable admin credentials. All API endpoints are protected.',
    'f8.title': 'Scan history',
    'f8.desc': 'Full log of every scan with results, updates found and errors. Know exactly what happened and when.',
    'f9.title': 'NEXUS Ecosystem ready',
    'f9.desc': 'Integrates with NEXUS dashboard and NEXUS Notify. Set NEXUS_URL and the ecosystem activates automatically.',
    'how.label': 'How it works',
    'how.title': 'Simple. Precise. Reliable.',
    'step1.title': 'List local images',
    'step1.desc': 'On startup and on schedule, Watcher lists all images via the Docker API.',
    'step2.title': 'Fetch registry digest',
    'step2.desc': 'Queries Docker Hub or GHCR for the current Docker-Content-Digest of each image.',
    'step3.title': 'Compare digests',
    'step3.desc': 'Compares local vs registry SHA256. If different — update available. No false positives.',
    'step4.title': 'Notify or update',
    'step4.desc': 'Sends a Telegram alert and shows the update in the dashboard. In auto mode, pulls and recreates the container.',
    'eco.title': 'Part of the NEXUS Ecosystem',
    'eco.desc': 'NEXUS Watcher works great standalone. But when combined with NEXUS, NEXUS Notify and NEXUS OS, it becomes part of a complete homelab management suite. <strong>Each tool works. Together, they think.</strong>',
    'eco.1': 'NEXUS OS — unified dashboard & SSO',
    'eco.2': 'NEXUS — Docker container manager',
    'eco.3': 'NEXUS Notify — unified alert routing',
    'eco.4': 'One env var activates full integration',
    'cta.title': 'Ready to stop missing updates?',
    'cta.desc': 'One command. All your Docker images, monitored.',
    'cta.github': 'View on GitHub →',
    'cta.hub': 'Docker Hub',
    'cta.nexus': 'NEXUS →',
    'footer.copy': '© 2026 alvaro_lab · MIT License',
  },
  es: {
    'nav.github': 'GitHub',
    'nav.dockerhub': 'Docker Hub',
    'nav.nexus': 'NEXUS',
    'nav.getstarted': 'Empezar',
    'hero.badge': 'Código abierto · Licencia MIT · Ecosistema NEXUS',
    'hero.title': 'Actualizaciones Docker.<br/><span class="accent">Siempre bajo control.</span>',
    'hero.sub': 'Detecta cuándo tus imágenes Docker tienen versiones nuevas disponibles — usando comparación de digest SHA256, no solo tags. Notifica, actualiza o revierte con un clic.',
    'hero.install': 'Instalación rápida',
    'hero.cta': 'Ver en GitHub →',
    'hero.stat1': 'comparación de digest',
    'hero.stat2': 'soporte de reversión',
    'hero.stat3': 'licencia',
    'screen.placeholder': 'Añade tu captura de pantalla aquí',
    'why.label': 'Por qué NEXUS Watcher',
    'why.title': 'Watchtower actualiza a ciegas.<br/>NEXUS Watcher es <span class="accent">preciso</span>.',
    'why.desc': 'Watchtower compara tags — pero si tu imagen tiene el tag latest y el contenido cambia, no lo detecta. NEXUS Watcher compara digests SHA256 directamente contra el registry. Sin falsos negativos. Sin sorpresas.',
    'compare.1': '✓ Por digest — detecta cambios en latest',
    'compare.2': '✓ Reversión al digest anterior',
    'compare.3': '✓ Solo notificar o actualización automática',
    'compare.4': '✓ Intervalo configurable desde la UI',
    'features.label': 'Características',
    'features.title': 'Todo lo que necesitas para mantener<br/>tus imágenes al día.',
    'f1.title': 'Detección por digest',
    'f1.desc': 'Compara el digest SHA256 local contra el registry. Detecta actualizaciones aunque el tag no cambie — ideal para latest.',
    'f2.title': 'Dos modos de escaneo',
    'f2.desc': 'Solo notificar — detecta y muestra en el panel, tú decides. O actualización automática — descarga y recrea los contenedores.',
    'f3.title': 'Soporte de reversión',
    'f3.desc': 'Guarda el digest anterior antes de actualizar. Si algo falla, un clic restaura la versión anterior.',
    'f4.title': 'Intervalo configurable',
    'f4.desc': '1h, 3h, 6h, 12h o 24h — elige desde la pestaña Ajustes. Se aplica en vivo sin reiniciar el contenedor.',
    'f5.title': 'Alertas por Telegram',
    'f5.desc': 'Notificación instantánea cuando se encuentra o aplica una actualización. Configura el bot desde la UI.',
    'f6.title': 'i18n EN/ES completo',
    'f6.desc': 'Interfaz en inglés y español de serie. Preferencia guardada localmente — cambia con un clic.',
    'f7.title': 'Autenticación',
    'f7.desc': 'Login JWT con credenciales de administrador configurables. Todos los endpoints de la API están protegidos.',
    'f8.title': 'Historial de escaneos',
    'f8.desc': 'Log completo de cada escaneo con resultados, actualizaciones encontradas y errores.',
    'f9.title': 'Listo para el Ecosistema NEXUS',
    'f9.desc': 'Se integra con el panel de NEXUS y NEXUS Notify. Pon NEXUS_URL y el ecosistema se activa automáticamente.',
    'how.label': 'Cómo funciona',
    'how.title': 'Simple. Preciso. Fiable.',
    'step1.title': 'Lista las imágenes locales',
    'step1.desc': 'Al arrancar y según el intervalo, Watcher lista todas las imágenes via la API de Docker.',
    'step2.title': 'Obtiene el digest del registry',
    'step2.desc': 'Consulta Docker Hub o GHCR para obtener el Docker-Content-Digest actual de cada imagen.',
    'step3.title': 'Compara los digests',
    'step3.desc': 'Compara local vs registry SHA256. Si son distintos — actualización disponible. Sin falsos positivos.',
    'step4.title': 'Notifica o actualiza',
    'step4.desc': 'Envía una alerta por Telegram y muestra la actualización en el panel. En modo auto, descarga y recrea el contenedor.',
    'eco.title': 'Parte del Ecosistema NEXUS',
    'eco.desc': 'NEXUS Watcher funciona genial solo. Pero combinado con NEXUS, NEXUS Notify y NEXUS OS, forma parte de una suite completa de gestión de homelab. <strong>Cada herramienta funciona sola. Juntas, piensan.</strong>',
    'eco.1': 'NEXUS OS — dashboard unificado y SSO',
    'eco.2': 'NEXUS — gestor de contenedores Docker',
    'eco.3': 'NEXUS Notify — enrutamiento unificado de alertas',
    'eco.4': 'Una variable de entorno activa la integración completa',
    'cta.title': '¿Listo para no perderte ninguna actualización?',
    'cta.desc': 'Un comando. Todas tus imágenes Docker, monitorizadas.',
    'cta.github': 'Ver en GitHub →',
    'cta.hub': 'Docker Hub',
    'cta.nexus': 'NEXUS →',
    'footer.copy': '© 2026 alvaro_lab · Licencia MIT',
  }
};

let currentLang = localStorage.getItem('lang') || 'en';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  document.getElementById('langBtn').textContent = lang === 'en' ? 'ES' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = i18n[lang][key];
    if (val) el.innerHTML = val;
  });
}

document.getElementById('langBtn').addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'es' : 'en');
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

document.getElementById('copyBtn').addEventListener('click', () => {
  navigator.clipboard.writeText('docker run -d -p 9091:3002 -v /var/run/docker.sock:/var/run/docker.sock afraguas1983/nexus-watcher').then(() => {
    const btn = document.getElementById('copyBtn');
    btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F0A500" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    setTimeout(() => {
      btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    }, 2000);
  });
});

applyLang(currentLang);

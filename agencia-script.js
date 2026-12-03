/* ============================================
   NOIR STUDIO — JAVASCRIPT
   Toda la lógica e interactividad de la página
   ============================================ */

/* ── CURSOR PERSONALIZADO ── */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width   = '18px';
    cursor.style.height  = '18px';
    cursor.style.opacity = '0.5';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width   = '8px';
    cursor.style.height  = '8px';
    cursor.style.opacity = '1';
  });
});

/* ── FONDO ANIMADO (partículas) ── */
if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
  particlesJS('particles-js', {
    particles: {
      number: { value: 55, density: { enable: true, value_area: 900 } },
      color: { value: ['#6b8f7a', '#4b6b59', '#f0ede8'] },
      shape: { type: 'circle' },
      opacity: {
        value: 0.35, random: true,
        anim: { enable: true, speed: 0.4, opacity_min: 0.08, sync: false }
      },
      size: { value: 2.4, random: true },
      line_linked: { enable: true, distance: 140, color: '#4b6b59', opacity: 0.18, width: 1 },
      move: { enable: true, speed: 0.55, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false }
    },
    interactivity: {
      detect_on: 'window',
      events: { onhover: { enable: false }, onclick: { enable: false }, resize: true }
    },
    retina_detect: true
  });
}

/* ── MENÚ MOBILE ── */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ── SCROLL REVEAL ── */
/* Cada elemento con clase "reveal" aparece al hacer scroll */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── TOAST (mensaje flotante) ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ── FORMULARIO DE COTIZACIÓN (Netlify Forms) ── */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    if (!String(formData.get('nombre') || '').trim() || !String(formData.get('contacto') || '').trim()) {
      showToast('⚠ Completa tu nombre y un WhatsApp o correo');
      return;
    }

    const btn = contactForm.querySelector('.cf-submit');
    btn.disabled = true;

    // Envío a Netlify (formato que Netlify recomienda para formularios sin archivos)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    })
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      showToast('✦ ¡Recibido! Te respondemos en menos de 24 horas hábiles');
      contactForm.reset();
    })
    .catch(error => {
      console.error('Error:', error);
      showToast('⚠ No se pudo enviar. Escríbenos por WhatsApp, por favor.');
    })
    .finally(() => { btn.disabled = false; });
  });
}


/* ── OFERTA DE NAVIDAD: contador y vuelta automática a precios normales ──
   La fecha de término está en index.html (window.OFERTA_FIN, dentro del <head>). */
const OFERTA_FIN = new Date(window.OFERTA_FIN || '2026-12-31T23:59:59-03:00');

function ofertaVigente() { return new Date() < OFERTA_FIN; }

function terminarOferta() {
  document.documentElement.classList.add('oferta-terminada');
  // Los precios vuelven a su valor normal (data-normal-price)
  document.querySelectorAll('.plan-price[data-normal-price]').forEach(el => {
    el.dataset.basePrice = el.dataset.normalPrice;
  });
}

function actualizarContador() {
  const resta = OFERTA_FIN - new Date();
  if (resta <= 0) {
    terminarOferta();
    try { applyCurrency(currentCurrency); } catch (e) { /* aún no carga: initSwitchers lo aplica */ }
    return false;
  }
  const dias = Math.floor(resta / 86400000);
  const horas = Math.floor((resta % 86400000) / 3600000);
  const min = Math.floor((resta % 3600000) / 60000);
  const dos = n => String(n).padStart(2, '0');

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('cdDias', dos(dias));
  set('cdHoras', dos(horas));
  set('cdMin', dos(min));
  set('promoDias', dias >= 2 ? `QUEDAN ${dias} DÍAS` : dias === 1 ? 'QUEDA 1 DÍA' : 'ÚLTIMO DÍA');
  return true;
}

if (!ofertaVigente()) {
  terminarOferta();
} else if (actualizarContador()) {
  const timerOferta = setInterval(() => { if (!actualizarContador()) clearInterval(timerOferta); }, 30000);
}


/* ════════════════════════════════════════════
   TRADUCCIONES (ES / EN / PT)
════════════════════════════════════════════ */
const translations = {
  es: {
    'nav.home': 'Inicio', 'nav.portfolio': 'Portafolio', 'nav.services': 'Servicios',
    'nav.contact': 'Contacto', 'nav.cta': 'Cotizar proyecto',
    'hero.tag': 'Agencia de diseño web · Santiago de Chile',
    'hero.title': 'Presencia digital<br><em>que no se</em><br><span class="hl">olvida.</span>',
    'hero.desc': 'Diseñamos y desarrollamos páginas web para negocios que se niegan a pasar desapercibidos. Estética refinada, código limpio y resultados concretos — entregados en días, no en meses.',
    'hero.btn': 'Ver nuestro trabajo →', 'hero.scroll': 'Scroll para explorar',
    'hero.stat1.l': 'Respuesta en menos de', 'hero.stat2.l': 'Profesional', 'hero.stat3.l': 'Soporte post-entrega',
    'porto.eyebrow': 'Nuestro trabajo', 'porto.title': 'Proyectos <em>Destacados</em>',
    'porto.sub': 'Soluciones digitales a medida que impulsan el crecimiento de marcas y empresas.',
    'porto1.cat': 'Inmobiliaria · Ventas',
    'porto1.desc': 'Vitrina digital premium para proyectos inmobiliarios y captura de prospectos.',
    'porto2.cat': 'Seguridad · Automatización',
    'porto2.desc': 'Sitio corporativo para empresa de seguridad, con cotizador de servicios y portafolio de proyectos.',
    'porto3.cat': 'Tienda online · Demo', 'porto3.title': 'Tienda TCG',
    'porto3.desc': 'Catálogo con filtros, carro de compras, ofertas, preventas y torneos. El pedido llega armado a WhatsApp.',
    'porto4.cat': 'Turismo · Demo', 'porto4.title': 'Cabañas Bosque Quieto',
    'porto4.desc': 'Calendario de disponibilidad, cotizador por temporada y reserva directa por WhatsApp, sin comisiones.',
    'proceso.eyebrow': 'Cómo trabajamos', 'proceso.title': 'Tu web en <em>4 pasos</em>',
    'proceso.sub': 'Un proceso claro y sin sorpresas, desde la idea hasta la publicación.',
    'proceso.s1.title': 'Brief', 'proceso.s1.desc': 'Conversamos sobre tu negocio, objetivos y estilo visual. Llenamos un formulario de cotización y te respondemos en menos de 24 horas.',
    'proceso.s2.title': 'Diseño', 'proceso.s2.desc': 'Creamos una propuesta visual basada en tu marca. Puedes pedir ajustes antes de que empecemos a programar.',
    'proceso.s3.title': 'Desarrollo', 'proceso.s3.desc': 'Programamos tu sitio con código limpio y optimizado. Te mostramos avances en tiempo real para que siempre sepas cómo va.',
    'proceso.s4.title': 'Entrega', 'proceso.s4.desc': 'Publicamos tu web con dominio y hosting configurados. Desde ese día tienes soporte y tu sitio ya está generando clientes.',
    'services.eyebrow': 'Lo que ofrecemos', 'services.title': 'Planes para cada <em>etapa</em>',
    'services.sub': 'Tres niveles diseñados para que tu negocio tenga exactamente lo que necesita, con soporte experto incluido.',
    'promo.bar': '🔥 Oferta especial: -50% en el Plan Esencial · Cupos limitados →',
    'plan1.name': 'Esencial', 'plan1.offer': '🔥 Oferta especial -50%', 'plan1.offer.note': 'Cupos limitados · Oferta por tiempo limitado', 'plan1.tagline': 'Presencia digital profesional de alto impacto y carga ultra rápida.',
    'plan1.f1': 'Diseño One-Page (Landing Page)', 'plan1.f2': 'Hasta 5 secciones de contenido',
    'plan1.f3': 'Optimización móvil perfecta', 'plan1.f4': 'Botón WhatsApp y Formulario',
    'plan1.delivery': 'Entrega en 5 días hábiles', 'plan1.btn': 'Solicitar plan',
    'plan2.name': 'Profesional', 'plan2.tag': 'Más popular',
    'plan2.tagline': 'Arquitectura multipágina para marcas que buscan autoridad y conversión.',
    'plan2.f0': 'Catálogo con carro y pedidos por WhatsApp', 'plan2.f1': 'Sitio Multipágina (Hasta 6 vistas)', 'plan2.f2': 'Animaciones y UI de lujo',
    'plan2.f3': 'Google Analytics integrado', 'plan2.f4': 'Formularios avanzados',
    'plan2.delivery': 'Entrega en 10-14 días hábiles', 'plan2.btn': 'Solicitar plan',
    'plan2.offer.note': 'Oferta -25% · Por tiempo limitado',
    'plan3.name': 'Premium', 'plan3.tagline': 'E-commerce avanzado o sistemas a medida con bases de datos.',
    'plan3.f1': 'E-commerce o Sistemas Supabase', 'plan3.f2': 'Pasarela de pagos (Webpay)',
    'plan3.f3': 'Gestión de inventario / Clientes', 'plan3.f4': 'Panel de administración privado',
    'plan3.delivery': 'Cotización según proyecto', 'plan3.btn': 'Cotizar ahora',
    'plan3.offer.note': 'Oferta -25% · Por tiempo limitado',
    'per.month': 'mes',
    'contact.eyebrow': 'Hablemos', 'contact.title': 'Inicia tu <em>proyecto</em>',
    'contact.sub': 'Cuéntanos tu idea y te enviamos una cotización en menos de 24 horas. Sin compromiso.',
    'faq.eyebrow': 'Despeja tus dudas', 'faq.title': 'Preguntas Frecuentes',
    'faq.q1': '¿Cuáles son las formas y tiempos de pago? <span class="flecha">▼</span>',
    'faq.a1': 'Trabajamos con un esquema de <strong>50% al inicio</strong> para reservar el proyecto y comenzar el diseño, y el <strong>50% restante al finalizar</strong>, justo antes de publicar tu web en vivo. Aceptamos transferencia bancaria.',
    'faq.q2': '¿Qué pasa si ya tengo comprado mi dominio (.cl o .com)? <span class="flecha">▼</span>',
    'faq.a2': '¡No hay problema! Podemos conectar tu dominio actual a nuestros servidores sin costo adicional.',
    'faq.q3': '¿Necesito entregarles todo el texto y las fotos? <span class="flecha">▼</span>',
    'faq.a3': 'Lo ideal es que nos entregues el material base de tu negocio. Sin embargo, si no tienes textos, te ayudamos a redactarlos con enfoque en ventas (Copywriting) y podemos usar imágenes de banco de uso libre en alta calidad para que tu web luzca impecable.',
    'faq.q4': '¿Cuánto cuesta una página web en Chile? <span class="flecha">▼</span>',
    'faq.a4': 'Depende del tipo de sitio. Nuestros planes tienen como precio base <strong>$180.000 CLP</strong> para una landing page, <strong>$300.000 CLP</strong> para un sitio multipágina con catálogo y pedidos por WhatsApp, y desde <strong>$800.000 CLP</strong> para un e-commerce con pago en línea o un sistema a medida. Te enviamos una cotización exacta en menos de 24 horas hábiles.',
    'faq.q5': '¿Cuánto se demoran en entregar mi página web? <span class="flecha">▼</span>',
    'faq.a5': 'Una landing page del Plan Esencial se entrega en <strong>5 días hábiles</strong>. Un sitio multipágina del Plan Profesional toma entre <strong>10 y 14 días hábiles</strong>. Los proyectos Premium (e-commerce o sistemas a medida) se planifican según su alcance.',
    'faq.q6': '¿Se encargan del hosting, el dominio y el certificado SSL? <span class="flecha">▼</span>',
    'faq.a6': 'Sí. Nos encargamos del hosting, los certificados SSL, la renovación de tu dominio .cl y el monitoreo del sitio, para que tu web esté siempre en línea y segura.',
    'faq.q7': '¿Trabajan con negocios fuera de Santiago? <span class="flecha">▼</span>',
    'faq.a7': 'Sí. Estamos en Santiago, pero trabajamos 100% online con negocios de todo Chile: la reunión inicial, los avances y la entrega se coordinan por WhatsApp, correo o videollamada.',
    'guarantee.eyebrow': 'Tranquilidad Garantizada',
    'guarantee.title': 'Tu web, siempre en línea y segura',
    'guarantee.desc': 'Todos nuestros sitios web operan sobre infraestructura de primer nivel. Nos encargamos del <strong>Hosting, los Certificados SSL, la renovación de tu Dominio .cl y el Monitoreo</strong> para que tú solo te preocupes de hacer crecer tu negocio.',
    'guarantee.btn': 'Agendar asesoría gratuita',
    'guarantee.sub': 'Conversemos por 15 min sobre lo que tu marca necesita.',
    'contact.loc.label': 'Ubicación', 'contact.loc.val': 'Santiago, Chile',
    'contact.email.label': 'Correo', 'contact.time.label': 'Tiempo de respuesta',
    'contact.time.val': 'Menos de 24 horas hábiles',
    'contact.wa': '📱 Escribir por WhatsApp', 'contact.submit': '✦ Enviar Proyecto',
    'footer.tagline': 'Diseño web que no se olvida · Santiago, Chile',
    'wa.message': 'Hola, me interesa cotizar una página web',
    'wa.message.plan1': 'Hola, me interesa el Plan Esencial',
    'wa.message.plan2': 'Hola, me interesa el Plan Profesional',
    'mail.plan3.subject': 'Cotización Plan Premium',
    'mail.plan3.body': 'Hola, me gustaría cotizar el Plan Premium.',
    'mobile.cta.wa': 'WhatsApp', 'mobile.cta.quote': 'Cotizar proyecto →',
    'form.label.empresa': 'Nombre del Negocio / Empresa *',
    'form.label.email': 'Correo de empresa (o contacto) *',
    'form.label.descripcion': '¿De qué se trata tu empresa o negocio? *',
    'form.label.dominio': '¿Posees dominio web? *',
    'form.label.redes': 'Redes sociales *',
    'form.label.objetivo': 'Objetivo principal de la web *',
    'form.label.presupuesto': 'Rango de presupuesto estimado *',
    'form.label.tiempo': 'Tiempo estimado de entrega *',
    'form.label.secciones': 'Cantidad de secciones/páginas *',
    'form.label.estilo': 'Tono o estilo visual *',
    'form.label.logo': 'Sube tu Logo (Opcional)',
    'form.label.referencias': 'Referencias y Funcionalidades *',
    'form.label.extra': '¿Algo más que agregar?',
    'form.ph.empresa': '¿Cómo se llama tu marca?',
    'form.ph.email': 'ventas@tumarca.cl',
    'form.ph.descripcion': 'Describe brevemente tu negocio...',
    'form.ph.redes': '@mi_marca',
    'form.ph.referencias': 'Links o funciones específicas...',
    'footer.copy': '© 2026 Noirstweb · Todos los derechos reservados',
  },
  en: {
    'nav.home': 'Home', 'nav.portfolio': 'Portfolio', 'nav.services': 'Services',
    'nav.contact': 'Contact', 'nav.cta': 'Get a Quote',
    'hero.tag': 'Web design agency · Santiago, Chile',
    'hero.title': 'Digital presence<br><em>that won\'t be</em><br><span class="hl">forgotten.</span>',
    'hero.desc': 'We design and develop websites for businesses that refuse to go unnoticed. Refined aesthetics, clean code and concrete results — delivered in days, not months.',
    'hero.btn': 'See our work →', 'hero.scroll': 'Scroll to explore',
    'hero.stat1.l': 'Response in less than', 'hero.stat2.l': 'Professional', 'hero.stat3.l': 'Post-launch support',
    'porto.eyebrow': 'Our work', 'porto.title': 'Featured <em>Projects</em>',
    'porto.sub': 'Custom digital solutions that drive growth for brands and businesses.',
    'porto1.cat': 'Real Estate · Sales',
    'porto1.desc': 'Premium digital showcase for real estate projects and lead capture.',
    'porto2.cat': 'Security · Automation',
    'porto2.desc': 'Corporate site for a security company, with a service quoting tool and project portfolio.',
    'porto3.cat': 'Online store · Demo', 'porto3.title': 'TCG Store',
    'porto3.desc': 'Filterable catalog, shopping cart, deals, pre-orders and tournaments. Orders arrive ready on WhatsApp.',
    'porto4.cat': 'Tourism · Demo', 'porto4.title': 'Bosque Quieto Cabins',
    'porto4.desc': 'Availability calendar, seasonal quote tool and direct booking via WhatsApp, commission-free.',
    'proceso.eyebrow': 'How we work', 'proceso.title': 'Your website in <em>4 steps</em>',
    'proceso.sub': 'A clear process with no surprises, from idea to launch.',
    'proceso.s1.title': 'Brief', 'proceso.s1.desc': 'We talk about your business, goals and visual style. Fill out a quote form and we get back to you in less than 24 hours.',
    'proceso.s2.title': 'Design', 'proceso.s2.desc': 'We create a visual proposal based on your brand. You can request adjustments before we start coding.',
    'proceso.s3.title': 'Development', 'proceso.s3.desc': 'We code your site with clean, optimized code. We show you progress in real time so you always know how it\'s going.',
    'proceso.s4.title': 'Launch', 'proceso.s4.desc': 'We publish your website with domain and hosting configured. From that day you have support and your site is already generating clients.',
    'services.eyebrow': 'What we offer', 'services.title': 'Plans for every <em>stage</em>',
    'services.sub': 'Three tiers designed so your business has exactly what it needs, with expert support included.',
    'promo.bar': '🔥 Special offer: -50% off the Essential Plan · Limited spots →',
    'plan1.name': 'Essential', 'plan1.offer': '🔥 Special deal -50%', 'plan1.offer.note': 'Limited spots · Limited-time offer', 'plan1.tagline': 'High-impact professional digital presence with ultra-fast loading.',
    'plan1.f1': 'One-Page Design (Landing Page)', 'plan1.f2': 'Up to 5 content sections',
    'plan1.f3': 'Perfect mobile optimization', 'plan1.f4': 'WhatsApp button and Form',
    'plan1.delivery': 'Delivery in 5 business days', 'plan1.btn': 'Get this plan',
    'plan2.name': 'Professional', 'plan2.tag': 'Most popular',
    'plan2.tagline': 'Multi-page architecture for brands seeking authority and conversion.',
    'plan2.f0': 'Catalog with cart and WhatsApp orders', 'plan2.f1': 'Multi-Page Site (Up to 6 views)', 'plan2.f2': 'Premium animations and UI',
    'plan2.f3': 'Google Analytics integrated', 'plan2.f4': 'Advanced forms',
    'plan2.delivery': 'Delivery in 10-14 business days', 'plan2.btn': 'Get this plan',
    'plan2.offer.note': '-25% offer · Limited time',
    'plan3.name': 'Premium', 'plan3.tagline': 'Advanced e-commerce or custom systems with databases.',
    'plan3.f1': 'E-commerce or Supabase Systems', 'plan3.f2': 'Payment gateway (Webpay)',
    'plan3.f3': 'Inventory / Client management', 'plan3.f4': 'Private admin panel',
    'plan3.delivery': 'Quote based on project', 'plan3.btn': 'Get a quote',
    'plan3.offer.note': '-25% offer · Limited time',
    'per.month': 'mo',
    'contact.eyebrow': 'Let\'s talk', 'contact.title': 'Start your <em>project</em>',
    'contact.sub': 'Tell us your idea and we\'ll send you a quote in less than 24 hours. No commitment.',
    'faq.eyebrow': 'Clear your doubts', 'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'What are the payment methods and timing? <span class="flecha">▼</span>',
    'faq.a1': 'We work with <strong>50% upfront</strong> to reserve the project and start the design, and the <strong>remaining 50% upon completion</strong>, just before publishing your live website. We accept bank transfers.',
    'faq.q2': 'What if I already have a domain (.cl or .com)? <span class="flecha">▼</span>',
    'faq.a2': 'No problem! We can connect your current domain to our servers at no extra cost.',
    'faq.q3': 'Do I need to provide all the text and photos? <span class="flecha">▼</span>',
    'faq.a3': 'Ideally you\'ll provide the base material for your business. However, if you don\'t have texts, we can help you write them with a sales focus (Copywriting) and use high-quality free stock images so your site looks impeccable.',
    'faq.q4': 'How much does a website cost in Chile? <span class="flecha">▼</span>',
    'faq.a4': 'It depends on the type of site. Our plans have a base price of <strong>$180,000 CLP</strong> for a landing page, <strong>$300,000 CLP</strong> for a multi-page site with a catalog and WhatsApp orders, and from <strong>$800,000 CLP</strong> for an e-commerce site with online payments or a custom system. We send you an exact quote within 24 business hours.',
    'faq.q5': 'How long does it take to deliver my website? <span class="flecha">▼</span>',
    'faq.a5': 'An Essential Plan landing page is delivered in <strong>5 business days</strong>. A Professional Plan multi-page site takes <strong>10 to 14 business days</strong>. Premium projects (e-commerce or custom systems) are scheduled according to their scope.',
    'faq.q6': 'Do you take care of hosting, the domain and the SSL certificate? <span class="flecha">▼</span>',
    'faq.a6': 'Yes. We take care of hosting, SSL certificates, your .cl domain renewal and site monitoring, so your website is always online and secure.',
    'faq.q7': 'Do you work with businesses outside Santiago? <span class="flecha">▼</span>',
    'faq.a7': 'Yes. We are based in Santiago, but we work 100% online with businesses all over Chile: the kickoff meeting, progress updates and delivery are coordinated by WhatsApp, email or video call.',
    'guarantee.eyebrow': 'Peace of Mind Guaranteed',
    'guarantee.title': 'Your website, always online and secure',
    'guarantee.desc': 'All our websites run on top-tier infrastructure. We handle <strong>Hosting, SSL Certificates, Domain renewal and Monitoring</strong> so you can focus on growing your business.',
    'guarantee.btn': 'Book a free consultation',
    'guarantee.sub': 'Let\'s chat for 15 min about what your brand needs.',
    'contact.loc.label': 'Location', 'contact.loc.val': 'Santiago, Chile',
    'contact.email.label': 'Email', 'contact.time.label': 'Response time',
    'contact.time.val': 'Less than 24 business hours',
    'contact.wa': '📱 Write on WhatsApp', 'contact.submit': '✦ Send Project',
    'footer.tagline': 'Web design that won\'t be forgotten · Santiago, Chile',
    'wa.message': 'Hello, I\'m interested in getting a quote for a website',
    'wa.message.plan1': 'Hello, I\'m interested in the Essential Plan',
    'wa.message.plan2': 'Hello, I\'m interested in the Professional Plan',
    'mail.plan3.subject': 'Premium Plan Quote Request',
    'mail.plan3.body': 'Hello, I would like a quote for the Premium Plan.',
    'mobile.cta.wa': 'WhatsApp', 'mobile.cta.quote': 'Get a quote →',
    'form.label.empresa': 'Business / Company Name *',
    'form.label.email': 'Business email (or contact) *',
    'form.label.descripcion': 'What is your business about? *',
    'form.label.dominio': 'Do you have a web domain? *',
    'form.label.redes': 'Social media *',
    'form.label.objetivo': 'Main goal of the website *',
    'form.label.presupuesto': 'Estimated budget range *',
    'form.label.tiempo': 'Estimated delivery time *',
    'form.label.secciones': 'Number of sections/pages *',
    'form.label.estilo': 'Visual tone or style *',
    'form.label.logo': 'Upload your Logo (Optional)',
    'form.label.referencias': 'References and Features *',
    'form.label.extra': 'Anything else to add?',
    'form.ph.empresa': 'What\'s your brand name?',
    'form.ph.email': 'sales@yourbrand.com',
    'form.ph.descripcion': 'Briefly describe your business...',
    'form.ph.redes': '@my_brand',
    'form.ph.referencias': 'Links or specific features...',
    'footer.copy': '© 2026 Noirstweb · All rights reserved',
  },
  pt: {
    'nav.home': 'Início', 'nav.portfolio': 'Portfólio', 'nav.services': 'Serviços',
    'nav.contact': 'Contato', 'nav.cta': 'Solicitar orçamento',
    'hero.tag': 'Agência de design web · Santiago, Chile',
    'hero.title': 'Presença digital<br><em>que não se</em><br><span class="hl">esquece.</span>',
    'hero.desc': 'Criamos e desenvolvemos sites para empresas que se recusam a passar despercebidas. Estética refinada, código limpo e resultados concretos — entregues em dias, não em meses.',
    'hero.btn': 'Ver nosso trabalho →', 'hero.scroll': 'Role para explorar',
    'hero.stat1.l': 'Resposta em menos de', 'hero.stat2.l': 'Profissional', 'hero.stat3.l': 'Suporte pós-entrega',
    'porto.eyebrow': 'Nosso trabalho', 'porto.title': 'Projetos <em>Destacados</em>',
    'porto.sub': 'Soluções digitais personalizadas que impulsionam o crescimento de marcas e empresas.',
    'porto1.cat': 'Imobiliária · Vendas',
    'porto1.desc': 'Vitrine digital premium para projetos imobiliários e captação de leads.',
    'porto2.cat': 'Segurança · Automação',
    'porto2.desc': 'Site corporativo para empresa de segurança, com cotador de serviços e portfólio de projetos.',
    'porto3.cat': 'Loja online · Demo', 'porto3.title': 'Loja TCG',
    'porto3.desc': 'Catálogo com filtros, carrinho, ofertas, pré-vendas e torneios. O pedido chega pronto no WhatsApp.',
    'porto4.cat': 'Turismo · Demo', 'porto4.title': 'Cabanas Bosque Quieto',
    'porto4.desc': 'Calendário de disponibilidade, cotação por temporada e reserva direta pelo WhatsApp, sem comissões.',
    'proceso.eyebrow': 'Como trabalhamos', 'proceso.title': 'Seu site em <em>4 etapas</em>',
    'proceso.sub': 'Um processo claro e sem surpresas, da ideia à publicação.',
    'proceso.s1.title': 'Briefing', 'proceso.s1.desc': 'Conversamos sobre seu negócio, objetivos e estilo visual. Preenchemos um formulário de orçamento e respondemos em menos de 24 horas.',
    'proceso.s2.title': 'Design', 'proceso.s2.desc': 'Criamos uma proposta visual baseada na sua marca. Você pode pedir ajustes antes de começarmos a programar.',
    'proceso.s3.title': 'Desenvolvimento', 'proceso.s3.desc': 'Programamos seu site com código limpo e otimizado. Mostramos o progresso em tempo real para que você sempre saiba como está indo.',
    'proceso.s4.title': 'Entrega', 'proceso.s4.desc': 'Publicamos seu site com domínio e hospedagem configurados. A partir desse dia você tem suporte e seu site já está gerando clientes.',
    'services.eyebrow': 'O que oferecemos', 'services.title': 'Planos para cada <em>etapa</em>',
    'services.sub': 'Três níveis projetados para que seu negócio tenha exatamente o que precisa, com suporte especializado incluído.',
    'promo.bar': '🔥 Oferta especial: -50% no Plano Essencial · Vagas limitadas →',
    'plan1.name': 'Essencial', 'plan1.offer': '🔥 Oferta especial -50%', 'plan1.offer.note': 'Vagas limitadas · Oferta por tempo limitado', 'plan1.tagline': 'Presença digital profissional de alto impacto e carregamento ultra rápido.',
    'plan1.f1': 'Design One-Page (Landing Page)', 'plan1.f2': 'Até 5 seções de conteúdo',
    'plan1.f3': 'Otimização móvel perfeita', 'plan1.f4': 'Botão WhatsApp e Formulário',
    'plan1.delivery': 'Entrega em 5 dias úteis', 'plan1.btn': 'Solicitar plano',
    'plan2.name': 'Profissional', 'plan2.tag': 'Mais popular',
    'plan2.tagline': 'Arquitetura multipáginas para marcas que buscam autoridade e conversão.',
    'plan2.f0': 'Catálogo com carrinho e pedidos pelo WhatsApp', 'plan2.f1': 'Site Multipáginas (Até 6 páginas)', 'plan2.f2': 'Animações e UI premium',
    'plan2.f3': 'Google Analytics integrado', 'plan2.f4': 'Formulários avançados',
    'plan2.delivery': 'Entrega em 10-14 dias úteis', 'plan2.btn': 'Solicitar plano',
    'plan2.offer.note': 'Oferta -25% · Por tempo limitado',
    'plan3.name': 'Premium', 'plan3.tagline': 'E-commerce avançado ou sistemas personalizados com banco de dados.',
    'plan3.f1': 'E-commerce ou Sistemas Supabase', 'plan3.f2': 'Gateway de pagamento (Webpay)',
    'plan3.f3': 'Gestão de estoque / Clientes', 'plan3.f4': 'Painel administrativo privado',
    'plan3.delivery': 'Orçamento conforme projeto', 'plan3.btn': 'Solicitar orçamento',
    'plan3.offer.note': 'Oferta -25% · Por tempo limitado',
    'per.month': 'mês',
    'contact.eyebrow': 'Vamos conversar', 'contact.title': 'Inicie seu <em>projeto</em>',
    'contact.sub': 'Conte-nos sua ideia e enviaremos um orçamento em menos de 24 horas. Sem compromisso.',
    'faq.eyebrow': 'Tire suas dúvidas', 'faq.title': 'Perguntas Frequentes',
    'faq.q1': 'Quais são as formas e prazos de pagamento? <span class="flecha">▼</span>',
    'faq.a1': 'Trabalhamos com <strong>50% no início</strong> para reservar o projeto e começar o design, e os <strong>50% restantes ao finalizar</strong>, antes de publicar seu site. Aceitamos transferência bancária.',
    'faq.q2': 'E se eu já tiver comprado meu domínio (.cl ou .com)? <span class="flecha">▼</span>',
    'faq.a2': 'Sem problema! Podemos conectar seu domínio atual aos nossos servidores sem custo adicional.',
    'faq.q3': 'Preciso fornecer todo o texto e as fotos? <span class="flecha">▼</span>',
    'faq.a3': 'O ideal é que você nos forneça o material base do seu negócio. Se não tiver textos, podemos ajudá-lo a redigi-los com foco em vendas (Copywriting) e usar imagens de banco de alta qualidade.',
    'faq.q4': 'Quanto custa um site no Chile? <span class="flecha">▼</span>',
    'faq.a4': 'Depende do tipo de site. Nossos planos têm preço base de <strong>$180.000 CLP</strong> para uma landing page, <strong>$300.000 CLP</strong> para um site multipágina com catálogo e pedidos por WhatsApp, e a partir de <strong>$800.000 CLP</strong> para um e-commerce com pagamento online ou um sistema sob medida. Enviamos um orçamento exato em menos de 24 horas úteis.',
    'faq.q5': 'Quanto tempo leva para entregar meu site? <span class="flecha">▼</span>',
    'faq.a5': 'Uma landing page do Plano Essencial é entregue em <strong>5 dias úteis</strong>. Um site multipágina do Plano Profissional leva de <strong>10 a 14 dias úteis</strong>. Os projetos Premium (e-commerce ou sistemas sob medida) são planejados conforme o escopo.',
    'faq.q6': 'Vocês cuidam da hospedagem, do domínio e do certificado SSL? <span class="flecha">▼</span>',
    'faq.a6': 'Sim. Cuidamos da hospedagem, dos certificados SSL, da renovação do seu domínio .cl e do monitoramento do site, para que ele esteja sempre no ar e seguro.',
    'faq.q7': 'Vocês trabalham com negócios fora de Santiago? <span class="flecha">▼</span>',
    'faq.a7': 'Sim. Estamos em Santiago, mas trabalhamos 100% online com negócios de todo o Chile: a reunião inicial, os avanços e a entrega são coordenados por WhatsApp, e-mail ou videochamada.',
    'guarantee.eyebrow': 'Tranquilidade Garantida',
    'guarantee.title': 'Seu site, sempre online e seguro',
    'guarantee.desc': 'Todos os nossos sites operam sobre infraestrutura de primeiro nível. Cuidamos da <strong>Hospedagem, Certificados SSL, renovação do Domínio e Monitoramento</strong> para que você se preocupe apenas em fazer seu negócio crescer.',
    'guarantee.btn': 'Agendar consultoria gratuita',
    'guarantee.sub': 'Conversemos por 15 min sobre o que sua marca precisa.',
    'contact.loc.label': 'Localização', 'contact.loc.val': 'Santiago, Chile',
    'contact.email.label': 'E-mail', 'contact.time.label': 'Tempo de resposta',
    'contact.time.val': 'Menos de 24 horas úteis',
    'contact.wa': '📱 Escrever no WhatsApp', 'contact.submit': '✦ Enviar Projeto',
    'footer.tagline': 'Design web que não se esquece · Santiago, Chile',
    'wa.message': 'Olá, tenho interesse em solicitar um orçamento para um site',
    'wa.message.plan1': 'Olá, tenho interesse no Plano Essencial',
    'wa.message.plan2': 'Olá, tenho interesse no Plano Profissional',
    'mail.plan3.subject': 'Orçamento Plano Premium',
    'mail.plan3.body': 'Olá, gostaria de um orçamento para o Plano Premium.',
    'mobile.cta.wa': 'WhatsApp', 'mobile.cta.quote': 'Solicitar orçamento →',
    'form.label.empresa': 'Nome do Negócio / Empresa *',
    'form.label.email': 'E-mail da empresa (ou contato) *',
    'form.label.descripcion': 'Do que se trata sua empresa ou negócio? *',
    'form.label.dominio': 'Você tem domínio web? *',
    'form.label.redes': 'Redes sociais *',
    'form.label.objetivo': 'Objetivo principal do site *',
    'form.label.presupuesto': 'Faixa de orçamento estimada *',
    'form.label.tiempo': 'Prazo de entrega estimado *',
    'form.label.secciones': 'Quantidade de seções/páginas *',
    'form.label.estilo': 'Tom ou estilo visual *',
    'form.label.logo': 'Envie seu Logo (Opcional)',
    'form.label.referencias': 'Referências e Funcionalidades *',
    'form.label.extra': 'Alguma coisa mais a acrescentar?',
    'form.ph.empresa': 'Como se chama sua marca?',
    'form.ph.email': 'vendas@suamarca.com.br',
    'form.ph.descripcion': 'Descreva brevemente seu negócio...',
    'form.ph.redes': '@minha_marca',
    'form.ph.referencias': 'Links ou funcionalidades específicas...',
    'footer.copy': '© 2026 Noirstweb · Todos os direitos reservados',
  }
};

/* ── TEXTOS DIC 2026 ──
   Reemplazan o agregan textos sobre las traducciones de arriba.
   Si cambias un texto en index.html, cámbialo también aquí (al menos en "es"),
   porque al cargar la página el script aplica estos textos encima del HTML. */
Object.assign(translations.es, {
  'nav.systems': 'Sistemas', 'nav.services': 'Planes',
  'promo.bar.long': '🎄 <strong>Oferta de Navidad:</strong> hasta 50% de descuento en todos los planes · válida hasta el 31 de diciembre',
  'promo.bar.short': '🎄 <strong>Navidad:</strong> hasta 50% dcto. · hasta el 31 dic',
  'hero.desc': 'Páginas web y <strong>sistemas de gestión</strong> para negocios que quieren vender más y ordenarse. Diseño refinado, código limpio, listos en días — no en meses.',
  'hero.btn2': 'Ver planes de Navidad', 'hero.btn2.normal': 'Ver planes',
  'hero.stat1.l': 'Entrega desde <br>(plan Esencial)', 'hero.stat2.l': 'Respuesta a tu <br>cotización', 'hero.stat3.l': 'Soporte incluido <br>post-entrega',
  'porto1.d1': '1 semana de entrega', 'porto1.d2': 'Captación de prospectos', 'porto1.d3': '100% adaptado a móvil',
  'porto2.d1': '1 semana de entrega', 'porto2.d2': 'Cotizador en línea', 'porto2.d3': 'Portafolio de proyectos',
  'sys.eyebrow': 'Más que una página',
  'sys.title': 'Sistemas a medida para <em class="em-sage">ordenar tu negocio</em>',
  'sys.sub': 'Tu web puede ser también tu oficina: un panel privado donde ves tus pedidos, tu stock y tus clientes, sin planillas sueltas ni mensajes perdidos.',
  'sys.b1.title': 'Panel de administración', 'sys.b1.desc': 'Tú y tu equipo entran con usuario y contraseña. Cada uno ve lo que le corresponde.',
  'sys.b2.title': 'Inventario y pedidos', 'sys.b2.desc': 'Carga tu stock desde Excel, revisa los cambios antes de guardarlos y sigue cada pedido hasta la entrega.',
  'sys.b3.title': 'Clientes e interesados', 'sys.b3.desc': 'Ficha de cada cliente, de dónde llegó, qué compró y cuál es el próximo paso.',
  'sys.r1': 'Corredoras de propiedades', 'sys.r2': 'Tiendas online', 'sys.r3': 'Cabañas y turismo', 'sys.r4': 'Empresas de servicios',
  'sys.win2': 'Carga de inventario',
  'services.eyebrow.xmas': 'Planes · Oferta de Navidad',
  'services.title.xmas': 'Empieza 2027 con <em class="em-sage">tu web lista</em>',
  'services.sub.xmas': 'Contrata antes del 31 de diciembre y congela el precio de Navidad. Desde el 1 de enero vuelven los precios normales.',
  'countdown.title': '🎄 La oferta termina en', 'countdown.days': 'Días', 'countdown.hours': 'Horas', 'countdown.min': 'Min',
  'countdown.note': 'Válida hasta el 31/12/2026 a las 23:59',
  'plan.offer.note': 'Precio de Navidad · hasta el 31 dic',
  'plan1.tagline': 'Presencia profesional de alto impacto y carga ultra rápida.',
  'plan1.f1': 'Página única (landing) de hasta 5 secciones', 'plan1.f3': 'Optimización móvil', 'plan1.f4': 'Botón WhatsApp y formulario',
  'plan2.tag': 'Recomendado', 'plan2.tagline': 'Sitio multipágina para marcas que buscan autoridad y ventas.',
  'plan2.f1': 'Hasta 6 páginas', 'plan2.f0': 'Catálogo con carro y pedidos por WhatsApp',
  'plan2.f2': 'Animaciones y diseño premium', 'plan2.f3': 'Google Analytics y formularios avanzados',
  'plan3.tagline': 'Tienda online o sistema a medida con panel privado.',
  'plan3.from.old': 'desde', 'plan3.from': '· desde',
  'plan3.f1': 'E-commerce con pago en línea (Webpay / Mercado Pago)', 'plan3.f4': 'Panel de administración privado', 'plan3.f3': 'Inventario, pedidos y clientes',
  'plans.note': 'Hosting, SSL y dominio .cl configurados en todos los planes · Pago en cuotas: 50% al inicio y 50% en la entrega; en proyectos Premium, por etapas de avance.',
  'faq.a1': 'En los planes Esencial y Profesional trabajamos con <strong>50% al inicio</strong> para reservar el proyecto y <strong>50% al finalizar</strong>, antes de publicar. En proyectos Premium (tiendas online y sistemas) el pago se divide <strong>por etapas</strong>, según los avances que definimos juntos al cotizar. Aceptamos transferencia bancaria.',
  'contact.title': 'Inicia tu <em class="em-sage">proyecto</em>',
  'contact.sub': 'Cuéntanos en dos líneas qué necesitas. Te respondemos en menos de 24 horas con una propuesta, sin compromiso.',
  'about.role': 'Fundador · Desarrollador',
  'about.text': 'Diseño y programo cada proyecto personalmente. Hablas directo conmigo, sin intermediarios, desde la primera reunión hasta la entrega.',
  'contact.wa.link': '¿Prefieres WhatsApp? Escríbenos directo →', 'contact.mail': 'O escríbenos a',
  'form.title': 'Cotiza en 1 minuto', 'form.sub': 'Solo lo esencial. Los detalles los vemos juntos después.',
  'form.label.nombre': 'Tu nombre o el de tu negocio', 'form.ph.nombre': 'Ej: Corredora Andes',
  'form.label.contacto': 'WhatsApp o correo', 'form.ph.contacto': '+56 9 ...',
  'form.label.necesidad': '¿Qué necesitas?',
  'form.chip1': 'Página web', 'form.chip2': 'Tienda online', 'form.chip3': 'Sistema / panel', 'form.chip4': 'Aún no sé',
  'form.label.mensaje': 'Cuéntanos brevemente (opcional)',
  'form.ph.mensaje': 'Vendo departamentos en Ñuñoa y quiero que los interesados me lleguen ordenados...',
  'contact.submit': '✦ Enviar y recibir cotización', 'form.note': 'Respuesta en menos de 24 horas hábiles',
});

Object.assign(translations.en, {
  'nav.systems': 'Systems', 'nav.services': 'Plans',
  'promo.bar.long': '🎄 <strong>Christmas offer:</strong> up to 50% off all plans · valid until December 31',
  'promo.bar.short': '🎄 <strong>Christmas:</strong> up to 50% off · until Dec 31',
  'hero.desc': 'Websites and <strong>management systems</strong> for businesses that want to sell more and get organized. Refined design, clean code, ready in days — not months.',
  'hero.btn2': 'See Christmas plans', 'hero.btn2.normal': 'See plans',
  'hero.stat1.l': 'Delivery from <br>(Essential plan)', 'hero.stat2.l': 'Reply to your <br>quote request', 'hero.stat3.l': 'Support included <br>after delivery',
  'porto1.d1': '1-week delivery', 'porto1.d2': 'Lead capture', 'porto1.d3': '100% mobile-ready',
  'porto2.d1': '1-week delivery', 'porto2.d2': 'Online quote tool', 'porto2.d3': 'Project portfolio',
  'sys.eyebrow': 'More than a website',
  'sys.title': 'Custom systems to <em class="em-sage">organize your business</em>',
  'sys.sub': 'Your website can also be your office: a private dashboard where you see your orders, stock and customers, with no scattered spreadsheets or lost messages.',
  'sys.b1.title': 'Admin dashboard', 'sys.b1.desc': 'You and your team log in with a username and password. Everyone sees what they need.',
  'sys.b2.title': 'Inventory and orders', 'sys.b2.desc': 'Upload your stock from Excel, review changes before saving them and track every order until delivery.',
  'sys.b3.title': 'Customers and leads', 'sys.b3.desc': 'A profile for each customer: where they came from, what they bought and what the next step is.',
  'sys.r1': 'Real estate agencies', 'sys.r2': 'Online stores', 'sys.r3': 'Cabins and tourism', 'sys.r4': 'Service companies',
  'sys.win2': 'Inventory upload',
  'services.eyebrow.xmas': 'Plans · Christmas offer',
  'services.title.xmas': 'Start 2027 with <em class="em-sage">your website ready</em>',
  'services.sub.xmas': 'Sign up before December 31 and lock in the Christmas price. Regular prices return on January 1.',
  'countdown.title': '🎄 The offer ends in', 'countdown.days': 'Days', 'countdown.hours': 'Hours', 'countdown.min': 'Min',
  'countdown.note': 'Valid until 12/31/2026 at 11:59 pm (Chile time)',
  'plan.offer.note': 'Christmas price · until Dec 31',
  'plan1.tagline': 'High-impact professional presence with ultra-fast loading.',
  'plan1.f1': 'Single page (landing) with up to 5 sections', 'plan1.f3': 'Mobile optimization', 'plan1.f4': 'WhatsApp button and form',
  'plan2.tag': 'Recommended', 'plan2.tagline': 'Multi-page site for brands seeking authority and sales.',
  'plan2.f1': 'Up to 6 pages', 'plan2.f0': 'Catalog with cart and WhatsApp orders',
  'plan2.f2': 'Animations and premium design', 'plan2.f3': 'Google Analytics and advanced forms',
  'plan3.tagline': 'Online store or custom system with a private dashboard.',
  'plan3.from.old': 'from', 'plan3.from': '· from',
  'plan3.f1': 'E-commerce with online payments (Webpay / Mercado Pago)', 'plan3.f4': 'Private admin dashboard', 'plan3.f3': 'Inventory, orders and customers',
  'plans.note': 'Hosting, SSL and .cl domain set up in every plan · Pay in installments: 50% upfront and 50% on delivery; Premium projects are paid in stages.',
  'faq.a1': 'For the Essential and Professional plans we work with <strong>50% upfront</strong> to book the project and <strong>50% on completion</strong>, before going live. Premium projects (online stores and systems) are paid <strong>in stages</strong>, based on milestones we agree on when quoting. We accept bank transfer.',
  'contact.title': 'Start your <em class="em-sage">project</em>',
  'contact.sub': 'Tell us in two lines what you need. We reply within 24 hours with a proposal, no strings attached.',
  'about.role': 'Founder · Developer',
  'about.text': 'I design and code every project myself. You talk directly to me, with no middlemen, from the first meeting to delivery.',
  'contact.wa.link': 'Prefer WhatsApp? Message us directly →', 'contact.mail': 'Or email us at',
  'form.title': 'Get a quote in 1 minute', 'form.sub': 'Just the essentials. We go over the details together later.',
  'form.label.nombre': 'Your name or business name', 'form.ph.nombre': 'E.g. Andes Realty',
  'form.label.contacto': 'WhatsApp or email', 'form.ph.contacto': '+56 9 ...',
  'form.label.necesidad': 'What do you need?',
  'form.chip1': 'Website', 'form.chip2': 'Online store', 'form.chip3': 'System / dashboard', 'form.chip4': 'Not sure yet',
  'form.label.mensaje': 'Tell us briefly (optional)',
  'form.ph.mensaje': 'I sell apartments in Ñuñoa and want my leads to reach me organized...',
  'contact.submit': '✦ Send and get a quote', 'form.note': 'Reply within 24 business hours',
});

Object.assign(translations.pt, {
  'nav.systems': 'Sistemas', 'nav.services': 'Planos',
  'promo.bar.long': '🎄 <strong>Oferta de Natal:</strong> até 50% de desconto em todos os planos · válida até 31 de dezembro',
  'promo.bar.short': '🎄 <strong>Natal:</strong> até 50% off · até 31 dez',
  'hero.desc': 'Sites e <strong>sistemas de gestão</strong> para negócios que querem vender mais e se organizar. Design refinado, código limpo, prontos em dias — não em meses.',
  'hero.btn2': 'Ver planos de Natal', 'hero.btn2.normal': 'Ver planos',
  'hero.stat1.l': 'Entrega a partir de <br>(plano Essencial)', 'hero.stat2.l': 'Resposta ao seu <br>orçamento', 'hero.stat3.l': 'Suporte incluído <br>pós-entrega',
  'porto1.d1': 'Entrega em 1 semana', 'porto1.d2': 'Captação de clientes', 'porto1.d3': '100% adaptado ao celular',
  'porto2.d1': 'Entrega em 1 semana', 'porto2.d2': 'Orçamento online', 'porto2.d3': 'Portfólio de projetos',
  'sys.eyebrow': 'Mais que um site',
  'sys.title': 'Sistemas sob medida para <em class="em-sage">organizar seu negócio</em>',
  'sys.sub': 'Seu site também pode ser seu escritório: um painel privado onde você vê pedidos, estoque e clientes, sem planilhas soltas nem mensagens perdidas.',
  'sys.b1.title': 'Painel de administração', 'sys.b1.desc': 'Você e sua equipe entram com usuário e senha. Cada um vê o que lhe corresponde.',
  'sys.b2.title': 'Estoque e pedidos', 'sys.b2.desc': 'Carregue seu estoque do Excel, revise as mudanças antes de salvar e acompanhe cada pedido até a entrega.',
  'sys.b3.title': 'Clientes e interessados', 'sys.b3.desc': 'Ficha de cada cliente: de onde veio, o que comprou e qual é o próximo passo.',
  'sys.r1': 'Imobiliárias', 'sys.r2': 'Lojas online', 'sys.r3': 'Cabanas e turismo', 'sys.r4': 'Empresas de serviços',
  'sys.win2': 'Carga de estoque',
  'services.eyebrow.xmas': 'Planos · Oferta de Natal',
  'services.title.xmas': 'Comece 2027 com <em class="em-sage">seu site pronto</em>',
  'services.sub.xmas': 'Contrate antes de 31 de dezembro e garanta o preço de Natal. A partir de 1º de janeiro voltam os preços normais.',
  'countdown.title': '🎄 A oferta termina em', 'countdown.days': 'Dias', 'countdown.hours': 'Horas', 'countdown.min': 'Min',
  'countdown.note': 'Válida até 31/12/2026 às 23:59 (horário do Chile)',
  'plan.offer.note': 'Preço de Natal · até 31 dez',
  'plan1.tagline': 'Presença profissional de alto impacto e carregamento ultrarrápido.',
  'plan1.f1': 'Página única (landing) com até 5 seções', 'plan1.f3': 'Otimização para celular', 'plan1.f4': 'Botão WhatsApp e formulário',
  'plan2.tag': 'Recomendado', 'plan2.tagline': 'Site multipágina para marcas que buscam autoridade e vendas.',
  'plan2.f1': 'Até 6 páginas', 'plan2.f0': 'Catálogo com carrinho e pedidos por WhatsApp',
  'plan2.f2': 'Animações e design premium', 'plan2.f3': 'Google Analytics e formulários avançados',
  'plan3.tagline': 'Loja online ou sistema sob medida com painel privado.',
  'plan3.from.old': 'a partir de', 'plan3.from': '· a partir de',
  'plan3.f1': 'E-commerce com pagamento online (Webpay / Mercado Pago)', 'plan3.f4': 'Painel de administração privado', 'plan3.f3': 'Estoque, pedidos e clientes',
  'plans.note': 'Hospedagem, SSL e domínio .cl configurados em todos os planos · Pagamento em parcelas: 50% no início e 50% na entrega; projetos Premium, por etapas.',
  'faq.a1': 'Nos planos Essencial e Profissional trabalhamos com <strong>50% no início</strong> para reservar o projeto e <strong>50% ao final</strong>, antes de publicar. Em projetos Premium (lojas online e sistemas) o pagamento é dividido <strong>por etapas</strong>, conforme os avanços que definimos juntos no orçamento. Aceitamos transferência bancária.',
  'contact.title': 'Inicie seu <em class="em-sage">projeto</em>',
  'contact.sub': 'Conte em duas linhas o que você precisa. Respondemos em menos de 24 horas com uma proposta, sem compromisso.',
  'about.role': 'Fundador · Desenvolvedor',
  'about.text': 'Eu desenho e programo cada projeto pessoalmente. Você fala direto comigo, sem intermediários, da primeira reunião até a entrega.',
  'contact.wa.link': 'Prefere WhatsApp? Fale direto conosco →', 'contact.mail': 'Ou escreva para',
  'form.title': 'Orçamento em 1 minuto', 'form.sub': 'Só o essencial. Os detalhes vemos juntos depois.',
  'form.label.nombre': 'Seu nome ou do seu negócio', 'form.ph.nombre': 'Ex: Imobiliária Andes',
  'form.label.contacto': 'WhatsApp ou e-mail', 'form.ph.contacto': '+56 9 ...',
  'form.label.necesidad': 'Do que você precisa?',
  'form.chip1': 'Site', 'form.chip2': 'Loja online', 'form.chip3': 'Sistema / painel', 'form.chip4': 'Ainda não sei',
  'form.label.mensaje': 'Conte brevemente (opcional)',
  'form.ph.mensaje': 'Vendo apartamentos em Ñuñoa e quero que os interessados cheguem organizados...',
  'contact.submit': '✦ Enviar e receber orçamento', 'form.note': 'Resposta em menos de 24 horas úteis',
});


/* ════════════════════════════════════════════
   DIVISAS
════════════════════════════════════════════ */
const currencies = {
  CLP: { clpRate: 1,       prefix: '$',   suffix: ' CLP', decimals: 0 },
  USD: { clpRate: 950,     prefix: '$',   suffix: ' USD', decimals: 0 },
  EUR: { clpRate: 1050,    prefix: '€',   suffix: '',     decimals: 0 },
  BRL: { clpRate: 180,     prefix: 'R$',  suffix: '',     decimals: 0 },
  MXN: { clpRate: 47,      prefix: 'MX$', suffix: '',     decimals: 0 },
  ARS: { clpRate: 0.86,    prefix: 'AR$', suffix: '',     decimals: 0 },
};

/* Idiomas y moneda: ocultos por ahora. Para volver a activarlos, pon true aquí
   y quita class="sin-idiomas" del <html> en index.html. */
const MOSTRAR_IDIOMAS_Y_MONEDA = false;

let currentLang = MOSTRAR_IDIOMAS_Y_MONEDA ? (localStorage.getItem('noirst_lang') || 'es') : 'es';
let currentCurrency = MOSTRAR_IDIOMAS_Y_MONEDA ? (localStorage.getItem('noirst_currency') || 'CLP') : 'CLP';

function smartRound(n) {
  if (n < 500)      return Math.round(n / 10) * 10;
  if (n < 2000)     return Math.round(n / 50) * 50;
  if (n < 10000)    return Math.round(n / 100) * 100;
  if (n < 100000)   return Math.round(n / 1000) * 1000;
  if (n < 1000000)  return Math.round(n / 10000) * 10000;
  return Math.round(n / 50000) * 50000;
}

function formatPrice(clpAmount, currencyCode) {
  const curr = currencies[currencyCode];
  const raw = clpAmount / curr.clpRate;
  const converted = currencyCode === 'CLP' ? Math.round(raw) : smartRound(raw);
  const formatted = converted.toLocaleString(currencyCode === 'CLP' ? 'es-CL' : 'en-US');
  return curr.prefix + formatted + curr.suffix;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('noirst_lang', lang);
  const dict = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  document.querySelectorAll('.wa-link').forEach(a => {
    const key = a.dataset.waMsg && dict[a.dataset.waMsg] !== undefined ? a.dataset.waMsg : 'wa.message';
    const waMsg = encodeURIComponent(dict[key] || '');
    a.href = `https://wa.me/56964698437?text=${waMsg}`;
  });

  document.querySelectorAll('.mail-link').forEach(a => {
    const subjKey = a.dataset.mailSubject;
    const bodyKey = a.dataset.mailBody;
    if (subjKey && bodyKey && dict[subjKey] !== undefined && dict[bodyKey] !== undefined) {
      const subject = encodeURIComponent(dict[subjKey]);
      const body = encodeURIComponent(dict[bodyKey]);
      a.href = `mailto:contacto@noirstweb.com?subject=${subject}&body=${body}`;
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function applyCurrency(code) {
  currentCurrency = code;
  localStorage.setItem('noirst_currency', code);
  const curr = currencies[code];

  document.querySelectorAll('[data-base-price]').forEach(el => {
    const base = parseInt(el.dataset.basePrice);
    const hasPlus = el.dataset.plus === 'true';
    const priceText = formatPrice(base, code);
    const currSpan = el.querySelector('[data-i18n-currency]');
    el.childNodes[0].textContent = priceText + (hasPlus ? '+ ' : ' ');
    if (currSpan) currSpan.textContent = '';
  });

  document.querySelectorAll('[data-i18n-currency]').forEach(el => {
    el.textContent = '';
  });
}

function syncCurrencySelects(value) {
  document.querySelectorAll('#currencySelect, #currencySelectMobile').forEach(s => s.value = value);
}

function initSwitchers() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll('#currencySelect, #currencySelectMobile').forEach(sel => {
    sel.value = currentCurrency;
    sel.addEventListener('change', () => {
      applyCurrency(sel.value);
      syncCurrencySelects(sel.value);
    });
  });

  applyLanguage(currentLang);
  applyCurrency(currentCurrency);
}

document.addEventListener('DOMContentLoaded', initSwitchers);

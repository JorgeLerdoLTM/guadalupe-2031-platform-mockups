/* ============================================
   GUADALUPE 2031 - Main JavaScript
   ============================================ */

// === Language Data ===
const translations = {
  en: {
    'hero.year': 'Journey to the Fifth Centenary',
    'hero.subtitle': 'The digital platform that will connect millions of faithful on the journey to the fifth centenary of the apparitions.',
    'hero.cta': 'Discover the Platform',
    'vision.label': 'The Ecosystem',
    'vision.title': 'Three Pillars, One Mission',
    'vision.subtitle': 'An integral ecosystem where the film generates visibility, the platform facilitates participation, and the community expands impact.',
    'pillar.film.title': 'Film Production',
    'pillar.film.desc': '"La Tilma": an epic international superproduction with 13 Oscar nominations on the team.',
    'pillar.platform.title': 'Digital Platform',
    'pillar.platform.desc': 'Technological infrastructure for global spiritual mobilization. 8 modules designed for millions of users.',
    'pillar.community.title': 'Global Community',
    'pillar.community.desc': 'An international network that transforms the film into a permanent cultural and spiritual movement towards 2031.',
    'counter.catholics': 'Catholics worldwide',
    'counter.anniversary': 'Years of the event',
    'counter.modules': 'Platform modules',
    'vision.quote': 'The synergy between these elements creates a virtuous cycle where the film generates visibility, the platform facilitates participation, and the community expands impact.',
    'consag.label': 'Module 01',
    'consag.title': 'Consecration System',
    'consag.subtitle': 'The gateway to the movement. A spiritual and technological flow designed to accompany each person.',
    'wizard.step1': 'Registration',
    'wizard.step2': 'Prayer',
    'wizard.step3': 'Certificate',
    'wizard.p1.title': 'Join the consecration movement',
    'wizard.p1.name': 'Full name',
    'wizard.p1.email': 'Email address',
    'wizard.p1.country': 'Country',
    'wizard.p1.city': 'City',
    'wizard.p1.btn': 'Continue →',
    'wizard.p2.title': 'Consecration Prayer',
    'wizard.p2.prayer': '"Holy Mary of Guadalupe, our Mother, we consecrate our home, our family and our heart to you. Make our house a sacred home where your Son Jesus Christ dwells..."',
    'wizard.p2.download': '⬇ Download Image',
    'wizard.p2.audio': '🔊 Listen',
    'wizard.p2.btn': 'I have made my consecration →',
    'wizard.p3.cert': 'Consecration Certificate',
    'wizard.p3.date': 'Consecrated on April 10, 2026',
    'wizard.p3.number': 'Consecration #127,544',
    'wizard.p3.share': 'Share',
    'wizard.p3.download_cert': 'Download PDF',
    'consag.feat.label': '3-Step Flow',
    'consag.feat.title': 'From visitor to movement member in minutes',
    'consag.feat.desc': 'A simple and meaningful process that transforms spiritual intention into active participation within the global community.',
    'consag.feat.f1': 'Registration with strict geo-privacy at city level',
    'consag.feat.f2': 'Free download of official image and prayer',
    'consag.feat.f3': 'Personalized digital certificate with unique number',
    'consag.feat.f4': 'Viral engine: sharing generates new consecrations',
    'map.label': 'Module 02',
    'map.title': 'Live Global Map',
    'map.subtitle': 'Interactive visualization of the movement\'s growth in real time. Each point of light represents a consecrated family.',
    'map.usa': 'United States',
    'map.spain': 'Spain',
    'map.countries': 'Countries',
    'impact.label': 'Module 03',
    'impact.title': 'Global Impact Dashboard',
    'impact.subtitle': 'Public dashboard with real-time metrics. Total transparency and accountability to the community.',
    'dash.consag': 'Consecrations',
    'dash.volunteers': 'Volunteers',
    'dash.countries': 'Countries',
    'dash.raised': 'Raised',
    'dash.month': 'this month',
    'dash.new': 'new',
    'dash.growth': 'Monthly Growth',
    'dash.byregion': 'By Region',
    'dash.transparency': 'Financial Transparency',
    'dash.production': 'Production',
    'dash.platform': 'Platform',
    'dash.community_label': 'Community',
    'dash.operations': 'Operations',
    'donate.label': 'Module 04',
    'donate.title': 'Crowdfunding & Donations',
    'donate.desc': 'Community funding system with total transparency. Every contribution brings the world closer to the message of Guadalupe.',
    'donate.f1': 'International payment gateways via Stripe',
    'donate.f2': 'Specific campaigns with transparent goals',
    'donate.f3': 'Automatic receipts and tax deductibility',
    'donate.campaign.label': 'Active Campaign',
    'donate.campaign.title': 'Digital Platform Development',
    'donate.campaign.goal': 'Goal: $100,000 USD',
    'donate.campaign.complete': 'completed',
    'donate.campaign.donors': 'donors',
    'donate.campaign.other': 'Other',
    'donate.campaign.btn': 'Support the Mission',
    'donate.campaign.recent': 'Recent donors:',
    'test.label': 'Module 05',
    'test.title': 'Testimonies of Faith',
    'test.subtitle': 'Moderated space where the community shares graces received and conversion experiences. Each testimony is verified before publication.',
    'content.label': 'Module 06',
    'content.title': 'Project Content',
    'content.subtitle': 'Multimedia repository with film previews, historical and theological research, interviews, and educational materials.',
    'content.tag.film': 'Film',
    'content.film.title': 'La Tilma — Official Teaser',
    'content.film.desc': 'First preview of the epic superproduction that will narrate the mystery of the Guadalupan image.',
    'content.tag.research': 'Research',
    'content.research.title': 'The Mystery of the Tilma: 500 Years',
    'content.research.desc': 'Philip Serna Callahan\'s scientific investigation into the inexplicable properties of the image.',
    'content.tag.interview': 'Interview',
    'content.interview.title': 'Gastón Pavlovich: The Vision',
    'content.interview.desc': 'The producer with 13 Oscar nominations talks about why this project is different.',
    'tech.label': 'Architecture',
    'tech.title': 'Enterprise-Level Technology',
    'tech.subtitle': 'Modern microservices stack designed to scale to millions of simultaneous users.',
    'tech.payments': 'Payments',
    'tech.maps': 'Maps',
    'tech.security': 'Security',
    'tech.roadmap': 'Roadmap',
    'tech.phase1': 'Registration, consecrations, global map, donations and base content.',
    'tech.phase2.title': 'Expansion',
    'tech.phase2': 'Moderated testimonials, volunteer network and detailed impact dashboard.',
    'tech.phase3.title': 'Scaling',
    'tech.phase3': 'Dedicated mobile app, advanced community tools and mass event management.',
    'tech.capacity': 'Designed to support millions of simultaneous users',
    'tech.invest': 'Platform investment: $100,000 USD — MVP Phase',
    'cta.quote': '"If it has been the will of our Mother, the Virgin Mary of Guadalupe, that this work should happen, they trust it will find its way, because that which is born under her protection, nothing and no one can stop it."',
    'cta.attribution': '— The Founding Partners of Guadalupe 2031',
    'cta.investor': 'Join as an Investor',
    'cta.community': 'Join the Community',
    'cta.rights': 'All rights reserved.',
  }
};

// Store original Spanish text
const originalTexts = {};

// === Language Toggle ===
function setLanguage(lang) {
  document.documentElement.setAttribute('data-lang', lang);

  // Update toggle buttons
  document.querySelectorAll('.lang-toggle__btn').forEach(btn => {
    btn.classList.toggle('lang-toggle__btn--active', btn.dataset.lang === lang);
  });

  // Translate elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (lang === 'en' && translations.en[key]) {
      // Store original text first time
      if (!originalTexts[key]) {
        originalTexts[key] = el.textContent;
      }
      el.textContent = translations.en[key];
    } else if (lang === 'es' && originalTexts[key]) {
      el.textContent = originalTexts[key];
    }
  });
}

// === Navigation Scroll ===
function initNavScroll() {
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// === Particles ===
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const particleCount = 30;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (8 + Math.random() * 12) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = (2 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    particle.style.opacity = 0.2 + Math.random() * 0.4;
    container.appendChild(particle);
  }
}

// === Wizard Auto-play ===
function initWizard() {
  const wizard = document.getElementById('wizard');
  if (!wizard) return;

  let currentStep = 1;
  const totalSteps = 3;

  function showStep(step) {
    // Update step indicators
    wizard.querySelectorAll('.wizard__step').forEach(s => {
      const stepNum = parseInt(s.dataset.step);
      s.classList.remove('wizard__step--active', 'wizard__step--completed');
      if (stepNum === step) s.classList.add('wizard__step--active');
      if (stepNum < step) s.classList.add('wizard__step--completed');
    });

    // Update connectors
    const connectors = wizard.querySelectorAll('.wizard__connector');
    connectors.forEach((c, i) => {
      c.classList.toggle('wizard__connector--active', i < step - 1);
    });

    // Update panels
    wizard.querySelectorAll('.wizard__panel').forEach(p => {
      const panelNum = parseInt(p.dataset.panel);
      p.classList.toggle('wizard__panel--active', panelNum === step);
    });
  }

  // Auto-cycle through steps
  setInterval(() => {
    currentStep = currentStep >= totalSteps ? 1 : currentStep + 1;
    showStep(currentStep);
  }, 3000);
}

// === Donor Wall ===
function initDonorWall() {
  const wall = document.getElementById('donorWall');
  if (!wall) return;

  const donors = [
    { initials: 'MG', color: '#697C71' },
    { initials: 'JR', color: '#96AEA0' },
    { initials: 'AS', color: '#AC8757' },
    { initials: 'LP', color: '#BA817E' },
    { initials: 'CF', color: '#B5BA8D' },
    { initials: 'DM', color: '#697C71' },
    { initials: 'RB', color: '#96AEA0' },
    { initials: 'TE', color: '#AC8757' },
    { initials: 'KL', color: '#BA817E' },
    { initials: 'NV', color: '#B5BA8D' },
    { initials: 'PH', color: '#697C71' },
    { initials: 'SM', color: '#96AEA0' },
    { initials: 'WC', color: '#AC8757' },
    { initials: 'FG', color: '#BA817E' },
    { initials: 'OJ', color: '#B5BA8D' },
    { initials: 'IE', color: '#697C71' },
    { initials: 'JM', color: '#96AEA0' },
    { initials: 'RZ', color: '#AC8757' },
    { initials: '+', color: '#3E4642' },
  ];

  donors.forEach((donor, i) => {
    const el = document.createElement('div');
    el.className = 'donor-avatar';
    el.style.backgroundColor = donor.color;
    el.textContent = donor.initials;
    wall.appendChild(el);
  });
}

// === Testimonials 3x9 Grid with Infinite Scroll ===
function initTestimonials() {
  const testimonials = [
    { q: 'Desde que consagramos nuestro hogar, hemos experimentado una paz que no podemos explicar.', n: 'María Elena R.', l: 'Guadalajara 🇲🇽', i: 'MR', c: '#697C71' },
    { q: 'Mi familia estaba fragmentada. Después de la consagración, somos una familia nueva.', n: 'Carlos A. M.', l: 'Los Angeles 🇺🇸', i: 'CM', c: '#AC8757' },
    { q: 'La Virgen me rescató de la desesperanza en el momento más difícil de mi vida.', n: 'Ana Sofía H.', l: 'Madrid 🇪🇸', i: 'AH', c: '#BA817E' },
    { q: 'Como sacerdote, ver a miles de familias consagrarse ha sido conmovedor.', n: 'P. Francisco J.', l: 'Bogotá 🇨🇴', i: 'FJ', c: '#96AEA0' },
    { q: 'La plataforma me conectó con otros devotos. Ahora somos 40 personas rezando juntas.', n: 'Roberto S.', l: 'Buenos Aires 🇦🇷', i: 'RS', c: '#B5BA8D' },
    { q: 'Nuestra parroquia organizó una consagración masiva. 200 familias en un solo día.', n: 'Padre Miguel', l: 'Monterrey 🇲🇽', i: 'PM', c: '#697C71' },
    { q: 'Mi madre se curó de una enfermedad grave días después de la consagración. Un milagro.', n: 'Lucia Pérez', l: 'Lima 🇵🇪', i: 'LP', c: '#AC8757' },
    { q: 'El mapa en vivo me hizo sentir parte de algo enorme. No estamos solos en esto.', n: 'Fernando G.', l: 'Santiago 🇨🇱', i: 'FG', c: '#BA817E' },
    { q: 'Donamos como familia cada mes. La transparencia financiera nos da total confianza.', n: 'Familia Ruiz', l: 'Miami 🇺🇸', i: 'FR', c: '#96AEA0' },
    { q: 'Mi conversión comenzó cuando leí un testimonio en esta plataforma. Hoy soy voluntaria.', n: 'Patricia L.', l: 'Barcelona 🇪🇸', i: 'PL', c: '#B5BA8D' },
    { q: 'La imagen de la Virgen en nuestro hogar ha transformado completamente el ambiente familiar.', n: 'Jorge y Elena', l: 'CDMX 🇲🇽', i: 'JE', c: '#697C71' },
    { q: 'Llevamos el kit de consagración a mi abuela en el hospital. Fue su último deseo cumplido.', n: 'Alejandra M.', l: 'Medellín 🇨🇴', i: 'AM', c: '#AC8757' },
    { q: 'Soy protestante y esta experiencia me acercó profundamente a entender la devoción mariana.', n: 'David K.', l: 'Houston 🇺🇸', i: 'DK', c: '#BA817E' },
    { q: 'Organicé un grupo de oración en mi universidad. Somos 15 jóvenes comprometidos.', n: 'Valentina R.', l: 'Bogotá 🇨🇴', i: 'VR', c: '#96AEA0' },
    { q: 'El certificado de consagración está enmarcado en nuestra sala. Es nuestro orgullo.', n: 'Familia Torres', l: 'Puebla 🇲🇽', i: 'FT', c: '#B5BA8D' },
    { q: 'Desde Italia, con amor. La Virgen de Guadalupe une continentes y culturas.', n: 'Marco A.', l: 'Roma 🇮🇹', i: 'MA', c: '#697C71' },
    { q: 'Mi hijo de 8 años pidió que consagráramos su cuarto. La fe de los niños es poderosa.', n: 'Claudia R.', l: 'Guadalajara 🇲🇽', i: 'CR', c: '#AC8757' },
    { q: 'El panel de impacto me impresionó. Ver 127K consagraciones en tiempo real es emocionante.', n: 'Andrés P.', l: 'Quito 🇪🇨', i: 'AP', c: '#BA817E' },
    { q: 'Soy voluntario desde el primer día. Este proyecto es de Ella y nada lo detendrá.', n: 'Ricardo B.', l: 'CDMX 🇲🇽', i: 'RB', c: '#96AEA0' },
    { q: 'Compartí mi testimonio y recibí mensajes de personas de 12 países. Increíble comunidad.', n: 'Isabel F.', l: 'Madrid 🇪🇸', i: 'IF', c: '#B5BA8D' },
    { q: 'La oración de consagración me hizo llorar. Sentí la presencia de María de forma tangible.', n: 'Teresa V.', l: 'São Paulo 🇧🇷', i: 'TV', c: '#697C71' },
    { q: 'Como empresario, invertir en este proyecto fue la mejor decisión. El retorno espiritual no tiene precio.', n: 'Guillermo S.', l: 'Monterrey 🇲🇽', i: 'GS', c: '#AC8757' },
    { q: 'Mi esposa y yo nos reconciliamos después de la consagración. La Virgen sanó nuestro matrimonio.', n: 'Pedro y Ana', l: 'Chicago 🇺🇸', i: 'PA', c: '#BA817E' },
    { q: 'El contenido educativo sobre la tilma me voló la mente. 500 años sin degradarse.', n: 'Sofía G.', l: 'Panamá 🇵🇦', i: 'SG', c: '#96AEA0' },
    { q: 'Hicimos la consagración en familia por videollamada con mis padres en otro país. Tecnología + fe.', n: 'Daniel M.', l: 'Toronto 🇨🇦', i: 'DM', c: '#B5BA8D' },
    { q: 'Rezamos el rosario cada noche desde la consagración. Nuestros hijos lo piden.', n: 'Familia López', l: 'Mérida 🇲🇽', i: 'FL', c: '#697C71' },
    { q: 'Este movimiento llegará a 2031 con millones. Estoy segura porque es obra de Ella.', n: 'Gabriela C.', l: 'León 🇲🇽', i: 'GC', c: '#AC8757' },
  ];

  function createCard(t, isPhone) {
    const card = document.createElement('div');
    card.className = 'testi-card' + (isPhone ? ' testi-card--phone' : '');
    card.innerHTML = `
      <div class="testi-card__quote">"${t.q}"</div>
      <div class="testi-card__footer">
        <div class="testi-card__avatar" style="background:${t.c}">${t.i}</div>
        <div>
          <div class="testi-card__name">${t.n}</div>
          <div class="testi-card__loc">${t.l}</div>
        </div>
      </div>
      <div class="testi-card__badge">✓ Verificado</div>
    `;
    return card;
  }

  // Laptop grid: 3 columns x 9 rows = 27 cards, duplicated for seamless loop
  const laptopGrid = document.getElementById('testiGridLaptop');
  if (laptopGrid) {
    // First set (27 cards)
    testimonials.forEach(t => laptopGrid.appendChild(createCard(t, false)));
    // Duplicate for seamless infinite scroll
    testimonials.forEach(t => laptopGrid.appendChild(createCard(t, false)));
  }

  // Phone grid: single column, same data
  const phoneGrid = document.getElementById('testiGridPhone');
  if (phoneGrid) {
    testimonials.forEach(t => phoneGrid.appendChild(createCard(t, true)));
    testimonials.forEach(t => phoneGrid.appendChild(createCard(t, true)));
  }
}

// === Smooth Scroll ===
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initParticles();
  initWizard();
  initDonorWall();
  initTestimonials();
  initSmoothScroll();
});

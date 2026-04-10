/* ============================================
   GUADALUPE 2031 - World Map with Outline SVG
   ============================================ */

function initMap() {
  const container = document.getElementById('mapContainer');
  if (!container) return;

  container.style.position = 'relative';

  // Load the outline world map SVG as background via fetch so it renders inline
  fetch('assets/world-map.svg')
    .then(r => r.text())
    .then(svgText => {
      // Insert the map SVG
      const mapWrapper = document.createElement('div');
      mapWrapper.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:10px;pointer-events:none';
      mapWrapper.innerHTML = svgText;
      const mapSvg = mapWrapper.querySelector('svg');
      if (mapSvg) {
        mapSvg.style.cssText = 'width:100%;height:100%;max-height:100%';
      }
      container.appendChild(mapWrapper);

      // Create overlay SVG for animated dots
      createDotsOverlay(container);
    })
    .catch(() => {
      // Fallback: use img tag
      const img = document.createElement('img');
      img.src = 'assets/world-map.svg';
      img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:10px;pointer-events:none';
      container.appendChild(img);
      createDotsOverlay(container);
    });
}

function createDotsOverlay(container) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 2000 1000');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;padding:10px;z-index:2;pointer-events:none';
  svg.id = 'dotsOverlay';

  // Glow filter
  const defs = document.createElementNS(svgNS, 'defs');
  defs.innerHTML = `
    <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  `;
  svg.appendChild(defs);

  // Dot positions mapped to viewBox 2000x1000
  // These match actual geographic locations on the outline map
  const dots = [
    // Mexico
    { x: 345, y: 260, s: 8, d: 0 },
    { x: 320, y: 270, s: 5, d: 0.5 },
    { x: 360, y: 275, s: 5, d: 1.0 },
    { x: 330, y: 250, s: 4, d: 1.5 },
    { x: 355, y: 245, s: 4, d: 2.0 },
    { x: 340, y: 280, s: 3, d: 2.5 },
    // USA
    { x: 290, y: 175, s: 7, d: 0.3 },   // LA
    { x: 410, y: 155, s: 6, d: 0.6 },   // Chicago
    { x: 440, y: 165, s: 6, d: 0.9 },   // NYC
    { x: 350, y: 160, s: 5, d: 1.3 },   // Denver
    { x: 305, y: 190, s: 4, d: 1.8 },   // Phoenix
    { x: 420, y: 180, s: 4, d: 2.2 },   // Atlanta
    { x: 380, y: 150, s: 3, d: 2.6 },
    // Colombia
    { x: 385, y: 350, s: 6, d: 0.7 },
    { x: 395, y: 360, s: 4, d: 1.4 },
    // Brazil
    { x: 420, y: 420, s: 5, d: 1.1 },
    { x: 435, y: 400, s: 4, d: 1.7 },
    { x: 440, y: 440, s: 3, d: 2.3 },
    // Argentina
    { x: 370, y: 545, s: 6, d: 0.9 },
    { x: 365, y: 530, s: 4, d: 1.6 },
    // Peru
    { x: 355, y: 400, s: 4, d: 2.0 },
    // Chile
    { x: 350, y: 510, s: 4, d: 2.4 },
    // Spain
    { x: 782, y: 112, s: 7, d: 0.4 },
    { x: 775, y: 118, s: 4, d: 1.2 },
    // France
    { x: 800, y: 92, s: 4, d: 1.5 },
    // Italy
    { x: 850, y: 115, s: 5, d: 1.8 },
    // Poland
    { x: 870, y: 72, s: 4, d: 2.1 },
    // Germany
    { x: 838, y: 78, s: 4, d: 2.5 },
    // UK
    { x: 762, y: 80, s: 4, d: 2.8 },
    // Philippines
    { x: 1218, y: 158, s: 5, d: 2.2 },
    // India
    { x: 1055, y: 180, s: 4, d: 2.7 },
    // Australia
    { x: 1232, y: 415, s: 4, d: 3.0 },
  ];

  dots.forEach(dot => {
    const g = document.createElementNS(svgNS, 'g');

    // Pulse ring
    const pulse = document.createElementNS(svgNS, 'circle');
    pulse.setAttribute('cx', dot.x);
    pulse.setAttribute('cy', dot.y);
    pulse.setAttribute('r', dot.s);
    pulse.setAttribute('fill', 'none');
    pulse.setAttribute('stroke', '#AC8757');
    pulse.setAttribute('stroke-width', '1.5');
    pulse.setAttribute('opacity', '0');
    pulse.style.animation = `dotPulse 3s ease-out ${dot.d + 2}s infinite`;
    g.appendChild(pulse);

    // Glow dot
    const glow = document.createElementNS(svgNS, 'circle');
    glow.setAttribute('cx', dot.x);
    glow.setAttribute('cy', dot.y);
    glow.setAttribute('r', dot.s);
    glow.setAttribute('fill', '#AC8757');
    glow.setAttribute('filter', 'url(#dotGlow)');
    glow.setAttribute('opacity', '0');
    glow.style.animation = `dotAppear 0.8s ease-out ${dot.d}s forwards`;
    g.appendChild(glow);

    // Bright core
    const core = document.createElementNS(svgNS, 'circle');
    core.setAttribute('cx', dot.x);
    core.setAttribute('cy', dot.y);
    core.setAttribute('r', dot.s * 0.35);
    core.setAttribute('fill', '#F5F3ED');
    core.setAttribute('opacity', '0');
    core.style.animation = `dotAppear 0.8s ease-out ${dot.d + 0.3}s forwards`;
    g.appendChild(core);

    svg.appendChild(g);
  });

  container.appendChild(svg);
  startLiveAnimation(container);
}

function startLiveAnimation(container) {
  const section = document.getElementById('mapa');
  if (!section) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        let count = 0;
        const interval = setInterval(() => {
          if (count >= 20) { clearInterval(interval); return; }
          addLiveDot(container);
          count++;
        }, 1200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(section);
}

function addLiveDot(container) {
  const svg = container.querySelector('#dotsOverlay');
  if (!svg) return;
  const svgNS = 'http://www.w3.org/2000/svg';

  const spots = [
    { xMin: 270, xMax: 460, yMin: 140, yMax: 290 },  // North America
    { xMin: 320, xMax: 450, yMin: 340, yMax: 580 },  // South America
    { xMin: 750, xMax: 930, yMin: 45, yMax: 145 },    // Europe
    { xMin: 760, xMax: 920, yMin: 160, yMax: 400 },   // Africa
    { xMin: 1000, xMax: 1260, yMin: 50, yMax: 220 },  // Asia
  ];

  const region = spots[Math.floor(Math.random() * spots.length)];
  const x = region.xMin + Math.random() * (region.xMax - region.xMin);
  const y = region.yMin + Math.random() * (region.yMax - region.yMin);
  const s = 2 + Math.random() * 4;

  const g = document.createElementNS(svgNS, 'g');
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', x);
  c.setAttribute('cy', y);
  c.setAttribute('r', s);
  c.setAttribute('fill', '#AC8757');
  c.setAttribute('filter', 'url(#dotGlow)');
  c.setAttribute('opacity', '0');
  c.style.animation = 'dotAppear 0.8s ease-out forwards';
  g.appendChild(c);

  const core = document.createElementNS(svgNS, 'circle');
  core.setAttribute('cx', x);
  core.setAttribute('cy', y);
  core.setAttribute('r', s * 0.35);
  core.setAttribute('fill', '#F5F3ED');
  core.setAttribute('opacity', '0');
  core.style.animation = 'dotAppear 0.8s ease-out 0.2s forwards';
  g.appendChild(core);

  svg.appendChild(g);

  setTimeout(() => {
    g.style.transition = 'opacity 1.5s ease';
    g.style.opacity = '0';
    setTimeout(() => g.remove(), 1500);
  }, 8000);
}

document.addEventListener('DOMContentLoaded', initMap);

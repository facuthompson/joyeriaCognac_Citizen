/* ═══════════════════════════════════════════
   CITIZEN CATALOG — main.js
   Animaciones: GSAP + ScrollTrigger
   ═══════════════════════════════════════════ */

"use strict";

/* ── CONFIG ── */
const WA_NUM = "5493413000000"; // ← Reemplazá con tu número real

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const categories = {
  man: [
    { key: "eco-drive-m",  label: "Eco-Drive"  },
    { key: "mechanical-m", label: "Mechanical" },
    { key: "quartz-m",     label: "Quartz"     },
    { key: "cronografo-m", label: "Cronógrafo" },
  ],
  woman: [
    { key: "eco-drive-w",  label: "Eco-Drive" },
    { key: "quartz-w",     label: "Quartz"    },
  ],
};

const catDescriptions = {
  "eco-drive-m":  "Energía solar perpetua. Sin baterías, sin límites, sin excusas.",
  "mechanical-m": "La magia de la mecánica pura. Relojería en su máxima expresión.",
  "quartz-m":     "Precisión exacta con estética contemporánea y materiales premium.",
  "cronografo-m": "Para quienes miden cada segundo con precisión y pasión.",
  "eco-drive-w":  "Elegancia infinita alimentada por la luz del sol.",
  "quartz-w":     "Feminidad refinada en cada detalle, desde el cristal hasta la correa.",
};

const products = [
  /* ── HOMBRE — ECO-DRIVE ── */
  {
    id:1, gender:"man", cat:"eco-drive-m",
    collection:"Eco-Drive", name:"Satellite Wave F950",
    ref:"CC9030-87L",
    desc:"Tecnología GPS de última generación. Recibe señales de 4 constelaciones satelitales y se ajusta a cualquier zona horaria con un solo gesto desde la muñeca.",
    features:["GPS Satélite","Titanio","100m","Eco-Drive"],
    specs:[{k:"Movimiento",v:"Eco-Drive GPS"},{k:"Caja",v:"Titanio 47mm"},{k:"Cristal",v:"Zafiro AR"},{k:"Sumergible",v:"100m"},{k:"Correa",v:"Titanio"}],
    price:"$ 920.000", badge:"nuevo",
    bg:"#dfe8ee", accent:"#4a7a96",
  },
  {
    id:2, gender:"man", cat:"eco-drive-m",
    collection:"Eco-Drive", name:"AT Radio Titanio",
    ref:"AT8040-57L",
    desc:"Control multi-band 6 con ajuste automático de hora en 6 regiones del mundo. Caja ultrafina de titanio con acabado negro DLC indestructible.",
    features:["Multi-Band 6","Titanio DLC","Radio Control","30m"],
    specs:[{k:"Movimiento",v:"Eco-Drive H820"},{k:"Caja",v:"Titanio 40mm DLC"},{k:"Cristal",v:"Zafiro doble AR"},{k:"Sumergible",v:"30m"},{k:"Correa",v:"Titanio DLC"}],
    price:"$ 680.000", badge:null,
    bg:"#e4e4e4", accent:"#707070",
  },
  /* ── HOMBRE — MECHANICAL ── */
  {
    id:3, gender:"man", cat:"mechanical-m",
    collection:"Mechanical", name:"NJ0150 Tsuyosa",
    ref:"NJ0150-81L",
    desc:"Automático con 42 horas de reserva y caseback transparente para admirar el movimiento. Esfera sunray azul profundo y bisel vintage acanalado.",
    features:["Automático","42h reserva","Acero","100m"],
    specs:[{k:"Movimiento",v:"NH35A automático"},{k:"Caja",v:"Acero 40mm"},{k:"Cristal",v:"Mineral"},{k:"Sumergible",v:"100m"},{k:"Correa",v:"Acero oyster"}],
    price:"$ 195.000", badge:"destacado",
    bg:"#d8e4f0", accent:"#3d6090",
  },
  {
    id:4, gender:"man", cat:"mechanical-m",
    collection:"Mechanical", name:"NB6004 Open Heart",
    ref:"NB6004-08E",
    desc:"Apertura en la esfera que revela el corazón mecánico latiendo. Movimiento propio con 42 horas de marcha y acabados artesanales a mano.",
    features:["Open Heart","42h reserva","Acero","50m"],
    specs:[{k:"Movimiento",v:"Cal. 9015 automático"},{k:"Caja",v:"Acero 42mm"},{k:"Cristal",v:"Zafiro"},{k:"Sumergible",v:"50m"},{k:"Correa",v:"Cuero marrón"}],
    price:"$ 310.000", badge:null,
    bg:"#f0e8d8", accent:"#a06828",
  },
  /* ── HOMBRE — QUARTZ ── */
  {
    id:5, gender:"man", cat:"quartz-m",
    collection:"Quartz", name:"Super Titanio BM7570",
    ref:"BM7570-80L",
    desc:"El reloj más ligero de la gama. Caja de titanio con bisel de cerámica, resistente a arañazos cotidianos y cómodo para uso permanente.",
    features:["Titanio","Cerámica","100m","Ligero"],
    specs:[{k:"Movimiento",v:"Cuarzo E101"},{k:"Caja",v:"Titanio 40mm"},{k:"Cristal",v:"Zafiro con AR"},{k:"Sumergible",v:"100m"},{k:"Correa",v:"Titanio"}],
    price:"$ 145.000", badge:null,
    bg:"#deeede", accent:"#3a7a3a",
  },
  {
    id:6, gender:"man", cat:"quartz-m",
    collection:"Promaster", name:"Marine Diver BN0211",
    ref:"BN0211-50L",
    desc:"Diseñado para el buceo profesional. Bisel unidireccional de cerámica, luminiscencia Lumibrite de larga duración y caja de acero de 200m.",
    features:["Diver 200m","Eco-Drive","Cerámica","Luminoso"],
    specs:[{k:"Movimiento",v:"Eco-Drive E168"},{k:"Caja",v:"Acero 44mm"},{k:"Cristal",v:"Zafiro reforzado"},{k:"Sumergible",v:"200m"},{k:"Correa",v:"Silicona negra"}],
    price:"$ 320.000", badge:null,
    bg:"#d8dded", accent:"#3a5080",
  },
  /* ── HOMBRE — CRONÓGRAFO ── */
  {
    id:7, gender:"man", cat:"cronografo-m",
    collection:"Promaster", name:"Skyhawk Pilot AT",
    ref:"JY8078-52L",
    desc:"El cronógrafo de aviación definitivo. Alarma, cuenta regresiva, 26 zonas horarias simultáneas y control de radio en un diseño imponente de titanio.",
    features:["Cronógrafo","Radio Control","Piloto","200m"],
    specs:[{k:"Movimiento",v:"Eco-Drive H804"},{k:"Caja",v:"Titanio 47mm"},{k:"Cristal",v:"Zafiro AR"},{k:"Sumergible",v:"200m"},{k:"Correa",v:"Titanio"}],
    price:"$ 780.000", badge:"nuevo",
    bg:"#eee8d0", accent:"#9a7818",
  },
  {
    id:8, gender:"man", cat:"cronografo-m",
    collection:"Attesa", name:"Eco-Drive Chrono AT",
    ref:"CA4154-85L",
    desc:"Cronógrafo ejecutivo con bisel tachymeter para cálculos de velocidad. Acabado satinado de máximo contraste, esfera negra y correa de acero pulido.",
    features:["Cronógrafo","Tachymeter","Acero","100m"],
    specs:[{k:"Movimiento",v:"Eco-Drive H504"},{k:"Caja",v:"Acero 43mm"},{k:"Cristal",v:"Zafiro"},{k:"Sumergible",v:"100m"},{k:"Correa",v:"Acero pulido"}],
    price:"$ 420.000", badge:null,
    bg:"#e0e0e0", accent:"#606060",
  },
  /* ── MUJER — ECO-DRIVE ── */
  {
    id:9, gender:"woman", cat:"eco-drive-w",
    collection:"Eco-Drive", name:"Silhouette Crystal",
    ref:"EW2586-78L",
    desc:"Esfera nácar rosa enmarcada por 64 brillantes naturales. Elegancia atemporal con la tecnología Eco-Drive: nunca necesita cambio de batería.",
    features:["64 brillantes","Nácar rosa","Eco-Drive","30m"],
    specs:[{k:"Movimiento",v:"Eco-Drive E031"},{k:"Caja",v:"Acero/Dorado 30mm"},{k:"Cristal",v:"Zafiro c/ brillantes"},{k:"Sumergible",v:"30m"},{k:"Correa",v:"Acero bicolor"}],
    price:"$ 275.000", badge:null,
    bg:"#f5e6ec", accent:"#c06888",
  },
  {
    id:10, gender:"woman", cat:"eco-drive-w",
    collection:"Eco-Drive", name:"Lady Titanio EW2471",
    ref:"EW2471-51D",
    desc:"Ultraligera e hipoalergénica. Caja de titanio de apenas 26mm con esfera madreperla blanca y brazalete integrado de titanio pulido.",
    features:["Titanio","Madreperla","Eco-Drive","50m"],
    specs:[{k:"Movimiento",v:"Eco-Drive E300"},{k:"Caja",v:"Titanio 26mm"},{k:"Cristal",v:"Zafiro"},{k:"Sumergible",v:"50m"},{k:"Correa",v:"Titanio"}],
    price:"$ 340.000", badge:"nuevo",
    bg:"#e8ecf4", accent:"#6070a8",
  },
  /* ── MUJER — QUARTZ ── */
  {
    id:11, gender:"woman", cat:"quartz-w",
    collection:"Quartz", name:"Bisel Diamante EJ6120",
    ref:"EJ6120-54A",
    desc:"Sofisticación en miniatura. Bisel engastado con 20 diamantes de talla brillante, esfera blanca sunray y brazalete de eslabones dorados finos.",
    features:["20 diamantes","Esfera sunray","Dorado","30m"],
    specs:[{k:"Movimiento",v:"Cuarzo E111"},{k:"Caja",v:"Acero dorado 28mm"},{k:"Cristal",v:"Zafiro"},{k:"Sumergible",v:"30m"},{k:"Correa",v:"Acero dorado"}],
    price:"$ 210.000", badge:null,
    bg:"#f5ecd5", accent:"#b08828",
  },
  {
    id:12, gender:"woman", cat:"quartz-w",
    collection:"Quartz", name:"Elegance Rose Gold",
    ref:"EU6073-51W",
    desc:"Espíritu romántico en oro rosa. Esfera champagne con índices de rombo, bisel liso y correa de cuero italiano genuino en beige durazno.",
    features:["Oro Rosa","Cuero italiano","Cuarzo","30m"],
    specs:[{k:"Movimiento",v:"Cuarzo E031"},{k:"Caja",v:"Acero Rosé 29mm"},{k:"Cristal",v:"Zafiro"},{k:"Sumergible",v:"30m"},{k:"Correa",v:"Cuero beige"}],
    price:"$ 165.000", badge:"oferta", oldPrice:"$ 200.000",
    bg:"#f4e8e2", accent:"#b07055",
  },
];

/* ══════════════════════════════════════
   WATCH SVG
══════════════════════════════════════ */
function watchSVG(accent, bg, size = "normal") {
  const id = "w" + Math.random().toString(36).slice(2, 8);
  const maxW = size === "modal" ? "250px" : "190px";
  return `<svg class="watch-svg" viewBox="0 0 200 270" xmlns="http://www.w3.org/2000/svg"
    style="max-width:${maxW}" role="img" aria-label="Ilustración del reloj">
    <defs>
      <radialGradient id="${id}" cx="36%" cy="30%" r="70%">
        <stop offset="0%" stop-color="${lighten(accent, 0.35)}" stop-opacity="1"/>
        <stop offset="60%" stop-color="${bg}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${darken(bg, 0.08)}" stop-opacity="1"/>
      </radialGradient>
      <radialGradient id="${id}d" cx="50%" cy="50%">
        <stop offset="0%" stop-color="${lighten(accent, 0.2)}" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0.03"/>
      </radialGradient>
      <filter id="${id}s">
        <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#00000030"/>
      </filter>
      <filter id="${id}g">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#00000018"/>
      </filter>
    </defs>
    <!-- Correa sup -->
    <rect x="72" y="0" width="56" height="54" rx="8"
      fill="${bg}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
    <rect x="80" y="6" width="40" height="42" rx="5"
      fill="${darken(bg,0.05)}" stroke="rgba(0,0,0,0.05)" stroke-width="0.5"/>
    <!-- Correa inf -->
    <rect x="72" y="216" width="56" height="54" rx="8"
      fill="${bg}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
    <rect x="80" y="218" width="40" height="46" rx="5"
      fill="${darken(bg,0.05)}" stroke="rgba(0,0,0,0.05)" stroke-width="0.5"/>
    <!-- Caja -->
    <rect x="16" y="50" width="168" height="170" rx="24"
      fill="url(#${id})" filter="url(#${id}s)"
      stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
    <!-- Bisel -->
    <rect x="20" y="54" width="160" height="162" rx="22"
      fill="none" stroke="rgba(0,0,0,0.07)" stroke-width="2"/>
    <!-- Corona -->
    <rect x="180" y="118" width="13" height="24" rx="4"
      fill="${bg}" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
    <rect x="183" y="122" width="7" height="16" rx="2"
      fill="${darken(bg,0.08)}"/>
    <!-- Esfera -->
    <circle cx="100" cy="135" r="66" fill="url(#${id}d)"/>
    <circle cx="100" cy="135" r="66" fill="none"
      stroke="${accent}" stroke-width="1" stroke-opacity="0.35"/>
    <!-- Marcadores hora -->
    ${[0,30,60,90,120,150,180,210,240,270,300,330].map((a, i) => {
      const R = 58, R2 = i % 3 === 0 ? 46 : 53;
      const rad = (a - 90) * Math.PI / 180;
      const x1 = 100 + R * Math.cos(rad), y1 = 135 + R * Math.sin(rad);
      const x2 = 100 + R2 * Math.cos(rad), y2 = 135 + R2 * Math.sin(rad);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        stroke="${accent}" stroke-width="${i % 3 === 0 ? 2 : 1.2}"
        stroke-opacity="${i % 3 === 0 ? 0.7 : 0.45}" stroke-linecap="round"/>`;
    }).join('')}
    <!-- Logo texto -->
    <text x="100" y="118" text-anchor="middle"
      font-family="'Cormorant','Georgia',serif" font-size="9" font-weight="400"
      fill="${accent}" fill-opacity="0.55" letter-spacing="2.5">CITIZEN</text>
    <!-- Manecillas -->
    <line x1="100" y1="135" x2="100" y2="88"
      stroke="${darken(accent,0.2)}" stroke-width="2.8" stroke-linecap="round"
      filter="url(#${id}g)"/>
    <line x1="100" y1="135" x2="127" y2="147"
      stroke="${darken(accent,0.1)}" stroke-width="2.2" stroke-linecap="round"
      filter="url(#${id}g)"/>
    <line x1="100" y1="135" x2="83" y2="170"
      stroke="${accent}" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.8"/>
    <!-- Centro -->
    <circle cx="100" cy="135" r="5" fill="${accent}" stroke="white" stroke-width="1.5"/>
    <circle cx="100" cy="135" r="2.2" fill="white"/>
  </svg>`;
}

/* Helpers color */
function lighten(hex, amount) {
  const c = hexToRgb(hex);
  if (!c) return hex;
  return `rgb(${Math.min(255,Math.round(c.r+(255-c.r)*amount))},${Math.min(255,Math.round(c.g+(255-c.g)*amount))},${Math.min(255,Math.round(c.b+(255-c.b)*amount))})`;
}
function darken(hex, amount) {
  const c = hexToRgb(hex);
  if (!c) return hex;
  return `rgb(${Math.round(c.r*(1-amount))},${Math.round(c.g*(1-amount))},${Math.round(c.b*(1-amount))})`;
}
function hexToRgb(hex) {
  if (!hex || !hex.startsWith('#')) return null;
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return {r,g,b};
}

/* ══════════════════════════════════════
   STATE
══════════════════════════════════════ */
let currentGender  = null;
let currentCat     = null;
let mobileGenderOpen = null;

/* ══════════════════════════════════════
   PAGE MANAGEMENT
══════════════════════════════════════ */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const map = { hero: 'page-hero', catalog: 'page-catalog', contact: 'page-contact' };
  const pg = document.getElementById(map[name] || 'page-hero');
  if (pg) pg.classList.add('active');

  const subnav = document.getElementById('subnav');
  const spacer = document.getElementById('subnavSpacer');
  if (name === 'catalog') {
    subnav.classList.add('open');
    subnav.setAttribute('aria-hidden', 'false');
    if (spacer) spacer.style.display = 'block';
  } else {
    subnav.classList.remove('open');
    subnav.setAttribute('aria-hidden', 'true');
    if (spacer) spacer.style.display = 'none';
  }

  window.scrollTo({ top: 0, behavior: 'instant' });

  // Animate page entrance with GSAP
  if (window.gsap) {
    gsap.fromTo(`#${map[name] || 'page-hero'}`, { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
  }
}

/* ══════════════════════════════════════
   GENDER + CATEGORY
══════════════════════════════════════ */
function switchGender(gender) {
  currentGender = gender;
  currentCat    = categories[gender][0].key;

  // Update nav tabs
  document.querySelectorAll('.nav-tab').forEach(t => {
    const active = t.dataset.gender === gender;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active);
  });

  buildSubnav();
  buildMobileSubs();

  const label = gender === 'man' ? 'Hombre' : 'Mujer';
  document.getElementById('catLabel').textContent = `Citizen — ${label}`;

  switchCategory(currentCat, false);
  showPage('catalog');
}

function switchCategory(catKey, animate = true) {
  currentCat = catKey;

  // Update subnav buttons
  document.querySelectorAll('.subnav-btn').forEach(b => {
    const active = b.dataset.catkey === catKey;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active);
  });

  // Update mobile sub buttons
  document.querySelectorAll('.mmenu-sub-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.catkey === catKey);
  });

  // Update section title & desc
  const allCats = [...categories.man, ...categories.woman];
  const cat = allCats.find(c => c.key === catKey);
  const titleEl = document.getElementById('catTitle');
  const descEl  = document.getElementById('catDesc');
  if (titleEl) titleEl.textContent = cat ? cat.label : '';
  if (descEl)  descEl.textContent  = catDescriptions[catKey] || '';

  renderCards(catKey);
}

/* ══════════════════════════════════════
   SUBNAV
══════════════════════════════════════ */
function buildSubnav() {
  const subnav = document.getElementById('subnav');
  const cats   = categories[currentGender] || [];
  subnav.innerHTML = `<div class="subnav-inner">
    <span class="subnav-label" aria-hidden="true">Tipo</span>
    ${cats.map(c => `
      <button class="subnav-btn${c.key === currentCat ? ' active' : ''}"
        onclick="switchCategory('${c.key}')"
        aria-pressed="${c.key === currentCat}"
        data-catkey="${c.key}">
        ${c.label}
      </button>
    `).join('')}
  </div>`;
}

/* ══════════════════════════════════════
   RENDER CARDS
══════════════════════════════════════ */
function renderCards(catKey) {
  const grid  = document.getElementById('catalogGrid');
  const items = products.filter(p => p.cat === catKey);

  if (!items.length) {
    grid.innerHTML = '<div class="empty-state" role="status">No hay productos en esta categoría todavía.</div>';
    return;
  }

  grid.innerHTML = items.map(p => `
    <article class="product-card" role="listitem"
      data-id="${p.id}"
      tabindex="0"
      aria-label="${p.name}, ${p.price}">
      <div class="card__img" style="background:${p.bg}">
        ${p.badge === 'nuevo'     ? `<span class="card-badge badge-nuevo"     aria-label="Nuevo">Nuevo</span>`     : ''}
        ${p.badge === 'oferta'    ? `<span class="card-badge badge-oferta"    aria-label="Oferta">Oferta</span>`    : ''}
        ${p.badge === 'destacado' ? `<span class="card-badge badge-destacado" aria-label="Destacado">Destacado</span>` : ''}
        ${watchSVG(p.accent, p.bg)}
      </div>
      <div class="card__body">
        <span class="card__coll">${p.collection}</span>
        <h3 class="card__name">${p.name}</h3>
        <p class="card__ref">Ref. ${p.ref}</p>
        <div class="card__tags" aria-label="Características">
          ${p.features.map(f => `<span class="tag">${f}</span>`).join('')}
        </div>
        <div class="card__foot">
          <div>
            <span class="card__price">${p.price}</span>
            ${p.oldPrice ? `<span class="card__price-old" aria-label="Precio anterior ${p.oldPrice}">${p.oldPrice}</span>` : ''}
          </div>
          <button class="btn-ver" aria-label="Ver detalles de ${p.name}">
            Ver
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Attach events
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => openModal(parseInt(card.dataset.id)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(parseInt(card.dataset.id)); }
    });
  });

  // GSAP stagger animation
  if (window.gsap) {
    gsap.fromTo('.product-card',
      { opacity: 0, y: 28, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1,
        duration: 0.5,
        ease: "power2.out",
        stagger: { each: 0.07, from: "start" }
      }
    );
  } else {
    // Fallback sin GSAP
    document.querySelectorAll('.product-card').forEach(c => {
      c.style.opacity = '1'; c.style.transform = 'none';
    });
  }
}

/* ══════════════════════════════════════
   MODAL
══════════════════════════════════════ */
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const waMsg = encodeURIComponent(`Hola! Me interesa el ${p.name} Ref. ${p.ref}. ¿Podrían darme más información y disponibilidad?`);

  document.getElementById('modalImg').innerHTML = watchSVG(p.accent, p.bg, 'modal');
  document.getElementById('modalImg').style.background = p.bg;

  document.getElementById('modalBody').innerHTML = `
    <p class="modal__coll">${p.collection}</p>
    <h2 class="modal__name" id="modalName">${p.name}</h2>
    <p class="modal__ref">Ref. ${p.ref}</p>
    <div class="modal__sep"></div>
    <p class="modal__desc">${p.desc}</p>
    <ul class="modal__specs" aria-label="Especificaciones técnicas">
      ${p.specs.map(s => `
        <li>
          <span class="spec-k">${s.k}</span>
          <span class="spec-v">${s.v}</span>
        </li>
      `).join('')}
    </ul>
    <p class="modal__price">
      ${p.price}
      ${p.oldPrice ? `<span style="font-size:1rem;color:var(--c-text-3);text-decoration:line-through;margin-left:8px">${p.oldPrice}</span>` : ''}
    </p>
    <a class="btn-whatsapp"
      href="https://wa.me/${WA_NUM}?text=${waMsg}"
      target="_blank" rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp sobre ${p.name}">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.22-1.57A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52zm-8.52 18.4a9.86 9.86 0 0 1-5.03-1.37l-.36-.21-3.69.93.97-3.6-.24-.38A9.86 9.86 0 0 1 2.13 12c0-5.44 4.43-9.87 9.87-9.87 2.64 0 5.12 1.03 6.98 2.89a9.83 9.83 0 0 1 2.89 6.98c0 5.44-4.43 9.88-9.87 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46s1.05 2.85 1.2 3.05c.15.2 2.07 3.16 5.01 4.43.7.3 1.25.48 1.67.62.7.22 1.34.19 1.84.11.56-.08 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.41-.07-.12-.27-.19-.57-.34z"/>
      </svg>
      Consultar por WhatsApp
    </a>
  `;

  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Focus trap
  requestAnimationFrame(() => {
    document.getElementById('modalClose')?.focus();
  });

  // GSAP modal entrance
  if (window.gsap) {
    gsap.fromTo('#modalImg .watch-svg',
      { scale: 0.85, opacity: 0, rotate: -6 },
      { scale: 1, opacity: 1, rotate: 0, duration: 0.55, ease: "back.out(1.4)", delay: 0.1 }
    );
    gsap.fromTo('#modalBody > *',
      { opacity: 0, x: 14 },
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: 0.05, delay: 0.15 }
    );
  }
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ══════════════════════════════════════
   MOBILE MENU
══════════════════════════════════════ */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('hamburger');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function mobileToggleGender(gender) {
  const isOpen = mobileGenderOpen === gender;
  mobileGenderOpen = isOpen ? null : gender;

  ['man','woman'].forEach(g => {
    const btn = document.getElementById(`mmGender${g==='man'?'Man':'Woman'}`);
    const sub = document.getElementById(`mmSub${g==='man'?'Man':'Woman'}`);
    const active = g === mobileGenderOpen;
    btn.classList.toggle('open', active);
    btn.classList.toggle('active', active);
    sub.classList.toggle('open', active);
  });
}

function buildMobileSubs() {
  ['man','woman'].forEach(g => {
    const sub = document.getElementById(`mmSub${g==='man'?'Man':'Woman'}`);
    if (!sub) return;
    sub.innerHTML = categories[g].map(c => `
      <button class="mmenu-sub-btn${c.key===currentCat?' active':''}"
        data-catkey="${c.key}"
        onclick="switchGender('${g}');switchCategory('${c.key}');toggleMobileMenu()">
        ${c.label}
      </button>
    `).join('');
  });
}

/* ══════════════════════════════════════
   NAVBAR SCROLL EFFECT
══════════════════════════════════════ */
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 20);
  lastScroll = y;
}, { passive: true });

/* ══════════════════════════════════════
   GSAP HERO ANIMATIONS
══════════════════════════════════════ */
function initHeroAnimations() {
  if (!window.gsap) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.fromTo('.hero__logo-wrap',
    { opacity: 0, y: -20 },
    { opacity: 1, y: 0, duration: 0.7 })
  .fromTo('.hero__eyebrow',
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
  .fromTo('.hero__title-line',
    { opacity: 0, y: 32 },
    { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, "-=0.3")
  .fromTo('.hero__sub',
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
  .fromTo('.hero__ctas',
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
  .fromTo('.hero__scroll',
    { opacity: 0 },
    { opacity: 1, duration: 0.5 }, "-=0.1")
  .fromTo('.hero__deco-line',
    { scaleY: 0 },
    { scaleY: 1, duration: 1.2, ease: "power2.inOut", stagger: 0.15 }, 0.2)
  .fromTo('.hero__deco-circle',
    { scale: 0.7, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" }, 0.1);
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  buildMobileSubs();

  // Wait for GSAP to load
  const tryGSAP = () => {
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      initHeroAnimations();
    } else {
      // GSAP not yet loaded — still show content
      document.querySelectorAll('.hero__title-line, .hero__eyebrow, .hero__sub, .hero__ctas, .hero__scroll, .hero__logo-wrap').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }
  };

  setTimeout(tryGSAP, 80);
});

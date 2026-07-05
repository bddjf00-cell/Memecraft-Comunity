// ===== STARS GENERATOR =====
(function initStars() {
  const container = document.getElementById("stars-layer");
  if (!container) return;
  const count = 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      position:absolute;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      width:${size}px;
      height:${size}px;
      border-radius:50%;
      background:${["#fff","#00f0ff","#ff0080","#ffd700"][Math.floor(Math.random() * 4)]};
      opacity:${Math.random() * 0.6 + 0.2};
      box-shadow: 0 0 ${size * 2}px currentColor;
      animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
      animation-delay:${Math.random() * 3}s;
    `;
    container.appendChild(star);
  }
})();

// ===== CONCENTRIC CIRCLES (RADAR) =====
(function initRadar() {
  const container = document.getElementById("stars-layer");
  if (!container) return;
  for (let i = 0; i < 3; i++) {
    const ring = document.createElement("div");
    const size = 200 + i * 120;
    ring.style.cssText = `
      position:fixed;
      left:50%;
      top:50%;
      width:${size}px;
      height:${size}px;
      margin-left:-${size/2}px;
      margin-top:-${size/2}px;
      border-radius:50%;
      border:1px solid rgba(0,240,255,0.04);
      pointer-events:none;
      z-index:0;
      animation: radar-pulse ${6 + i * 2}s ease-in-out infinite;
      animation-delay:${i * 2}s;
    `;
    document.body.appendChild(ring);
  }
})();

// CSS for twinkle + radar
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes twinkle {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.4); }
  }
  @keyframes radar-pulse {
    0% { transform: scale(0.8); opacity: 0; }
    20% { opacity: 0.06; }
    80% { opacity: 0.02; }
    100% { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);
const panelData = [
  {
    title: "Panel Básico",
    desc: "3 clases de aimbots: IA, Rage, Velocity. Todas las ESP líneas + Norecoil.",
    img: "Imagenes/Basico.png",
    category: "panel",
    badge: "Básico",
    stars: 1,
    tag: "Ideal para empezar"
  },
  {
    title: "Panel Supreme",
    desc: "Panel Supreme con aimbots IA, Rage, Velocity + ESP líneas + Norecoil + funciones premium.",
    img: "Imagenes/Supreme.png",
    category: "panel",
    badge: "Supreme",
    stars: 3,
    tag: "El favorito de los pros"
  },
  {
    title: "Proyecto Básico",
    desc: "Aimbot básico + ESP líneas. Precio: $5 USD.",
    img: "Imagenes/Basico.jpg",
    category: "proyecto",
    badge: "$5 USD",
    stars: 1,
    tag: "Accesible y funcional"
  },
  {
    title: "Proyecto Supreme",
    desc: "Aimbot Supreme + ESP líneas. Precio: $10 USD.",
    img: "Imagenes/Supre-proyecto.png",
    category: "proyecto",
    badge: "$10 USD",
    stars: 3,
    tag: "Más potencia de juego"
  },
  {
    title: "Proyecto Extremer",
    desc: "Aimbot Extremer + ESP líneas. Precio: $15 USD.",
    img: "https://placehold.co/400x300/1a1a24/00d4ff?text=Proyecto+Extremer",
    category: "proyecto",
    badge: "$15 USD",
    stars: 5,
    tag: "Máximo rendimiento"
  }
];

// ===== PAGE LOADER =====
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) setTimeout(() => loader.classList.add("hidden"), 400);
});

// ===== PARTICLES (Canvas) =====
(function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const count = Math.min(120, Math.floor(w * 0.06));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 1.2,
      dy: (Math.random() - 0.5) * 1.2,
      hue: Math.random() * 60 + 220,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      const hue = (p.hue + Date.now() * 0.03) % 360;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue}, 80%, 60%, 0.5)`;
      ctx.fill();
    });

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.2;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `hsla(${(particles[i].hue + particles[j].hue) / 2}, 70%, 60%, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

// ===== LANTERN =====
(function initLantern() {
  const lantern = document.getElementById("lantern");
  if (!lantern) return;
  document.addEventListener("mousemove", (e) => {
    lantern.style.left = e.clientX + "px";
    lantern.style.top = e.clientY + "px";
  });
  document.addEventListener("mouseleave", () => {
    lantern.style.opacity = 0;
  });
  document.addEventListener("mouseenter", () => {
    lantern.style.opacity = 1;
  });
})();

// ===== CLICK PARTICLES =====
function spawnParticles(x, y, color1, color2) {
  const colors = ["#7b2ffc", "#ff006e", "#00f5ff", "#ffd700"];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("div");
    el.className = "click-particle";
    const size = Math.random() * 6 + 3;
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--dx", (Math.random() - 0.5) * 120 + "px");
    el.style.setProperty("--dy", (Math.random() - 0.5) * 120 + "px");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
}

document.addEventListener("click", (e) => {
  spawnParticles(e.clientX, e.clientY);
});

// ===== CARDS =====
const panelGrid = document.getElementById("panelGrid");
const proyectosGrid = document.getElementById("proyectosGrid");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalInfo = document.getElementById("modalInfo");
const closeBtn = document.getElementById("closeModal");

function starsHTML(n) {
  return "⭐".repeat(n);
}

function createCard(item, i) {
  const card = document.createElement("div");
  card.className = "card reveal";
  card.innerHTML = `
    <div class="skeleton" style="height:200px;width:100%;position:absolute;top:0;z-index:0;"></div>
    <span class="badge">${item.badge}</span>
    <span class="stars">${starsHTML(item.stars)}</span>
    <img src="${item.img}" alt="${item.title}" loading="lazy" style="position:relative;z-index:1;" onload="this.previousElementSibling.previousElementSibling.style.display='none'">
    <div class="info">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <span class="card-tag">${item.tag}</span>
      <div class="verify-badge"><span class="check">✓</span> 100% Funcional</div>
    </div>
  `;

  // 3D Tilt
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });

  card.addEventListener("click", () => openModal(i));
  return card;
}

panelData.forEach((item, i) => {
  const card = createCard(item, i);
  if (item.category === "panel") {
    panelGrid.appendChild(card);
  } else {
    proyectosGrid.appendChild(card);
  }
});

function openModal(i) {
  const item = panelData[i];
  modalImg.src = item.img;
  modalImg.alt = item.title;
  modalInfo.innerHTML = `<h2>${starsHTML(item.stars)} ${item.title}</h2><p>${item.desc}</p><p style="margin-top:0.8rem;color:#00f5ff;font-weight:600;">${item.tag}</p>`;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== TABS =====
const tabs = document.querySelectorAll(".tab");
const sections = {
  paneles: document.getElementById("paneles"),
  proyectos: document.getElementById("proyectos"),
  gratis: document.getElementById("gratis"),
  proyectosgratis: document.getElementById("proyectosgratis"),
  requerimientos: document.getElementById("requerimientos"),
  custom: document.getElementById("custom"),
  faq: document.getElementById("faq"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
    const target = sections[tab.dataset.section];
    if (target) target.classList.add("active");
    navMenu.querySelectorAll("li").forEach((li) => li.classList.toggle("active", li.dataset.section === tab.dataset.section));
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  });
});

// ===== NAV =====
const navMenu = document.getElementById("navMenu");
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => { navMenu.classList.toggle("open"); });

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

navMenu.querySelectorAll("li").forEach((li) => {
  li.addEventListener("click", () => {
    navMenu.querySelectorAll("li").forEach((l) => l.classList.remove("active"));
    li.classList.add("active");
    navMenu.classList.remove("open");
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(li.dataset.section);
    if (target) target.classList.add("active");
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.section === li.dataset.section));
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  });
});

// ===== FAQ =====
document.querySelectorAll(".faq-question").forEach((q) => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
});

// ===== CUSTOM =====
const aimbotCheckboxes = document.querySelectorAll("#aimbotList .c-check input");
const extraCheckboxes = document.querySelectorAll(".custom-col .c-check input");
const customOptCheck = document.getElementById("customOptCheck");
const customOptText = document.getElementById("customOptText");
const tipoRadios = document.querySelectorAll('input[name="tipo"]');
const resumenDetalle = document.getElementById("resumenDetalle");
const totalPrecio = document.getElementById("totalPrecio");
const btnComprar = document.getElementById("btnComprar");
const btnSelectAll = document.getElementById("btnSelectAll");
const toast = document.getElementById("toast");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");

const aimbotNames = [
  "Aimbot Closest","Aimbot Low HP","Aimbot Jitter","Aimbot Human",
  "Aimbot Dynamic Fov","Aimbot Target Cycle","Aimbot Auto Fire",
  "Aimbot Bone Aim","Aimbot Mouse Aim","Aimbot Headshot","Aimbot Crosshair"
];

const supremeNames = [
  "WallHack", "VisionHack V2", "Scope 2X Full Safe",
  "Scope 4X Full Safe", "Camera Left", "Speed External V2", "Vision 10X"
];

const extraPrecios = {
  "Todas las ESP Líneas": 0.50,
  "Norecoil": 0.30,
};

function loadState() {
  const saved = localStorage.getItem("ffpanel_custom");
  if (!saved) return;
  try {
    const state = JSON.parse(saved);
    extraCheckboxes.forEach((cb) => {
      if (state[cb.value] !== undefined) cb.checked = state[cb.value];
    });
    if (state.tipo) {
      const radio = document.querySelector(`input[name="tipo"][value="${state.tipo}"]`);
      if (radio) radio.checked = true;
    }
  } catch(e) {}
}

function saveState() {
  const state = {};
  extraCheckboxes.forEach((cb) => { state[cb.value] = cb.checked; });
  const tipo = document.querySelector('input[name="tipo"]:checked');
  if (tipo) state.tipo = tipo.value;
  localStorage.setItem("ffpanel_custom", JSON.stringify(state));
}

function actualizarResumen() {
  const tipo = document.querySelector('input[name="tipo"]:checked');
  let total = 0;
  const lines = [];
  const isSupreme = tipo && tipo.value === "supreme";
  const extrasContainer = document.getElementById("supremeExtras");

  // Toggle Supreme extras visibility
  if (extrasContainer) {
    extrasContainer.classList.toggle("visible", isSupreme);
  }

  let baseItems = 1; // tipo
  let checkedCount = 0;

  if (tipo) {
    const basePrice = isSupreme ? 7.50 : 3.00;
    total += basePrice;
    const label = isSupreme ? "Panel Supreme ⭐⭐⭐" : "Panel Básico";
    lines.push(`<div class="resumen-item"><span>${label}</span><span>$${basePrice.toFixed(2)}</span></div>`);
    checkedCount++;
  }

  let aimbotCount = 0;
  aimbotCheckboxes.forEach((cb) => { if (cb.checked) aimbotCount++; });
  const aimbotTotal = aimbotCount * 0.20;
  total += aimbotTotal;
  if (aimbotCount > 0) {
    lines.push(`<div class="resumen-item"><span>Aimbots (${aimbotCount}/11)</span><span>$${aimbotTotal.toFixed(2)}</span></div>`);
  }
  checkedCount += aimbotCount;

  extraCheckboxes.forEach((cb) => {
    if (cb === customOptCheck || aimbotNames.includes(cb.value) || supremeNames.includes(cb.value)) return;
    if (cb.checked) {
      const price = extraPrecios[cb.value] || 0;
      total += price;
      lines.push(`<div class="resumen-item"><span>${cb.value}</span><span>$${price.toFixed(2)}</span></div>`);
      checkedCount++;
    }
  });

  // Supreme exclusive extras (free / included in Supreme)
  if (isSupreme) {
    extraCheckboxes.forEach((cb) => {
      if (!supremeNames.includes(cb.value)) return;
      if (cb.checked) {
        lines.push(`<div class="resumen-item"><span>${cb.value}</span><span style="color:#ff0080;">Incluido</span></div>`);
        checkedCount++;
      }
    });
  }

  if (customOptCheck && customOptCheck.checked && customOptText.value.trim()) {
    lines.push(`<div class="resumen-item"><span>${customOptText.value.trim()}</span><span>A consultar</span></div>`);
    checkedCount++;
  }

  resumenDetalle.innerHTML = lines.join("") || '<div class="resumen-item" style="justify-content:center;color:#666;">No seleccionaste nada aún</div>';
  totalPrecio.textContent = `$${total.toFixed(2)} USD`;

  const maxItems = isSupreme ? 22 : 15; // tipo(1) + aimbots(11) + extras(2) + custom(1) + supreme(7)
  const pct = Math.min(100, Math.round((checkedCount / maxItems) * 100));
  progressFill.style.width = pct + "%";
  progressLabel.textContent = `Panel ${pct}% completado`;

  saveState();
}

// Select All
let allSelected = true;
btnSelectAll.addEventListener("click", () => {
  allSelected = !allSelected;
  aimbotCheckboxes.forEach((cb) => { cb.checked = allSelected; });
  btnSelectAll.textContent = allSelected ? "Pack Completo" : "Deseleccionar";
  actualizarResumen();
});

extraCheckboxes.forEach((cb) => cb.addEventListener("change", actualizarResumen));
tipoRadios.forEach((r) => r.addEventListener("change", actualizarResumen));

customOptCheck.addEventListener("change", () => {
  customOptText.disabled = !customOptCheck.checked;
  if (!customOptCheck.checked) customOptText.value = "";
  actualizarResumen();
});

customOptText.addEventListener("input", actualizarResumen);

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

btnComprar.addEventListener("click", () => {
  const isSupreme = document.querySelector('input[name="tipo"]:checked')?.value === "supreme";
  const anyChecked = Array.from(extraCheckboxes).some((cb) => {
    if (cb === customOptCheck) return false;
    if (!isSupreme && supremeNames.includes(cb.value)) return false;
    return cb.checked;
  });
  if (!anyChecked && !customOptCheck.checked) {
    showToast("Seleccioná al menos una característica antes de solicitar");
    return;
  }

  const parts = [];
  const tipo = document.querySelector('input[name="tipo"]:checked');
  if (tipo) {
    const basePrice = tipo.value === "basico" ? 3.00 : 8.00;
    parts.push(`Tipo: ${tipo.value === "supreme" ? "Panel Supreme" : "Panel Básico"} ($${basePrice.toFixed(2)})`);
  }

  const aimbots = Array.from(aimbotCheckboxes).filter(cb => cb.checked).map(cb => cb.value.replace("Aimbot ", ""));
  if (aimbots.length > 0) parts.push(`Aimbots (${aimbots.length}/11): ${aimbots.join(", ")}`);

  const extras = [];
  extraCheckboxes.forEach((cb) => {
    if (cb === customOptCheck || aimbotNames.includes(cb.value) || supremeNames.includes(cb.value)) return;
    if (cb.checked) {
      const price = extraPrecios[cb.value];
      extras.push(price ? `${cb.value} ($${price.toFixed(2)})` : cb.value);
    }
  });
  if (extras.length > 0) parts.push(`Extras: ${extras.join(", ")}`);

  // Supreme exclusives
  const supremeSelected = Array.from(extraCheckboxes).filter(cb => supremeNames.includes(cb.value) && cb.checked).map(cb => cb.value);
  if (supremeSelected.length > 0) {
    parts.push(`Supreme+: ${supremeSelected.join(", ")}`);
  }

  if (customOptCheck.checked && customOptText.value.trim()) {
    parts.push(`Otra opción: ${customOptText.value.trim()}`);
  }

  parts.push(`Total: ${totalPrecio.textContent}`);

  const mensaje = encodeURIComponent(`Hola, quiero solicitar un panel:\n\n${parts.join("\n")}`);
  window.open(`https://wa.me/573248990589?text=${mensaje}`, "_blank");
});

// Init
loadState();
allSelected = Array.from(aimbotCheckboxes).every(cb => cb.checked);
btnSelectAll.textContent = allSelected ? "Pack Completo" : "Seleccionar Todos";
actualizarResumen();

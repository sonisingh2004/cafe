(() => {
// ---------------------------------------------------------------------------
// 1. Theme Toggle (Light / Dark)
// ---------------------------------------------------------------------------
const rootEl = document.documentElement;
const themeBtn = document.getElementById("theme-btn");
const themeIcon = document.getElementById("theme-icon");

function getCurrentTheme() {
  const attr = rootEl.getAttribute("data-theme");
  if (attr) return attr;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeUI(theme) {
  themeIcon.innerHTML = theme === "dark"
    ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
}

themeBtn.addEventListener("click", () => {
  const next = getCurrentTheme() === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", next);
  applyThemeUI(next);
  try {
    localStorage.setItem("monsoon-cup-theme", next);
  } catch {
    // Keep the current page usable when browser storage is blocked.
  }
});
applyThemeUI(getCurrentTheme());

// ---------------------------------------------------------------------------
// 2. Reservation & Newsletter Form Feedback
// ---------------------------------------------------------------------------
const dateInput = document.getElementById("res-date");
if (dateInput) dateInput.valueAsDate = new Date();

document.getElementById("reserve-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const whatsappNumber = (e.currentTarget.dataset.whatsapp || "").replace(/\D/g, "");
  const name = document.getElementById("res-name").value.trim() || "Guest";
  const email = document.getElementById("res-email").value.trim();
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  const guests = document.getElementById("res-guests").value;
  const seat = document.getElementById("res-seat").value;
  const notes = document.getElementById("res-notes").value.trim();

  const lines = [
    "Hello Monsoon Cup Café! I'd like to reserve a table:",
    `• Name: ${name}`,
    email ? `• Email: ${email}` : null,
    date ? `• Date: ${date}` : null,
    `• Time: ${time}`,
    `• Guests: ${guests} ${guests === "1" ? "guest" : "guests"}`,
    `• Seating: ${seat}`,
    notes ? `• Note: ${notes}` : null
  ].filter(Boolean);

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  const msg = document.getElementById("reserve-msg");
  msg.textContent = "";
  msg.append(
    `Table request prepared for ${name} (${guests} ${guests === "1" ? "guest" : "guests"}) at ${time} — ${seat}. `,
  );
  const link = document.createElement("a");
  link.href = waUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Send on WhatsApp →";
  link.style.fontWeight = "700";
  link.style.textDecoration = "underline";
  msg.append(link);

  msg.classList.add("show");
  e.target.reset();
  if (dateInput) dateInput.valueAsDate = new Date();
});

document.getElementById("newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.getElementById("nl-msg");
  msg.textContent = "Subscribed! See you in the next Roast Dispatch.";
  msg.classList.add("show");
  e.target.reset();
});

// ---------------------------------------------------------------------------
// 3. Interactive Vinyl Record Player (Café Jazz MP3 Track)
// ---------------------------------------------------------------------------
(function initVinylPlayer() {
  const vinylBtn = document.getElementById("vinyl-btn");
  const vinylPlayer = document.getElementById("vinyl-player");
  const statusText = document.getElementById("vinyl-status-text");
  const hintText = document.getElementById("vinyl-hint");
  if (!vinylBtn || !vinylPlayer || !statusText || !hintText) return;

  const track = new Audio("/cafe-music.mp3?v=2");
  track.loop = true;
  track.preload = "auto";
  track.volume = 0;

  let isPlaying = false;
  let fadeRaf = null;

  function fadeVolume(target, durationMs, onDone) {
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const startVol = track.volume;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      track.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * t));
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else {
        fadeRaf = null;
        if (onDone) onDone();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  vinylBtn.addEventListener("click", async () => {
    try {
      isPlaying = !isPlaying;
      vinylBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
      vinylPlayer.classList.toggle("is-playing", isPlaying);

      if (isPlaying) {
        await track.play();
        fadeVolume(0.55, 450);
        statusText.textContent = "Playing · Café Piano";
        hintText.textContent = "Tap disc to pause";
      } else {
        fadeVolume(0, 300, () => {
          if (!isPlaying) track.pause();
        });
        statusText.textContent = "Paused · Click disc";
        hintText.textContent = "Tap to play café music";
      }
    } catch (err) {
      isPlaying = false;
      vinylBtn.setAttribute("aria-pressed", "false");
      vinylPlayer.classList.remove("is-playing");
      statusText.textContent = "Audio unavailable";
    }
  });
})();

// ---------------------------------------------------------------------------
// 4. Subtle Monsoon Rain Canvas
// ---------------------------------------------------------------------------
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
(function initRain() {
  const canvas = document.getElementById("rain-canvas");
  if (!canvas || calm) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const drops = [];
  const COUNT = 52;

  function resizeRain() {
    w = canvas.width = window.innerWidth * Math.min(devicePixelRatio, 1.5);
    h = canvas.height = window.innerHeight * Math.min(devicePixelRatio, 1.5);
  }
  resizeRain();
  window.addEventListener("resize", resizeRain);

  for (let i = 0; i < COUNT; i++) {
    drops.push({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 26 + Math.random() * 44,
      speed: 3.4 + Math.random() * 4.2,
      width: 0.7 + Math.random() * 0.85,
      alpha: 0.16 + Math.random() * 0.28
    });
  }

  function drawRain() {
    ctx.clearRect(0, 0, w, h);
    const isDark = getCurrentTheme() === "dark";
    ctx.strokeStyle = isDark ? "rgba(217, 198, 178, 0.22)" : "rgba(92, 68, 52, 0.16)";
    ctx.lineCap = "round";

    for (const d of drops) {
      ctx.globalAlpha = d.alpha;
      ctx.lineWidth = d.width;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.len * 0.14, d.y + d.len);
      ctx.stroke();

      d.y += d.speed;
      d.x -= d.speed * 0.14;
      if (d.y > h + d.len) {
        d.y = -d.len;
        d.x = Math.random() * (w + 160);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawRain);
  }
  requestAnimationFrame(drawRain);
})();

// ---------------------------------------------------------------------------
// 5. Interactive Brewing Menu with Category Tabs & Espresso Ring Stamp
// ---------------------------------------------------------------------------
const drinks = [
  {
    id: "filter",
    category: "coffee",
    name: "Filter coffee",
    desc: "South Indian brass-filter decoction with frothed milk",
    notes: "Jaggery · Roasted Nut",
    price: 90,
    image: "/drinks/filter.jpg",
    colorHex: 0x8a4f24,
    swatch: "radial-gradient(circle at 35% 30%, #f2d4b1, #8a4f24 62%, #592e12)",
    roughness: 0.24,
    clearcoat: 0.55
  },
  {
    id: "espresso",
    category: "coffee",
    name: "Espresso",
    desc: "A short, dark double shot pulled under thick crema",
    notes: "Dark Cocoa · Molasses",
    price: 110,
    image: "/drinks/espresso.jpg",
    colorHex: 0x2a1208,
    swatch: "radial-gradient(circle at 38% 32%, #8b4a1e, #361708 58%, #180802)",
    roughness: 0.14,
    clearcoat: 0.85
  },
  {
    id: "cappuccino",
    category: "coffee",
    name: "Cappuccino",
    desc: "Rich espresso folded beneath velvety microfoam art",
    notes: "Toasted Cream · Caramel",
    price: 160,
    image: "/drinks/cappuccino.jpg",
    colorHex: 0xd9b183,
    swatch: "radial-gradient(circle at 40% 35%, #fff6e8, #d9b183 65%, #9c6a3e)",
    roughness: 0.42,
    clearcoat: 0.18
  },
  {
    id: "chai",
    category: "tea",
    name: "Masala chai",
    desc: "Crushed ginger and green cardamom boiled with milk",
    notes: "Warm Spice · Honey",
    price: 60,
    image: "/drinks/chai.jpg",
    colorHex: 0xb8763e,
    swatch: "radial-gradient(circle at 35% 32%, #e6b888, #b8763e 65%, #7c4921)",
    roughness: 0.22,
    clearcoat: 0.6
  },
  {
    id: "matcha",
    category: "tea",
    name: "Matcha latte",
    desc: "Ceremonial green tea whisked into silky warm milk",
    notes: "Sweet Grass · Umami",
    price: 190,
    image: "/drinks/matcha.jpg",
    colorHex: 0x7a9e3e,
    swatch: "radial-gradient(circle at 38% 32%, #eef4d6, #7a9e3e 64%, #4f6b24)",
    roughness: 0.36,
    clearcoat: 0.28
  },
  {
    id: "coldbrew",
    category: "coffee",
    iced: true,
    name: "Estate cold brew",
    desc: "18-hour slow-steeped Chikmagalur Peaberry over clear ice",
    notes: "Cacao Nib · Dried Fig",
    price: 150,
    image: "/drinks/coldbrew.jpg",
    colorHex: 0x3b1d0e,
    swatch: "radial-gradient(circle at 36% 32%, #7a4221, #3b1d0e 64%, #1d0c04)",
    roughness: 0.12,
    clearcoat: 0.9
  }
];

const espressoRingSVG = `
  <svg class="espresso-ring" viewBox="0 0 180 180" fill="none" aria-hidden="true">
    <circle cx="90" cy="90" r="64" stroke="currentColor" stroke-width="5" stroke-opacity="0.55" stroke-dasharray="140 6 95 4 160 8"/>
    <circle cx="92" cy="88" r="60" stroke="currentColor" stroke-width="2.5" stroke-opacity="0.72" stroke-dasharray="80 5 110 12 90 6"/>
    <circle cx="88" cy="91" r="66.5" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.4" stroke-dasharray="45 14 72 8 60 10"/>
    <circle cx="38" cy="48" r="2.2" fill="currentColor" fill-opacity="0.55"/>
    <circle cx="142" cy="38" r="1.6" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="154" cy="128" r="2.6" fill="currentColor" fill-opacity="0.5"/>
    <circle cx="44" cy="136" r="1.8" fill="currentColor" fill-opacity="0.42"/>
  </svg>
`;

const drinkStorageKey = "monsoon-cup-drink";
let selectedDrink = drinks[0];
try {
  const savedDrinkId = localStorage.getItem(drinkStorageKey);
  selectedDrink = drinks.find(drink => drink.id === savedDrinkId) ?? selectedDrink;
} catch {
  // Use the default drink when browser storage is blocked.
}
let selectDrink3D = () => {};
const listEl = document.getElementById("list");
const nowEl = document.getElementById("now");

function updateDrinkLabel() {
  if (nowEl) {
    nowEl.textContent = "In the cup now: " + selectedDrink.name.toLowerCase() + ".";
  }
}
updateDrinkLabel();

function renderMenu(filter = "all") {
  if (!listEl) return;
  listEl.innerHTML = "";
  const visible = filter === "all" ? drinks : drinks.filter(d => d.category === filter);
  visible.forEach(drink => {
    const isActive = drink.id === selectedDrink.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "drink-card";
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    btn.innerHTML = `
      ${espressoRingSVG}
      <div class="relative z-[1] flex items-start gap-[14px]">
        <img
          src="${drink.image}"
          alt="${drink.name}"
          loading="lazy"
          class="drink-thumb"
        />
        <div class="min-w-0 flex-1">
          <div class="mb-[6px] flex items-baseline justify-between gap-[10px]">
            <div class="drink-title font-editorial text-[1.28rem] leading-[1.2]">${drink.name}</div>
            <div class="drink-price shrink-0 font-editorial text-[1.15rem] leading-none text-cafe-ink">₹${drink.price}</div>
          </div>
          <div class="drink-desc text-[0.88rem] leading-[1.45] text-cafe-muted">${drink.desc}</div>
        </div>
      </div>
      <div class="relative z-[1] flex items-center justify-between pt-[12px] [border-top:1px_dashed_var(--line)]">
        <span class="drink-notes text-[0.75rem] font-semibold tracking-[0.04em] uppercase text-cafe-brass">${drink.notes}</span>
        ${isActive
          ? '<span class="inline-flex items-center gap-[6px] text-[0.74rem] font-bold tracking-[0.06em] uppercase text-cafe-terracotta"><span class="size-[6px] rounded-[50%] bg-cafe-terracotta"></span>In cup</span>'
          : '<span class="text-[0.74rem] font-semibold tracking-[0.05em] uppercase text-cafe-muted">Pour →</span>'}
      </div>
    `;
    btn.onclick = () => {
      selectedDrink = drink;
      updateDrinkLabel();
      try {
        localStorage.setItem(drinkStorageKey, drink.id);
      } catch {
        // Drink selection still works for the current page.
      }
      selectDrink3D(drink);
      renderMenu(filter);
      document.getElementById("stage").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    listEl.appendChild(btn);
  });
}

document.querySelectorAll(".tab-btn").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(t => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.filter);
  });
});

renderMenu("all");

// ---------------------------------------------------------------------------
// 6. Procedural Textures for Realistic 3D Three.js Cup
// ---------------------------------------------------------------------------
function makeCeramicTextures() {
  const size = 512;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d");

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const wave = Math.sin(y * 0.22) * 8 + Math.sin(y * 0.71) * 4 + (Math.random() - 0.5) * 4;
    const v = Math.max(0, Math.min(255, Math.round(128 + wave)));
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(0, y, size, 1);
  }

  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = Math.random() > 0.5 ? 162 : 96;
    bctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    bctx.beginPath();
    bctx.arc(x, y, Math.random() * 1.4, 0, Math.PI * 2);
    bctx.fill();
  }

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(2, 1.5);
  return { bumpTex };
}

function makeWoodCoasterTextures() {
  const size = 512;
  const woodCanvas = document.createElement("canvas");
  const grainCanvas = document.createElement("canvas");
  woodCanvas.width = woodCanvas.height = grainCanvas.width = grainCanvas.height = size;
  const woodContext = woodCanvas.getContext("2d");
  const grainContext = grainCanvas.getContext("2d");
  const wood = woodContext.createImageData(size, size);
  const bump = grainContext.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // The growth rings bend gently along the grain instead of repeating in straight bands.
      const grainY = y + 9 * Math.sin(x / 117 + y / 151)
        + 3 * Math.sin(x / 54 - y / 84) + 1.1 * Math.sin(x / 24 + y / 39);
      const broad = Math.sin(grainY * 0.095 + Math.sin(grainY * 0.038)) * 9;
      const fine = Math.sin(grainY * 0.49 + Math.sin(x / 37)) * 3.5;
      const pore = Math.pow(Math.max(0, Math.cos(grainY * 1.04)), 10)
        * Math.max(0, Math.sin(x * 0.084 + y * 0.61));
      const variation = broad + fine - pore * 20 + 4 * Math.sin(x / 102 + y / 64);
      const index = (y * size + x) * 4;
      wood.data[index] = 130 + variation;
      wood.data[index + 1] = 90 + variation * 0.81;
      wood.data[index + 2] = 62 + variation * 0.58;
      wood.data[index + 3] = 255;
      const relief = 134 + fine * 2.5 - pore * 43;
      bump.data[index] = bump.data[index + 1] = bump.data[index + 2] = relief;
      bump.data[index + 3] = 255;
    }
  }

  woodContext.putImageData(wood, 0, 0);
  grainContext.putImageData(bump, 0, 0);
  const color = new THREE.CanvasTexture(woodCanvas);
  color.encoding = THREE.sRGBEncoding;
  return { color, bump: new THREE.CanvasTexture(grainCanvas) };
}

function makeSaucerGlazeTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const center = size / 2;
  const glaze = ctx.createRadialGradient(center, center, 0, center, center, center);
  glaze.addColorStop(0, "#d9d0c1");
  glaze.addColorStop(0.37, "#d9d0c1");
  glaze.addColorStop(0.49, "#e6ded1");
  glaze.addColorStop(0.86, "#eae2d6");
  glaze.addColorStop(1, "#dfd4c4");
  ctx.fillStyle = glaze;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1750; i++) {
    const x = (i * 79.541) % size;
    const y = (i * 137.239) % size;
    ctx.fillStyle = i % 6 === 0 ? "rgba(98, 74, 53, 0.22)" : "rgba(151, 124, 95, 0.14)";
    ctx.beginPath();
    ctx.ellipse(x, y, 0.35 + (i % 6) * 0.13, 0.36, i * 0.49, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  return texture;
}

function makeDrinkTexture(id, registerArtReveal) {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  let ctx = c.getContext("2d");
  let artLayer;
  const cx = size / 2, cy = size / 2, R = size / 2;

  function paintBubbles(count, spread, maxRadius) {
    for (let i = 0; i < count; i++) {
      const [angle, distance] = spread(i);
      const x = cx + Math.cos(angle) * distance;
      const y = cy + Math.sin(angle) * distance;
      const radius = 0.45 + Math.pow(Math.random(), 3) * maxRadius;
      const shade = ctx.createRadialGradient(
        x - radius * 0.24, y - radius * 0.34, 0,
        x, y, radius
      );
      shade.addColorStop(0, "rgba(255, 228, 185, 0.54)");
      shade.addColorStop(0.47, "rgba(211, 153, 95, 0.22)");
      shade.addColorStop(0.76, "rgba(89, 42, 20, 0.54)");
      shade.addColorStop(0.94, "rgba(245, 195, 131, 0.45)");
      shade.addColorStop(1, "rgba(245, 195, 131, 0)");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (id === "filter" || id === "espresso") {
    const milky = id === "filter";
    const g = ctx.createRadialGradient(cx - 28, cy - 40, 14, cx, cy, R);
    g.addColorStop(0, milky ? "#aa6637" : "#8a4821");
    g.addColorStop(0.63, milky ? "#955229" : "#613115");
    g.addColorStop(0.91, milky ? "#763e22" : "#45200d");
    g.addColorStop(1, milky ? "#572b16" : "#30150a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);

    // Layer translucent patches into soft crema swirls rather than hard spots.
    for (let i = 0; i < 420; i++) {
      const angle = i * 0.145;
      const distance = 12 + i % 130 * 1.68 + (Math.random() - 0.5) * 22;
      const x = cx + Math.cos(angle) * distance;
      const y = cy + Math.sin(angle) * distance;
      const radius = 8 + Math.random() * 32;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, milky ? "rgba(228, 163, 97, 0.12)" : "rgba(212, 128, 62, 0.13)");
      glow.addColorStop(1, "rgba(213, 147, 74, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    paintBubbles(milky ? 760 : 470, i => {
      const angle = Math.random() * Math.PI * 2;
      const alongRim = i % 4 !== 0;
      const ringWobble = Math.sin(angle * 5) * 0.029 + Math.cos(angle * 9) * 0.015;
      const distance = alongRim
        ? R * (0.86 + ringWobble + Math.random() * 0.081)
        : R * Math.sqrt(Math.random()) * 0.89;
      return [angle, distance];
    }, milky ? 4.2 : 3.2);
  } else if (id === "cappuccino") {
    const crema = ctx.createRadialGradient(cx - 42, cy - 30, 30, cx, cy, R);
    crema.addColorStop(0, "#b97649");
    crema.addColorStop(0.54, "#ab6738");
    crema.addColorStop(0.88, "#8e4928");
    crema.addColorStop(1, "#653019");
    ctx.fillStyle = crema;
    ctx.fillRect(0, 0, size, size);

    // Broken, translucent crema bands follow the pour around the rim.
    for (let i = 0; i < 38; i++) {
      const angle = i * 2.399;
      const radius = 176 + (i % 7) * 8;
      ctx.strokeStyle = i % 3 ? "rgba(220, 156, 99, 0.13)" : "rgba(91, 40, 20, 0.13)";
      ctx.lineWidth = 1.5 + i % 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(cx + Math.sin(i) * 8, cy - 8, radius, radius * 0.93, -0.18, angle, angle + 0.35 + i % 4 * 0.12);
      ctx.stroke();
    }

    paintBubbles(530, i => {
      const angle = Math.random() * Math.PI * 2;
      return [angle, R * (i % 3 ? 0.85 + Math.random() * 0.105 : Math.sqrt(Math.random()) * 0.86)];
    }, 1.75);
    artLayer = document.createElement("canvas");
    artLayer.width = artLayer.height = size;
    ctx = artLayer.getContext("2d");
    ctx.save();
    ctx.translate(cx - 5, cy + 5);
    ctx.rotate(-0.15);
    const foam = ctx.createLinearGradient(-120, 0, 130, 0);
    foam.addColorStop(0, "#d4a275");
    foam.addColorStop(0.24, "#ecd4b5");
    foam.addColorStop(0.53, "#f4e3cd");
    foam.addColorStop(0.76, "#ecd2b0");
    foam.addColorStop(1, "#c99161");
    ctx.fillStyle = foam;
    ctx.shadowColor = "rgba(239, 199, 155, 0.42)";
    ctx.shadowBlur = 4;

    // Tapered leaves retain curved crema gaps between pours.
    for (let i = 0; i < 8; i++) {
      const y = 103 - i * 23;
      const width = 130 - i * 12;
      const lean = Math.sin(i * 0.83) * 5 + i * 0.7;
      ctx.beginPath();
      ctx.moveTo(lean, y + 15);
      ctx.bezierCurveTo(-width * 0.66, y + 19, -width, y - 3, -width * 0.95, y - 20);
      ctx.bezierCurveTo(-width * 0.77, y - 12, -width * 0.43, y + 6, lean, y + 3);
      ctx.bezierCurveTo(width * 0.45, y + 1, width * 0.78, y - 15, width * 0.91, y - 24);
      ctx.bezierCurveTo(width, y - 11, width * 0.65, y + 17, lean, y + 15);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(8, -72);
    ctx.bezierCurveTo(-62, -105, -22, -158, 4, -126);
    ctx.bezierCurveTo(34, -158, 68, -115, 8, -72);
    ctx.fill();
    ctx.strokeStyle = "#e6c7a2";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-5, 125);
    ctx.bezierCurveTo(3, 75, -9, -34, 8, -102);
    ctx.stroke();
    ctx.restore();

  } else if (id === "chai") {
    const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, R);
    g.addColorStop(0, "#d49a62");
    g.addColorStop(0.55, "#b8763e");
    g.addColorStop(0.9, "#8c5124");
    g.addColorStop(1, "#6b3915");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 40; i++) {
      const r = 40 + i * 4.5;
      ctx.strokeStyle = `rgba(252, 235, 210, ${0.06 + (i % 5) * 0.025})`;
      ctx.lineWidth = 3 + (i % 4) * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, i * 0.6, i * 0.6 + 1.8);
      ctx.stroke();
    }
    for (let i = 0; i < 120; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = Math.random() * R * 0.85;
      ctx.fillStyle = Math.random() > 0.35 ? "rgba(72, 34, 12, 0.5)" : "rgba(122, 134, 62, 0.55)";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 0.9 + Math.random() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === "coldbrew") {
    const coffee = ctx.createRadialGradient(cx - 43, cy - 54, 12, cx, cy, R);
    coffee.addColorStop(0, "#d5a275");
    coffee.addColorStop(0.46, "#bd8759");
    coffee.addColorStop(0.9, "#a47147");
    coffee.addColorStop(1, "#bc8c61");
    ctx.fillStyle = coffee;
    ctx.fillRect(0, 0, size, size);
    // A thin translucent foam film collects around the edge of the coffee.
    const foamFilm = ctx.createRadialGradient(cx - 5, cy + 3, R * 0.62, cx, cy, R);
    foamFilm.addColorStop(0, "rgba(244, 220, 186, 0)");
    foamFilm.addColorStop(0.62, "rgba(244, 220, 186, 0.12)");
    foamFilm.addColorStop(0.94, "rgba(244, 220, 186, 0.35)");
    foamFilm.addColorStop(1, "rgba(221, 190, 149, 0.13)");
    ctx.fillStyle = foamFilm;
    ctx.fillRect(0, 0, size, size);
    paintBubbles(460, i => {
      const angle = Math.random() * Math.PI * 2;
      const rim = 0.9 + 0.025 * Math.sin(angle * 6) + Math.random() * 0.062;
      return [angle, R * (i % 9 ? rim : Math.sqrt(Math.random()) * 0.8)];
    }, 4.5);
  } else if (id === "matcha") {
    const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, R);
    g.addColorStop(0, "#8eb24a");
    g.addColorStop(0.65, "#6f8f34");
    g.addColorStop(1, "#4e6720");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 80; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = Math.random() * R * 0.82;
      ctx.fillStyle = "rgba(235, 245, 210, 0.12)";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 8 + Math.random() * 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.save();
    ctx.translate(cx, cy + 12);
    ctx.fillStyle = "rgba(248, 250, 238, 0.94)";
    ctx.beginPath();
    ctx.moveTo(0, 108);
    ctx.bezierCurveTo(-150, 12, -135, -130, 0, -52);
    ctx.bezierCurveTo(135, -130, 150, 12, 0, 108);
    ctx.fill();
    ctx.fillStyle = "rgba(116, 150, 56, 0.8)";
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(-48, -18, -42, -72, 0, -34);
    ctx.bezierCurveTo(42, -72, 48, -18, 0, 18);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(c);
  if (id === "filter" || id === "espresso" || id === "cappuccino" || id === "coldbrew") {
    texture.encoding = THREE.sRGBEncoding;
  }
  if (artLayer) {
    const surface = c.getContext("2d");
    const crema = surface.getImageData(0, 0, size, size);
    const revealLayer = document.createElement("canvas");
    revealLayer.width = revealLayer.height = size;
    const reveal = revealLayer.getContext("2d");
    let lastStep = 0;

    registerArtReveal(progress => {
      const step = Math.round(progress * 36);
      if (step === lastStep) return;
      lastStep = step;
      surface.putImageData(crema, 0, 0);

      if (step === 36) {
        surface.drawImage(artLayer, 0, 0);
      } else if (step > 0) {
        // Feather the leading edge so the foam emerges into the crema.
        const edge = 426 - step / 36 * 350;
        reveal.clearRect(0, 0, size, size);
        reveal.drawImage(artLayer, 0, 0);
        const mask = reveal.createLinearGradient(0, edge - 18, 0, edge + 36);
        mask.addColorStop(0, "transparent");
        mask.addColorStop(1, "#fff");
        reveal.globalCompositeOperation = "destination-in";
        reveal.fillStyle = mask;
        reveal.fillRect(0, 0, size, size);
        reveal.globalCompositeOperation = "source-over";
        surface.drawImage(revealLayer, 0, 0);
      }
      texture.needsUpdate = true;
    });
  }

  return texture;
}

function makeColdBrewSwirlTexture() {
  const canvas = document.createElement("canvas");
  const width = canvas.width = 384;
  const height = canvas.height = 192;
  const ctx = canvas.getContext("2d");
  const pixels = ctx.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const rise = 1 - y / (height - 1);
    for (let x = 0; x < width; x++) {
      const angle = x / (width - 1) * Math.PI * 2;
      // Slender, vertically stretched ribbons curl as the milk sinks.
      const sweep = angle + 0.34 * Math.sin(rise * 7.1) + 0.16 * Math.sin(rise * 15 - angle);
      const ribbon = Math.pow(Math.max(0, Math.cos(4 * sweep + 0.6 * Math.sin(angle * 2))), 5);
      const filament = Math.pow(Math.max(0, Math.cos(7 * sweep - rise * 1.8)), 9);
      const taper = Math.pow(Math.sin(Math.PI * rise), 0.48);
      const milk = (0.68 * ribbon + 0.13 * filament) * taper;
      const gradient = rise * rise * (3 - 2 * rise);
      const index = (y * width + x) * 4;
      pixels.data[index] = 123 + gradient * 66 + milk * 62;
      pixels.data[index + 1] = 75 + gradient * 60 + milk * 65;
      pixels.data[index + 2] = 45 + gradient * 48 + milk * 60;
      pixels.data[index + 3] = 255;
    }
  }

  ctx.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  return texture;
}

function makeSteamTexture() {
  const width = 96;
  const height = 160;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const pixels = ctx.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const rise = 1 - y / (height - 1);
    const fade = Math.pow(Math.sin(Math.PI * rise), 1.35);
    const center = 0.5 + 0.09 * Math.sin(rise * 9) + 0.04 * Math.sin(rise * 17);
    const widthAtHeight = 0.026 + 0.081 * rise;
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const core = Math.exp(-0.5 * Math.pow((u - center) / widthAtHeight, 2));
      const fringe = Math.exp(-0.5 * Math.pow((u - center + 0.09) / (widthAtHeight * 1.55), 2));
      const breakup = 0.82 + 0.18 * Math.sin(rise * 23 + u * 14);
      const index = (y * width + x) * 4;
      pixels.data[index] = 246;
      pixels.data[index + 1] = 240;
      pixels.data[index + 2] = 231;
      pixels.data[index + 3] = 255 * fade * breakup * (0.66 * core + 0.20 * fringe);
    }
  }

  ctx.putImageData(pixels, 0, 0);
  return new THREE.CanvasTexture(canvas);
}

function makeProceduralEnvMap(renderer, glassLighting = false) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x3a2c24);

  const win = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0xfff0d4 }));
  win.position.set(10, 8, 8);
  win.lookAt(0, 0, 0);
  envScene.add(win);

  const sky = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshBasicMaterial({ color: 0xc2b6a8 }));
  sky.position.set(-10, 7, -6);
  sky.lookAt(0, 0, 0);
  envScene.add(sky);

  const top = new THREE.Mesh(new THREE.CircleGeometry(6, 32), new THREE.MeshBasicMaterial({ color: 0xffe4b8 }));
  top.position.set(0, 12, 0);
  top.rotation.x = Math.PI / 2;
  envScene.add(top);

  if (glassLighting) {
    // Tall softboxes give a cylindrical glass a narrow vertical reflection.
    for (const [x, width, intensity] of [[-7, 1.25, 2.6], [8, 0.85, 1.7]]) {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(width, 13),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(0xfff3dc).multiplyScalar(intensity),
          toneMapped: false
        })
      );
      panel.position.set(x, 2, 6);
      panel.lookAt(0, 1, 0);
      envScene.add(panel);
    }
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

// ---------------------------------------------------------------------------
// 7. Three.js Realistic 3D Scene (Pinned Scroll-Driven Traveling Cup + Top-Down Tilt)
// ---------------------------------------------------------------------------
const stage = document.getElementById("stage");
const scrollStage = document.getElementById("scroll-stage");
const progressBar = document.getElementById("scroll-progress");
const stackedHero = window.matchMedia("(max-width: 960px)");

try {
  const T = THREE;
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
  cam.position.set(0, 4.1, 8.8);
  cam.lookAt(0, 0.25, 0);

  const ren = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = T.PCFShadowMap;
  ren.toneMapping = T.ACESFilmicToneMapping;
  ren.toneMappingExposure = 1.02;

  scene.environment = makeProceduralEnvMap(ren);
  scene.add(new T.HemisphereLight(0xf3f6ff, 0x52382a, 0.49));

  const keyLight = new T.DirectionalLight(0xffebd2, 1.45);
  keyLight.position.set(5.5, 7.5, 4.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 22;
  const d = 5.6;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0003;
  keyLight.shadow.normalBias = 0.012;
  keyLight.shadow.radius = 3.5;
  scene.add(keyLight);

  const rimLight = new T.DirectionalLight(0xe1c3a4, 0.43);
  rimLight.position.set(-6, 4.5, -5);
  scene.add(rimLight);

  const { bumpTex } = makeCeramicTextures();
  const woodTextures = makeWoodCoasterTextures();

  const g = new T.Group();
  scene.add(g);

  const addMesh = (geo, m, y = 0, parent = g) => {
    const o = new T.Mesh(geo, m);
    o.position.y = y;
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 72);

  const cupMat = new T.MeshPhysicalMaterial({
    color: 0x985d48,
    roughness: 0.46,
    clearcoat: 0.26,
    clearcoatRoughness: 0.36,
    bumpMap: bumpTex,
    bumpScale: 0.004,
    side: T.DoubleSide
  });
  const interiorMat = new T.MeshPhysicalMaterial({
    color: 0xf2dfc3,
    roughness: 0.28,
    clearcoat: 0.55,
    clearcoatRoughness: 0.19,
    side: T.DoubleSide
  });
  const footMat = new T.MeshStandardMaterial({
    color: 0xb88969,
    roughness: 0.82,
    bumpMap: bumpTex,
    bumpScale: 0.006,
    side: T.DoubleSide
  });
  const saucerMat = new T.MeshPhysicalMaterial({
    map: makeSaucerGlazeTexture(),
    roughness: 0.39,
    clearcoat: 0.37,
    clearcoatRoughness: 0.29,
    side: T.DoubleSide
  });

  const cupProfile = [
    [0, -0.88], [0.65, -0.88], [0.72, -0.89], [0.76, -0.94],
    [0.79, -0.96], [0.87, -0.96], [0.90, -0.94], [0.92, -0.88],
    [1.02, -0.80], [1.14, -0.65], [1.24, -0.47], [1.32, -0.25],
    [1.38, 0], [1.43, 0.28], [1.46, 0.57], [1.48, 0.83],
    [1.49, 0.96], [1.48, 1.005], [1.45, 1.03], [1.41, 1.03],
    [1.38, 1.005], [1.37, 0.96], [1.36, 0.84], [1.34, 0.57],
    [1.31, 0.28], [1.26, 0], [1.20, -0.25], [1.12, -0.45],
    [1.02, -0.60], [0.88, -0.69], [0.72, -0.73], [0, -0.74]
  ];
  const cupGeometry = lathe(cupProfile);
  // LatheGeometry emits one strip per angular segment, with six indices per profile edge.
  const stripSize = (cupProfile.length - 1) * 6;
  const originalIndices = cupGeometry.index.array;
  const materialIndices = [];
  const materialSections = [
    { from: 7, to: 18, material: 0 },
    { from: 18, to: cupProfile.length - 1, material: 1 },
    { from: 0, to: 7, material: 2 }
  ];
  for (const { from, to, material } of materialSections) {
    const start = materialIndices.length;
    for (let strip = 0; strip < originalIndices.length; strip += stripSize) {
      materialIndices.push(...originalIndices.subarray(strip + from * 6, strip + to * 6));
    }
    cupGeometry.addGroup(start, materialIndices.length - start, material);
  }
  cupGeometry.setIndex(materialIndices);
  const cupBody = addMesh(cupGeometry, [cupMat, interiorMat, footMat]);

  const handleCurve = new T.CatmullRomCurve3([
    new T.Vector3(1.38, 0.65, 0),
    new T.Vector3(1.73, 0.73, 0),
    new T.Vector3(2.00, 0.61, 0),
    new T.Vector3(2.10, 0.33, 0),
    new T.Vector3(2.02, 0.02, 0),
    new T.Vector3(1.78, -0.25, 0),
    new T.Vector3(1.27, -0.38, 0)
  ]);
  const handleSegments = 48;
  const handleSides = 16;
  const handleGeometry = new T.TubeGeometry(handleCurve, handleSegments, 0.14, handleSides, false);
  const handlePositions = handleGeometry.attributes.position;
  for (let ring = 0; ring <= handleSegments; ring++) {
    const progress = ring / handleSegments;
    const center = handleCurve.getPointAt(progress);
    const taper = 1.18 - 0.33 * Math.sin(Math.PI * progress);
    for (let side = 0; side <= handleSides; side++) {
      const vertex = ring * (handleSides + 1) + side;
      handlePositions.setXYZ(vertex,
        center.x + (handlePositions.getX(vertex) - center.x) * taper,
        center.y + (handlePositions.getY(vertex) - center.y) * taper,
        handlePositions.getZ(vertex) * taper * 1.15
      );
    }
  }
  handleGeometry.computeVertexNormals();
  const cupHandle = addMesh(handleGeometry, cupMat);

  function projectTopUVs(geometry, diameter) {
    const positions = geometry.attributes.position;
    const uv = geometry.attributes.uv;
    for (let i = 0; i < positions.count; i++) {
      uv.setXY(i, 0.5 + positions.getX(i) / diameter, 0.5 + positions.getZ(i) / diameter);
    }
    return geometry;
  }

  const saucerProfile = [
    [0, -1.17], [1.04, -1.17], [1.12, -1.21], [1.18, -1.235],
    [1.24, -1.24], [1.30, -1.24], [1.35, -1.215], [1.41, -1.165],
    [1.49, -1.13], [1.65, -1.093], [1.83, -1.04], [2.00, -0.986],
    [2.15, -0.92], [2.24, -0.88], [2.28, -0.845], [2.29, -0.815],
    [2.276, -0.787], [2.25, -0.772], [2.21, -0.77], [2.15, -0.785],
    [2.06, -0.82], [1.94, -0.855], [1.81, -0.89], [1.66, -0.932],
    [1.49, -0.96], [1.30, -0.987], [1.18, -1.00], [1.10, -1.00],
    [1.02, -0.986], [0.96, -0.967], [0.92, -0.96], [0, -0.96]
  ];
  const saucer = addMesh(projectTopUVs(lathe(saucerProfile), 4.58), saucerMat);

  // A small bevel catches light around the edge of the oiled wood.
  const coasterProfile = [
    [0, -1.36], [2.53, -1.36], [2.59, -1.355], [2.62, -1.335],
    [2.62, -1.295], [2.607, -1.27], [2.581, -1.251], [2.55, -1.24],
    [0, -1.24]
  ];
  addMesh(
    projectTopUVs(lathe(coasterProfile), 5.24),
    new T.MeshPhysicalMaterial({
      map: woodTextures.color,
      bumpMap: woodTextures.bump,
      bumpScale: 0.016,
      roughness: 0.62,
      clearcoat: 0.15,
      clearcoatRoughness: 0.47
    })
  );

  function addContactShadow(geometry, diameter, contactRadius, opacity, color = 0x352215) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const center = canvas.width / 2;
    const falloff = ctx.createRadialGradient(center, center, 0, center, center, center);
    falloff.addColorStop(0, "rgba(255, 255, 255, 1)");
    falloff.addColorStop(contactRadius, "rgba(255, 255, 255, 0.85)");
    falloff.addColorStop((1 + contactRadius) / 2, "rgba(255, 255, 255, 0.21)");
    falloff.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = falloff;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const shadow = new T.Mesh(projectTopUVs(geometry, diameter), new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      color,
      transparent: true,
      depthWrite: false,
      opacity
    }));
    shadow.position.y = 0.0025;
    g.add(shadow);
    return shadow;
  }

  // Keep these local to the stack so the contact stays anchored during rotation.
  const saucerWell = saucerProfile.slice(-6);
  const cupShadow = addContactShadow(lathe(saucerWell), saucerWell[0][0] * 2, 0.72, 0.30);
  const coasterContact = new T.CircleGeometry(1.83, 72);
  coasterContact.rotateX(-Math.PI / 2).translate(0, -1.24, 0);
  const saucerContactShadow = addContactShadow(coasterContact, 3.66, 0.68, 0.34);
  const glassContact = new T.CircleGeometry(1.36, 72);
  glassContact.rotateX(-Math.PI / 2).translate(0, -1.24, 0);
  const glassContactShadow = addContactShadow(glassContact, 2.72, 0.70, 0.76, 0x211108);
  glassContactShadow.renderOrder = 1;
  const spillGeometry = new T.CircleGeometry(1.1, 64);
  spillGeometry.rotateX(-Math.PI / 2).translate(0, -1.24, 0);
  const glassLightSpill = addContactShadow(spillGeometry, 2.2, 0.34, 0.16, 0xc47c3f);
  glassLightSpill.position.set(0.64, 0.004, -0.38);
  glassLightSpill.scale.z = 0.68;
  glassLightSpill.renderOrder = 2;

  const glassFloor = -0.99;
  const glassInnerRadius = 0.92;
  const glassRadius = 0.906;
  const liquidBase = glassFloor + 0.012;
  const glassTop = 1.72;
  const glassEnvironment = makeProceduralEnvMap(ren, true);
  const glassDaylight = { value: 0 };
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const glassMaterial = new T.MeshPhysicalMaterial({
    color: 0xe5eeed,
    roughness: 0.10,
    clearcoat: 1,
    clearcoatRoughness: 0.11,
    envMap: glassEnvironment,
    envMapIntensity: 1.15,
    transparent: true,
    opacity: 1,
    depthWrite: false
  });
  glassMaterial.onBeforeCompile = shader => {
    shader.uniforms.glassDaylight = glassDaylight;
    shader.vertexShader = "varying float glassHeight;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\nglassHeight = position.y;"
    );
    shader.fragmentShader = "varying float glassHeight;\nuniform float glassDaylight;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
       float glassEdge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
       float stripeLeft = exp(-pow(abs(normal.x + 0.75) / 0.042, 2.0));
       float stripeRight = exp(-pow(abs(normal.x - 0.82) / 0.05, 2.0));
       float stripeFade = smoothstep(-1.17, -0.96, glassHeight)
         * (1.0 - smoothstep(1.22, 1.67, glassHeight));
       float softbox = (0.26 * stripeLeft + 0.075 * stripeRight)
         * stripeFade * (1.0 - smoothstep(0.30, 0.67, abs(normal.y)));
       float lip = 0.30 * smoothstep(1.682, 1.717, glassHeight);
       float daylightWindow = exp(-pow(abs(normal.x - 0.62) / 0.23, 2.0))
         * stripeFade * (1.0 - smoothstep(0.29, 0.70, abs(normal.y)));
       float daylightBase = 1.0 - smoothstep(-1.22, -0.96, glassHeight);
       diffuseColor.a *= clamp(0.012 + 0.49 * glassEdge + softbox + lip
         + glassDaylight * (0.14 * daylightWindow + 0.17 * daylightBase), 0.0, 0.75);`
    ).replace(
      "#include <tonemapping_fragment>",
      `float darkOutline = clamp(glassEdge * 0.75 + daylightBase * 0.52, 0.0, 0.88);
       gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.29, 0.23, 0.19), glassDaylight * darkOutline);
       gl_FragColor.rgb += glassDaylight * vec3(0.36, 0.26, 0.15) * (daylightWindow + lip);
       #include <tonemapping_fragment>`
    );
  };
  // One continuous profile joins the outer wall, rolled lip, and inner well.
  const glass = new T.Mesh(lathe([
    [0, -1.227], [0.79, -1.227], [0.88, -1.221], [0.934, -1.204],
    [0.958, -1.174], [0.97, -1.12], [0.97, 1.65], [0.973, 1.676],
    [0.970, 1.698], [0.960, 1.713], [0.945, glassTop],
    [0.930, 1.713], [0.920, 1.698], [0.917, 1.677], [glassInnerRadius, 1.65],
    [glassInnerRadius, glassFloor + 0.07], [0.909, glassFloor + 0.035],
    [0.885, glassFloor + 0.01], [0.85, glassFloor], [0, glassFloor]
  ]), glassMaterial);
  glass.renderOrder = 4;
  g.add(glass);

  const strawBottom = new T.Vector3(0.07, -0.78, 0.26);
  const strawTop = new T.Vector3(0.77, 2.16, 0.24);
  const strawAxis = new T.Vector3().subVectors(strawTop, strawBottom);
  const strawHalfLength = strawAxis.length() / 2;
  const straw = new T.Mesh(lathe([
    [0.062, -strawHalfLength], [0.065, -strawHalfLength + 0.006],
    [0.065, strawHalfLength - 0.007], [0.061, strawHalfLength],
    [0.049, strawHalfLength], [0.046, strawHalfLength - 0.007],
    [0.046, -strawHalfLength + 0.006], [0.049, -strawHalfLength],
    [0.062, -strawHalfLength]
  ]), new T.MeshStandardMaterial({
    color: 0xc0c5c0,
    metalness: 0.82,
    roughness: 0.31,
    envMap: glassEnvironment,
    envMapIntensity: 0.95
  }));
  straw.position.copy(strawBottom).lerp(strawTop, 0.5);
  straw.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), strawAxis.normalize());
  glass.add(straw);

  const strawFoam = new T.Mesh(
    new T.RingGeometry(0.065, 0.093, 36).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xf3d4a9, transparent: true, opacity: 0.45, depthWrite: false })
  );
  strawFoam.renderOrder = 3;
  strawFoam.visible = false;
  glass.add(strawFoam);

  const coffeeWindowRim = new T.Mesh(
    new T.RingGeometry(0.94, 0.992, 40, 1, -0.72, 1.44).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xf6c488, transparent: true, opacity: 0.30, depthWrite: false })
  );
  coffeeWindowRim.renderOrder = 3;
  coffeeWindowRim.visible = false;
  glass.add(coffeeWindowRim);

  // Keep the droplets on the glass so they follow its rotation and visibility.
  const dropletCount = 78;
  const dropletMaterial = new T.MeshPhysicalMaterial({
    color: 0xe0ebe6,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.085,
    envMap: glassEnvironment,
    transparent: true,
    opacity: 1,
    depthWrite: false
  });
  dropletMaterial.onBeforeCompile = shader => {
    shader.uniforms.glassDaylight = glassDaylight;
    shader.fragmentShader = "uniform float glassDaylight;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
       float dropEdge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
       float glint = pow(max(0.0, dot(normal, normalize(vec3(-0.46, 0.59, 1.0)))), 32.0);
       float dropShade = smoothstep(0.02, 0.78, -normal.y);
       diffuseColor.a *= 0.05 + 0.31 * dropEdge + 0.38 * glint + glassDaylight * dropShade * 0.19;`
    ).replace(
      "#include <tonemapping_fragment>",
      `gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.25, 0.19, 0.16), glassDaylight * dropShade * 0.74);
       gl_FragColor.rgb += vec3(0.45) * glassDaylight * glint;
       #include <tonemapping_fragment>`
    );
  };
  const condensation = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), dropletMaterial, dropletCount);
  const droplet = new T.Object3D();
  const runningDroplets = [];
  let condensationSeed = 184903;
  function nextDropletSample() {
    condensationSeed = (Math.imul(condensationSeed, 1664525) + 1013904223) >>> 0;
    return condensationSeed / 4294967296;
  }
  for (let i = 0; i < dropletCount; i++) {
    const angle = nextDropletSample() * Math.PI * 2;
    const height = -0.9 + nextDropletSample() * 2.38;
    const running = i === 13 || i === 39 || i === 65;
    const radius = running ? 0.019 : 0.007 + nextDropletSample() ** 3 * 0.025;
    const length = running ? 3.5 + nextDropletSample() * 1.4 : 0.9 + nextDropletSample() * 0.55;
    droplet.position.set(Math.sin(angle) * 0.972, height, Math.cos(angle) * 0.972);
    droplet.rotation.y = angle;
    droplet.scale.set(radius, radius * length, radius * 0.48);
    droplet.updateMatrix();
    condensation.setMatrixAt(i, droplet.matrix);
    if (running) runningDroplets.push({ index: i, angle, height, radius, length });
  }
  condensation.instanceMatrix.needsUpdate = true;
  condensation.renderOrder = 5;
  glass.add(condensation);

  const coldBrewSwirls = makeColdBrewSwirlTexture();
  const icedVolumeGeometry = new T.CylinderGeometry(glassRadius, glassRadius, 1, 72, 1, true);
  const volumePositions = icedVolumeGeometry.attributes.position;
  const volumeColors = [];
  for (let i = 0; i < volumePositions.count; i++) {
    const shade = 0.53 + (volumePositions.getY(i) + 0.5) * 0.32;
    volumeColors.push(shade, shade, shade);
  }
  icedVolumeGeometry.setAttribute("color", new T.Float32BufferAttribute(volumeColors, 3));
  const icedVolume = new T.Mesh(
    icedVolumeGeometry,
    new T.MeshStandardMaterial({ roughness: 0.34, vertexColors: true, envMapIntensity: 0.38 })
  );
  g.add(icedVolume);

  const iceShape = new T.Shape();
  iceShape.moveTo(-0.14, -0.19);
  iceShape.lineTo(0.14, -0.19);
  iceShape.quadraticCurveTo(0.19, -0.19, 0.19, -0.14);
  iceShape.lineTo(0.19, 0.14);
  iceShape.quadraticCurveTo(0.19, 0.19, 0.14, 0.19);
  iceShape.lineTo(-0.14, 0.19);
  iceShape.quadraticCurveTo(-0.19, 0.19, -0.19, 0.14);
  iceShape.lineTo(-0.19, -0.14);
  iceShape.quadraticCurveTo(-0.19, -0.19, -0.14, -0.19);
  iceShape.closePath();
  const iceGeometry = new T.ExtrudeGeometry(iceShape, {
    depth: 0.29, curveSegments: 5, bevelEnabled: true,
    bevelThickness: 0.075, bevelSize: 0.06, bevelSegments: 5
  });
  iceGeometry.center();
  const iceVertices = iceGeometry.attributes.position;
  for (let i = 0; i < iceVertices.count; i++) {
    const x = iceVertices.getX(i);
    const y = iceVertices.getY(i);
    const z = iceVertices.getZ(i);
    iceVertices.setXYZ(i,
      x + Math.sin(y * 17 + z * 9) * 0.021,
      y + Math.sin(z * 19 - x * 13) * 0.017,
      z + Math.sin(x * 14 + y * 18) * 0.020
    );
  }
  iceGeometry.computeVertexNormals();
  const iceMaterial = new T.MeshPhysicalMaterial({
    color: 0xbad9dd,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.065,
    envMap: glassEnvironment,
    envMapIntensity: 1.35,
    transparent: true,
    opacity: 0.29,
    depthWrite: false
  });
  iceMaterial.onBeforeCompile = shader => {
    shader.uniforms.glassDaylight = glassDaylight;
    shader.fragmentShader = "uniform float glassDaylight;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
       float iceEdge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
       diffuseColor.a += glassDaylight * iceEdge * 0.2;`
    ).replace(
      "#include <tonemapping_fragment>",
      `gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.36, 0.31, 0.27), glassDaylight * iceEdge * 0.46);
       #include <tonemapping_fragment>`
    );
  };
  const ice = [[-0.46, -0.2], [0.34, -0.3], [0.12, 0.42]].map(([x, z], index) => {
    const cube = new T.Mesh(iceGeometry, iceMaterial);
    cube.position.set(x, glassFloor + 0.3, z);
    cube.rotation.set(0.21 + index * 0.36, 0.34 + index * 0.68, 0.5 - index * 0.38);
    cube.userData.rest = { x, z, tiltX: cube.rotation.x, tiltZ: cube.rotation.z };
    cube.scale.set(1 - index * 0.08, 0.94 + index * 0.045, 0.9 + index * 0.07);
    cube.renderOrder = 2;
    g.add(cube);
    return cube;
  });

  function setDrinkVessel(drink) {
    const iced = drink.iced === true;
    cupBody.visible = cupHandle.visible = saucer.visible = cupShadow.visible = !iced;
    glass.visible = icedVolume.visible = glassContactShadow.visible = glassLightSpill.visible = iced;
    saucerContactShadow.visible = !iced;
    ice.forEach(cube => { cube.visible = iced; });
    const hasMilkSwirls = drink.id === "coldbrew";
    const volumeMaterial = icedVolume.material;
    const nextMap = hasMilkSwirls ? coldBrewSwirls : null;
    if (volumeMaterial.map !== nextMap) {
      volumeMaterial.map = nextMap;
      volumeMaterial.needsUpdate = true;
    }
    volumeMaterial.color.setHex(hasMilkSwirls ? 0xffffff : drink.colorHex);
    stage.setAttribute("aria-label", iced
      ? "Interactive tall glass of " + drink.name.toLowerCase() + " with ice on a wooden coaster"
      : "Interactive terracotta cup of " + drink.name.toLowerCase() + " with steam on a ceramic saucer");
  }

  const drinkTextures = {};
  let setCappuccinoArt;
  drinks.forEach(drink => {
    drinkTextures[drink.id] = makeDrinkTexture(drink.id, reveal => { setCappuccinoArt = reveal; });
  });

  let activeDrink = selectedDrink;
  setDrinkVessel(activeDrink);
  const revealDuration = 1.1;
  if (activeDrink.id === "cappuccino") setCappuccinoArt(1);
  const emptyLevel = -0.10;
  const fullLevel = 0.84;
  const refillDelay = 0.24;
  const flowDuration = 1.35;
  const settleDuration = 0.38;
  const pourDuration = refillDelay + flowDuration + settleDuration;
  let pourElapsed = pourDuration;
  let previousLevel = fullLevel;
  let pendingDrink = null;
  let artElapsed = revealDuration;
  const liquidMat = new T.MeshPhysicalMaterial({
    map: drinkTextures[activeDrink.id],
    roughness: activeDrink.roughness,
    clearcoat: activeDrink.clearcoat,
    clearcoatRoughness: 0.19,
    bumpMap: bumpTex,
    bumpScale: 0.0015
  });
  // A subdivided disk gives the surface room to move while its rim stays seated.
  const liquidGeometry = new T.PlaneGeometry(2, 2, 32, 32);
  const liquidVertices = liquidGeometry.attributes.position;
  const liquidUV = liquidGeometry.attributes.uv;
  for (let i = 0; i < liquidVertices.count; i++) {
    const x = liquidVertices.getX(i);
    const y = liquidVertices.getY(i);
    const diskX = x * Math.sqrt(1 - y * y / 2);
    const diskY = y * Math.sqrt(1 - x * x / 2);
    liquidVertices.setXYZ(i, diskX, diskY, 0);
    liquidUV.setXY(i, (diskX + 1) / 2, (diskY + 1) / 2);
  }
  liquidVertices.setUsage(T.DynamicDrawUsage);
  const liquid = addMesh(liquidGeometry, liquidMat, 0.84);
  liquid.rotation.x = -Math.PI / 2;
  liquid.castShadow = false;
  liquid.receiveShadow = true;

  const streamMat = new T.MeshPhysicalMaterial({
    color: activeDrink.colorHex,
    roughness: 0.12,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0
  });
  const stream = new T.Mesh(new T.CylinderGeometry(0.072, 0.042, 1, 24, 1, true), streamMat);
  const impactX = 0.17;
  const sourceHeight = 2.65;
  stream.visible = false;
  const rippleGeometry = new T.RingGeometry(0.94, 1, 64);
  rippleGeometry.rotateX(-Math.PI / 2);
  const ripples = Array.from({ length: 3 }, () => {
    const ripple = new T.Mesh(rippleGeometry, new T.MeshBasicMaterial({
      color: 0xffe4bc,
      transparent: true,
      depthWrite: false,
      opacity: 0
    }));
    ripple.visible = false;
    g.add(ripple);
    return ripple;
  });
  g.add(stream);

  function applyPourDrink(drink) {
    activeDrink = drink;
    setDrinkVessel(drink);
    if (drink.id === "cappuccino") {
      artElapsed = 0;
      setCappuccinoArt(calm ? 1 : 0);
    }
    liquidMat.map = drinkTextures[drink.id];
    liquidMat.roughness = drink.roughness;
    liquidMat.clearcoat = drink.clearcoat;
    liquidMat.needsUpdate = true;
    streamMat.color.setHex(drink.colorHex);
  }

  selectDrink3D = (drink) => {
    if (calm) {
      applyPourDrink(drink);
      return;
    }
    previousLevel = liquid.position.y;
    pendingDrink = drink;
    pourElapsed = 0;
  };

  const beanTextureCanvas = document.createElement("canvas");
  const beanTextureSize = 128;
  beanTextureCanvas.width = beanTextureCanvas.height = beanTextureSize;
  const beanTextureContext = beanTextureCanvas.getContext("2d");
  beanTextureContext.fillStyle = "#808080";
  beanTextureContext.fillRect(0, 0, beanTextureSize, beanTextureSize);
  for (let i = 0; i < 420; i++) {
    const x = (i * 61.77) % beanTextureSize;
    const y = (i * 37.13) % beanTextureSize;
    beanTextureContext.fillStyle = i % 3 === 0 ? "#a3a3a3" : "#646464";
    beanTextureContext.beginPath();
    beanTextureContext.ellipse(x, y, 0.6 + (i % 5) * 0.22, 0.45, i * 0.37, 0, Math.PI * 2);
    beanTextureContext.fill();
  }
  const beanBumpMap = new T.CanvasTexture(beanTextureCanvas);
  const beanMat = new T.MeshPhysicalMaterial({
    color: 0x452618,
    vertexColors: true,
    roughness: 0.52,
    clearcoat: 0.16,
    clearcoatRoughness: 0.48,
    bumpMap: beanBumpMap,
    bumpScale: 0.0035
  });
  const beanInnerMat = new T.MeshStandardMaterial({
    color: 0x28150d,
    roughness: 0.88
  });

  // Shape both halves along the same curved seam so they fit before separating.
  function shapeBeanHalf(geometry, side, addRoastColor = false) {
    const positions = geometry.attributes.position;
    const colors = [];
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const taper = 1 - 0.13 * z;
      const seamCurve = 0.018 * Math.sin(z * Math.PI) + 0.006 * z;
      const seamWidth = (0.004 + 0.006 * Math.max(0, y)) * (1 - z * z);
      const groove = Math.exp(-Math.abs(x) * 12) * Math.max(0, y) * 0.016;

      positions.setXYZ(i,
        x * 0.142 * taper + seamCurve + side * seamWidth,
        y * (y > 0 ? 0.108 : 0.071) - groove,
        z * 0.216
      );
      const mottling = 0.75 + 0.1 * Math.sin(11 * x + 4 * z) * Math.cos(7 * y - 9 * z);
      const edge = Math.min(1, Math.abs(x) * 12);
      const tone = mottling * (0.69 + 0.31 * edge);
      colors.push(tone, tone * 0.98, tone * 0.95);
    }
    geometry.computeVertexNormals();
    if (addRoastColor) geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    return geometry;
  }

  const halfGeoL = shapeBeanHalf(new T.SphereGeometry(1, 24, 18, -Math.PI / 2, Math.PI), -1, true);
  const halfGeoR = shapeBeanHalf(new T.SphereGeometry(1, 24, 18, Math.PI / 2, Math.PI), 1, true);
  const capGeoL = shapeBeanHalf(new T.CircleGeometry(1, 36).rotateY(Math.PI / 2), -1);
  const capGeoR = shapeBeanHalf(new T.CircleGeometry(1, 36).rotateY(-Math.PI / 2), 1);

  const beans = [];
  const beanCount = 16;
  for (let i = 0; i < beanCount; i++) {
    const b = new T.Group();
    const leftHalf = new T.Group();
    const rightHalf = new T.Group();
    const leftShell = new T.Mesh(halfGeoL, beanMat);
    const rightShell = new T.Mesh(halfGeoR, beanMat);
    leftShell.castShadow = rightShell.castShadow = true;
    leftHalf.add(leftShell, new T.Mesh(capGeoL, beanInnerMat));
    rightHalf.add(rightShell, new T.Mesh(capGeoR, beanInnerMat));
    b.add(leftHalf, rightHalf);

    const side = i % 2 === 0 ? -1 : 1;
    b.userData = {
      a: (i / beanCount) * Math.PI * 2,
      size: 0.76 + (i % 4) * 0.035,
      r: 2.65 + (i % 3) * 0.32,
      h: -0.65 + ((i * 7) % 16) / 6.8,
      leftHalf,
      rightHalf,
      side,
      jitter: (i * 1.73) % 6.28
    };
    scene.add(b);
    beans.push(b);
  }

  // Pool of angular roasted coffee shards & fine ground crumbs
  const shardColors = [0x3a1e12, 0x5c3320, 0x8a5a3a];
  const shardMats = shardColors.map(col => new T.MeshStandardMaterial({
    color: col,
    roughness: 0.78,
    metalness: 0.03,
    transparent: true,
    opacity: 0
  }));
  const shardGeo = new T.DodecahedronGeometry(0.065, 0);
  const shards = [];
  for (let i = 0; i < 42; i++) {
    const m = shardMats[i % shardMats.length].clone();
    const mesh = new T.Mesh(shardGeo, m);
    const s = 0.38 + (i % 5) * 0.24;
    mesh.scale.set(s * (0.8 + (i % 3) * 0.3), s * 0.65, s * (0.9 + (i % 2) * 0.35));
    const angle = (i / 42) * Math.PI * 2 + (i % 3) * 0.18;
    const baseR = 0.45 + (i % 7) * 0.18;
    const burstDir = new T.Vector3(
      Math.cos(angle) * (1.8 + (i % 4) * 0.65),
      ((i % 9) - 4) * 0.36,
      Math.sin(angle) * (1.4 + (i % 3) * 0.5)
    );
    mesh.userData = {
      angle,
      baseR,
      burstDir,
      spinX: 1.5 + (i % 4) * 0.7,
      spinY: 1.2 + (i % 5) * 0.5,
      baseScale: s
    };
    mesh.visible = false;
    scene.add(mesh);
    shards.push(mesh);
  }

  const steamTex = makeSteamTexture();
  const steam = [];
  const steamOrigin = new T.Vector3();
  const steamCount = 18;
  for (let i = 0; i < steamCount; i++) {
    const sp = new T.Sprite(new T.SpriteMaterial({
      map: steamTex,
      transparent: true,
      depthWrite: false,
      opacity: 0
    }));
    sp.userData = {
      offset: i / steamCount,
      lane: (i % 3) - 1,
      curl: i * 2.399
    };
    scene.add(sp);
    steam.push(sp);
  }

  let spinOffset = -0.45;
  let tiltOffset = 0.06;
  let targetSpin = spinOffset;
  let targetTilt = tiltOffset;
  let spinVelocity = 0;
  const sloshX = { height: 0, velocity: 0 };
  const sloshY = { height: 0, velocity: 0 };
  let surfaceWasMoving = false;
  let idleSpin = 0;
  let drag = null;

  stage.onpointerdown = event => {
    if (drag || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    spinVelocity = 0;
    idleSpin = 0;
    stage.setPointerCapture(event.pointerId);
  };
  stage.onpointermove = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const turn = (event.clientX - drag.x) * 0.009;
    const moveTime = Math.max(0.008, (event.timeStamp - drag.time) / 1000);
    const speed = Math.max(-3.2, Math.min(3.2, turn / moveTime));
    const blend = 1 - Math.exp(-moveTime * 25);
    spinVelocity += (speed - spinVelocity) * blend;
    const lift = (event.clientY - drag.y) * 0.004;
    targetSpin += turn;
    targetTilt = Math.max(-0.22, Math.min(0.32, targetTilt + lift));
    if (!calm) {
      sloshX.velocity = Math.max(-0.67, Math.min(0.67, sloshX.velocity - turn * 1.15));
      sloshY.velocity = Math.max(-0.67, Math.min(0.67, sloshY.velocity + lift * 1.8));
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
  };
  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (calm || event.type !== "pointerup") {
      spinVelocity = 0;
    } else {
      spinVelocity *= Math.exp(-Math.max(0, event.timeStamp - drag.time) / 75);
      sloshX.velocity -= spinVelocity * 0.12;
      sloshY.velocity += (targetTilt - tiltOffset) * 1.5;
    }
    drag = null;
  }
  stage.onpointerup = stage.onpointercancel = stage.onlostpointercapture = endDrag;

  function advanceSlosh(wave, dt) {
    const damping = 5.5;
    const frequency = 13;
    const decay = Math.exp(-damping * dt);
    const cosine = Math.cos(frequency * dt);
    const sine = Math.sin(frequency * dt);
    const slope = (wave.velocity + damping * wave.height) / frequency;
    const height = wave.height * cosine + slope * sine;
    wave.velocity = decay * (frequency * (slope * cosine - wave.height * sine) - damping * height);
    wave.height = decay * height;
    if (Math.abs(wave.height) < 0.0002 && Math.abs(wave.velocity) < 0.003) {
      wave.height = wave.velocity = 0;
    }
  }

  function animateLiquidSurface(dt) {
    if (calm) return;
    advanceSlosh(sloshX, dt);
    advanceSlosh(sloshY, dt);
    const moving = Boolean(sloshX.height || sloshY.height);
    if (!moving && !surfaceWasMoving) return;

    const cos = Math.cos(liquid.rotation.z);
    const sin = Math.sin(liquid.rotation.z);
    for (let i = 0; i < liquidVertices.count; i++) {
      const x = liquidVertices.getX(i);
      const y = liquidVertices.getY(i);
      const edgeFade = Math.max(0, 1 - x * x - y * y);
      const wave = sloshX.height * (x * cos - y * sin) + sloshY.height * (x * sin + y * cos);
      liquidVertices.setZ(i, edgeFade * wave * 2.4);
    }
    liquidVertices.needsUpdate = true;
    liquidGeometry.computeVertexNormals();
    surfaceWasMoving = moving;
  }

  function resize() {
    const embedded = stackedHero.matches;
    const mount = embedded ? stage : scrollStage;
    const w = embedded ? stage.clientWidth : window.innerWidth;
    const h = embedded ? stage.clientHeight : window.innerHeight;
    if (!w || !h) return;
    if (ren.domElement.parentElement !== mount) mount.appendChild(ren.domElement);
    ren.setSize(w, h);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  stackedHero.addEventListener("change", resize);
  new ResizeObserver(() => {
    if (stackedHero.matches) resize();
  }).observe(stage);
  resize();

  const keyframes = [
    { p: 0.00, x:  2.35, y:  0.10, scale: 0.96, camY: 4.0, camZ: 9.2, lookY: 0.20, rotY: 0.0,  beanSpread: 1.00, steamOp: 0.34 },
    { p: 0.22, x: -2.45, y:  0.00, scale: 0.86, camY: 5.2, camZ: 8.6, lookY: 0.15, rotY: 1.4,  beanSpread: 1.08, steamOp: 0.30 },
    { p: 0.44, x:  2.60, y: -0.05, scale: 0.90, camY: 8.4, camZ: 4.6, lookY: 0.05, rotY: 2.6,  beanSpread: 1.12, steamOp: 0.22 },
    { p: 0.66, x: -3.10, y: -0.20, scale: 0.68, camY: 5.6, camZ: 9.6, lookY: 0.00, rotY: 3.9,  beanSpread: 1.38, steamOp: 0.18 },
    { p: 0.82, x:  3.15, y: -0.20, scale: 0.66, camY: 5.0, camZ: 9.8, lookY: 0.05, rotY: 5.0,  beanSpread: 1.40, steamOp: 0.16 },
    { p: 1.00, x: -2.20, y: -0.25, scale: 0.80, camY: 3.4, camZ: 9.2, lookY: 0.10, rotY: 6.28, beanSpread: 1.10, steamOp: 0.28 }
  ];

  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = t => t * t * (3 - 2 * t);

  function sampleKeyframes(p) {
    const clamped = Math.max(0, Math.min(1, p));
    let a = keyframes[0], b = keyframes[keyframes.length - 1];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (clamped >= keyframes[i].p && clamped <= keyframes[i + 1].p) {
        a = keyframes[i];
        b = keyframes[i + 1];
        break;
      }
    }
    const span = b.p - a.p || 1;
    const t = smoothstep((clamped - a.p) / span);
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      scale: lerp(a.scale, b.scale, t),
      camY: lerp(a.camY, b.camY, t),
      camZ: lerp(a.camZ, b.camZ, t),
      lookY: lerp(a.lookY, b.lookY, t),
      rotY: lerp(a.rotY, b.rotY, t),
      beanSpread: lerp(a.beanSpread, b.beanSpread, t),
      steamOp: lerp(a.steamOp, b.steamOp, t)
    };
  }

  let targetScroll = 0;
  let currentScroll = 0;

  function updateScrollTarget() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (progressBar) progressBar.style.width = `${(targetScroll * 100).toFixed(2)}%`;
  }
  window.addEventListener("scroll", updateScrollTarget, { passive: true });
  updateScrollTarget();

  let previousFrame;
  let motionTime = 0;
  ren.setAnimationLoop(ms => {
    const dt = Math.min(0.05, (ms - (previousFrame ?? ms)) / 1000);
    previousFrame = ms;
    if (!calm) motionTime += dt;
    const t = calm ? 0 : ms / 1000;

    currentScroll = calm ? targetScroll : lerp(currentScroll, targetScroll, 1 - Math.exp(-5 * dt));
    const embedded = stackedHero.matches;
    // Keep the cup centered in the hero stage when the text and stage stack.
    const sceneScroll = embedded ? 0 : currentScroll;
    const kf = embedded ? keyframes[0] : sampleKeyframes(sceneScroll);
    const offsetX = embedded ? 0 : kf.x;
    const scaleFactor = embedded ? 0.92 * Math.min(1, cam.aspect) : kf.scale;

    if (!drag && !calm) {
      const inertiaDecay = Math.exp(-5.8 * dt);
      idleSpin = lerp(idleSpin, 0.115, 1 - Math.exp(-2.2 * dt));
      targetSpin += spinVelocity * (1 - inertiaDecay) / 5.8 + idleSpin * dt;
      spinVelocity *= inertiaDecay;
      targetTilt = lerp(targetTilt, 0.04, 1 - Math.exp(-2.6 * dt));
    }
    const dragBlend = calm ? 1 : 1 - Math.exp(-22 * dt);
    spinOffset = lerp(spinOffset, targetSpin, dragBlend);
    tiltOffset = lerp(tiltOffset, targetTilt, dragBlend);

    g.scale.setScalar(scaleFactor);
    g.rotation.y = spinOffset + kf.rotY;
    g.rotation.x = tiltOffset;

    cam.position.set(offsetX * 0.15, kf.camY, kf.camZ);
    cam.lookAt(offsetX * 0.08, kf.lookY, 0);

    // On the stacked layout, let the menu scroll bring the cup into view first.
    if (pourElapsed < pourDuration) {
      const bounds = embedded ? stage.getBoundingClientRect() : null;
      if (!bounds || pourElapsed > 0 || (bounds.top < window.innerHeight * 0.65 && bounds.bottom > 0)) {
        pourElapsed = Math.min(pourDuration, pourElapsed + dt);
      }
    }
    if (pendingDrink && pourElapsed >= refillDelay) {
      applyPourDrink(pendingDrink);
      pendingDrink = null;
    }
    const flowTime = Math.max(0, pourElapsed - refillDelay);
    const fill = smoothstep(Math.min(1, flowTime / flowDuration));
    const iced = activeDrink.iced === true;
    const theme = rootEl.getAttribute("data-theme");
    const daylight = theme ? theme === "light" : !systemDark.matches;
    glassDaylight.value = daylight ? 1 : 0;
    const coasterLift = iced && !embedded ? 0.24 : 0;
    g.position.set(offsetX, kf.y + coasterLift + Math.sin(motionTime * 1.05) * 0.035, 0);
    const vesselEmpty = iced ? liquidBase + 0.08 : emptyLevel;
    const vesselFull = iced ? glassTop - 0.42 : fullLevel;
    liquid.position.y = pourElapsed < refillDelay
      ? lerp(previousLevel, vesselEmpty, smoothstep(pourElapsed / refillDelay))
      : lerp(vesselEmpty, vesselFull, fill);
    const liquidHeight = liquid.position.y;
    let liquidRadius = glassRadius;
    if (iced) {
      const lightX = Math.cos(g.rotation.y);
      const lightZ = Math.sin(g.rotation.y);
      glassContactShadow.material.opacity = daylight ? 0.49 : 0.76;
      glassContactShadow.material.color.setHex(daylight ? 0x583c2b : 0x211108);
      glassContactShadow.position.x = daylight ? -0.19 * lightX : 0;
      glassContactShadow.position.z = daylight ? -0.19 * lightZ : 0;
      glassLightSpill.position.x = daylight ? -0.13 * lightX : 0.64;
      glassLightSpill.position.z = daylight ? -0.13 * lightZ : -0.38;
      glassLightSpill.material.opacity = daylight ? 0.12 : 0.16;
      // The textured surface is the only top cap; the sidewall clears the glass well.
      if (!calm) {
        for (const { index, angle, height, radius, length } of runningDroplets) {
          const progress = (t * 0.19 + index * 0.137) % 1;
          const fade = smoothstep(Math.min(1, progress * 8, (1 - progress) * 8));
          droplet.position.set(Math.sin(angle) * 0.972, height - progress * 0.21, Math.cos(angle) * 0.972);
          droplet.rotation.y = angle;
          droplet.scale.set(radius * fade, radius * length * fade, radius * 0.48 * fade);
          droplet.updateMatrix();
          condensation.setMatrixAt(index, droplet.matrix);
        }
        condensation.instanceMatrix.needsUpdate = true;
      }
      const depth = liquidHeight - liquidBase;
      icedVolume.position.y = liquidBase + depth / 2;
      icedVolume.scale.y = depth;
      // Build motion after the stream reaches the ice, then ease it to rest.
      const impact = smoothstep(Math.max(0, Math.min(1, (flowTime - 0.18) / 0.28)));
      const settle = smoothstep(Math.max(0, Math.min(1, (flowTime - flowDuration) / settleDuration)));
      const motion = calm ? 0 : impact * (1 - settle);
      ice.forEach((cube, index) => {
        const rest = cube.userData.rest;
        const phase = flowTime * (7.5 + index * 0.9) + index * 2.1;
        const sway = Math.sin(phase) * motion;
        const rock = Math.cos(phase * 0.81) * motion;
        cube.position.set(
          rest.x + sway * 0.065,
          Math.max(glassFloor + 0.33, liquidHeight - (daylight ? 0.095 : 0.155) + rock * 0.035 - (index - 1) * 0.023),
          rest.z + rock * 0.05
        );
        cube.rotation.x = rest.tiltX + rock * 0.16;
        cube.rotation.z = rest.tiltZ + sway * 0.19;
      });
    } else {
      // Follow the ceramic inner wall as the pour rises.
      const wallIndex = cupProfile.findIndex(([, height], index) =>
        index > 22 && height <= liquidHeight
      );
      const [upperRadius, upperHeight] = cupProfile[wallIndex - 1];
      const [lowerRadius, lowerHeight] = cupProfile[wallIndex];
      const wallProgress = (liquidHeight - lowerHeight) / (upperHeight - lowerHeight);
      liquidRadius = lowerRadius + (upperRadius - lowerRadius) * wallProgress + 0.004;
    }
    liquid.scale.set(liquidRadius, liquidRadius, 1);
    liquid.rotation.z = t * 0.06;
    animateLiquidSurface(dt);
    coffeeWindowRim.visible = iced && daylight;
    if (coffeeWindowRim.visible) {
      coffeeWindowRim.position.y = liquidHeight + 0.008;
      coffeeWindowRim.rotation.y = -g.rotation.y;
      coffeeWindowRim.scale.set(liquidRadius, 1, liquidRadius);
    }
    strawFoam.visible = iced && liquidHeight > strawBottom.y;
    if (strawFoam.visible) {
      const progress = (liquidHeight - strawBottom.y) / (strawTop.y - strawBottom.y);
      const x = lerp(strawBottom.x, strawTop.x, progress);
      const z = lerp(strawBottom.z, strawTop.z, progress);
      const u = x / liquidRadius;
      const v = -z / liquidRadius;
      const swell = Math.max(0, 1 - u * u - v * v) * (sloshX.height * u + sloshY.height * v) * 2.4;
      strawFoam.position.set(x, liquidHeight + swell + 0.005, z);
    }

    // The leading edge falls into the cup, then the tail follows as the flow shuts off.
    const fallTime = 0.18;
    const falling = Math.min(1, flowTime / fallTime);
    const trailing = Math.max(0, Math.min(1, (flowTime - flowDuration) / fallTime));
    const streamTop = lerp(sourceHeight, liquidHeight, trailing * trailing);
    const streamBottom = lerp(sourceHeight, liquidHeight, falling * falling);
    stream.visible = flowTime > 0 && streamTop - streamBottom > 0.005;
    if (stream.visible) {
      const flowStrength = smoothstep(Math.min(1, flowTime / 0.16)) * (1 - smoothstep(trailing));
      const width = (0.55 + 0.45 * flowStrength) * (1 + 0.07 * Math.sin(flowTime * 32));
      stream.position.set(impactX, (streamTop + streamBottom) / 2, 0);
      stream.scale.set(width, streamTop - streamBottom, width);
      streamMat.opacity = 0.84 * flowStrength;
    }

    if (!calm && !pendingDrink && activeDrink.id === "cappuccino" && flowTime >= flowDuration + fallTime) {
      artElapsed = Math.min(revealDuration, artElapsed + dt);
      setCappuccinoArt(smoothstep(artElapsed / revealDuration));
    }

    ripples.forEach((ripple, index) => {
      const rippleTime = flowTime - fallTime - index * 0.14;
      const age = (rippleTime % 0.46) / 0.46;
      const decay = 1 - smoothstep(Math.max(0, Math.min(1, (flowTime - flowDuration) / settleDuration)));
      ripple.visible = rippleTime > 0 && decay > 0;
      if (ripple.visible) {
        ripple.position.set(impactX, liquidHeight + 0.006, 0);
        ripple.scale.setScalar(lerp(0.07, liquidRadius - impactX - 0.04, age));
        ripple.material.opacity = Math.sin(Math.PI * age) * 0.23 * decay;
      }
    });

    // Ease the existing scroll-driven separation before applying each bean's drift.
    const preCrack = smoothstep(Math.max(0, Math.min(1, (sceneScroll - 0.10) / 0.08)));
    const easedCrack = smoothstep(Math.max(0, Math.min(1, (sceneScroll - 0.15) / 0.20)));
    const easedMargin = smoothstep(Math.max(0, Math.min(1, (sceneScroll - 0.36) / 0.22)));
    const tighten = 1 - 0.14 * preCrack * (1 - easedCrack);

    beans.forEach((b, i) => {
      const u = b.userData;
      const phase = u.jitter;
      const bob = Math.sin(motionTime * (0.68 + (i % 4) * 0.08) + phase);
      const sway = Math.sin(motionTime * 0.39 + phase);
      const angle = u.a + motionTime * 0.12 + sceneScroll * 2.2 + sway * 0.13;
      const radius = (u.r + sway * 0.13) * kf.beanSpread * tighten * scaleFactor;
      const tremble = calm ? 0 : Math.sin(motionTime * 22 + phase) * 0.018
        * Math.sin(preCrack * Math.PI) * (1 - easedCrack * 0.7);

      const marginDriftX = u.side * easedMargin * 4.2;
      b.position.set(
        g.position.x + Math.cos(angle) * radius + marginDriftX + tremble,
        g.position.y + (u.h + bob * 0.14 + easedCrack * (i % 2 === 0 ? 0.35 : -0.3)) * scaleFactor,
        Math.sin(angle) * radius
      );
      b.scale.setScalar(scaleFactor * u.size * (1 - easedMargin * 0.22));
      b.rotation.set(
        i + bob * 0.22 + easedCrack * 1.4,
        i * 0.8 + motionTime * (0.16 + (i % 3) * 0.025) + easedCrack * 1.1,
        sway * 0.29 + easedCrack * 0.9
      );

      // Split left & right halves cleanly along the center crease
      const splitDist = easedCrack * (0.34 + (i % 3) * 0.14) + easedMargin * 0.22;
      u.leftHalf.position.set(-splitDist, easedCrack * 0.06, 0);
      u.leftHalf.rotation.set(easedCrack * 0.28, -easedCrack * 0.35, easedCrack * 0.55);
      u.rightHalf.position.set(splitDist, -easedCrack * 0.06, 0);
      u.rightHalf.rotation.set(-easedCrack * 0.25, easedCrack * 0.35, -easedCrack * 0.55);
    });

    // Animate crushed angular shards & fine grounds
    const shardBurst = smoothstep(Math.max(0, Math.min(1, (sceneScroll - 0.14) / 0.22)));
    const shardFadeOut = smoothstep(Math.max(0, Math.min(1, (sceneScroll - 0.38) / 0.22)));
    const shardOpacity = shardBurst * (1 - shardFadeOut * 0.88);
    shards.forEach((mesh, i) => {
      if (shardOpacity <= 0.01) {
        mesh.visible = false;
        return;
      }
      const u = mesh.userData;
      mesh.visible = true;
      mesh.material.opacity = shardOpacity * 0.92;
      const spread = (u.baseR + shardBurst * 1.35 + shardFadeOut * 1.8) * scaleFactor;
      mesh.position.set(
        g.position.x + Math.cos(u.angle + t * 0.12) * spread + u.burstDir.x * shardBurst * 0.65 * scaleFactor,
        g.position.y + u.burstDir.y * shardBurst * 1.4 * scaleFactor + Math.sin(t * 1.3 + i) * 0.08,
        Math.sin(u.angle + t * 0.12) * spread * 0.72 + u.burstDir.z * shardBurst * 0.45 * scaleFactor
      );
      mesh.rotation.set(t * u.spinX + shardBurst * 3.2, t * u.spinY + shardBurst * 2.6, i);
    });

    g.updateMatrixWorld();
    steamOrigin.set(0, liquid.position.y + 0.09, 0);
    g.localToWorld(steamOrigin);
    steam.forEach(wisp => {
      wisp.visible = !iced;
      if (iced) return;
      const { offset, lane, curl } = wisp.userData;
      const age = (offset + t * (0.19 + lane * 0.017)) % 1;
      const spread = age * age;
      const driftX = lane * (0.17 + spread * 0.43) +
        Math.sin(age * 7.5 + curl + t * 0.42) * (0.035 + spread * 0.32);
      const driftZ = lane * 0.13 + Math.cos(age * 5 + curl) * spread * 0.24;

      wisp.position.set(
        steamOrigin.x + driftX * scaleFactor,
        steamOrigin.y + (0.26 + age * 2.2) * scaleFactor,
        steamOrigin.z + driftZ * scaleFactor
      );
      wisp.scale.set((0.34 + age * 0.95) * scaleFactor, (0.54 + age * 0.98) * scaleFactor, 1);
      wisp.material.rotation = Math.sin(age * 6.2 + curl) * (0.08 + age * 0.49);
      const fadeIn = smoothstep(Math.min(1, age * 8));
      const fadeOut = 1 - smoothstep(Math.max(0, (age - 0.27) / 0.73));
      wisp.material.opacity = fadeIn * fadeOut * kf.steamOp * 0.74;
    });

    ren.render(scene, cam);
  });
} catch (e) {
  stage.innerHTML = '<p style="padding:24px;text-align:center;opacity:.8">The 3D cup couldn’t load on this device. The menu below still works.</p>';
}

// ---------------------------------------------------------------------------
// 8. Scroll-Driven Fine Grounds Dust Curtain (Story -> Menu Transition)
// ---------------------------------------------------------------------------
(function initGroundsCurtain() {
  const curtain = document.getElementById("grounds-curtain");
  if (!curtain) return;

  const palette = ["#3a1e12", "#4d2817", "#5c3320", "#73462c", "#8a5a3a"];
  const crumbs = [];
  const TOTAL = 48;

  for (let i = 0; i < TOTAL; i++) {
    const el = document.createElement("span");
    el.className = "ground-crumb";
    const size = 2.5 + Math.random() * 6.5;
    const baseOffset = (Math.random() - 0.5) * 44; // Clustered near center initially (% of width)
    const side = baseOffset < 0 ? -1 : 1;
    const topPct = 20 + Math.random() * 60;
    const rotStart = Math.random() * 360;
    const driftX = side * (90 + Math.random() * 240);
    const driftY = (Math.random() - 0.5) * 42;
    const rotDelta = side * (60 + Math.random() * 140);

    el.style.width = `${size}px`;
    el.style.height = `${size * (0.65 + Math.random() * 0.55)}px`;
    el.style.background = palette[i % palette.length];
    el.style.left = `calc(50% + ${baseOffset}%)`;
    el.style.top = `${topPct}%`;
    el.style.opacity = "0.55";
    curtain.appendChild(el);
    crumbs.push({ el, driftX, driftY, rotStart, rotDelta });
  }

  if (calm) return;

  let rafPending = false;
  function updateCurtain() {
    rafPending = false;
    const rect = curtain.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    // 0 when entering bottom of viewport, 1 when scrolled past upper quarter
    const progress = Math.max(0, Math.min(1, (vh * 0.9 - rect.top) / (vh * 0.85)));
    const eased = progress * progress * (3 - 2 * progress);

    for (const c of crumbs) {
      const tx = c.driftX * eased;
      const ty = c.driftY * eased;
      const rot = c.rotStart + c.rotDelta * eased;
      const op = Math.max(0.08, 0.72 * (1 - eased * 0.78));
      c.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(0)}deg)`;
      c.el.style.opacity = op.toFixed(2);
    }
  }

  function onScroll() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateCurtain);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateCurtain();
})();
})();

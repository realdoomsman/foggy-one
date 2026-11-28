// ---- edit these when the coin is live ----
const CONFIG = {
  ca: "CmBZie3F7x1ucmmaUnPyFvySNwPa4sk75pAhf4Pw3n4F",
  links: {
    buy: "https://pump.fun/coin/CmBZie3F7x1ucmmaUnPyFvySNwPa4sk75pAhf4Pw3n4F",
    chart: "https://dexscreener.com/solana/CmBZie3F7x1ucmmaUnPyFvySNwPa4sk75pAhf4Pw3n4F",
    x: "https://x.com/FindFoggy",
  },
};

const SIGHTINGS = [
  ["01_stairs", "stairwell", "4:51pm", "foggy coming downstairs to check if we're up"],
  ["02_pines", "pine forest", "6:02am", "you can't see foggy. foggy can't see you."],
  ["03_hospital", "hospital, room 2", "11:40am", "doctor: it's just a little fog. me:"],
  ["04_bathroom", "basement bathroom", "3:00am", "foggy is in the bathroom. he will not explain."],
  ["05_street_night", "cobblestone street", "1:17am", "walking home after selling the exact bottom"],
  ["06_cinema", "cinema hall", "9:30pm", "watching the chart like it's a movie"],
  ["07_vault", "bank vault", "unknown", "checking on his bags"],
  ["08_metro", "metro platform", "7:48am", "refreshing dexscreener like it owes him money"],
  ["09_daycare", "daycare", "5:59pm", "they left foggy at daycare. nobody came back."],
  ["10_phone_shop", "phone shop", "2:12pm", "buying a second phone to check the chart twice as fast"],
  ["11_hotel", "hotel room 404", "check-in", "checkout date: never"],
  ["12_rooftop", "rooftop", "8:20pm", "waiting for the pump to arrive"],
  ["13_snow", "snowy woods", "unknown", "foggy is lost. he's fine."],
  ["14_empty_room", "empty apartment", "the day after", "dev left. foggy stayed."],
  ["15_cafe", "cafe", "minute 47", "still waiting for his oat latte. not mad. he's foggy."],
  ["16_parking", "parking garage, level 3", "4:12am", "he was just standing there"],
  ["17_school_dance", "school hall", "7:30pm", "nobody asked him. he came anyway."],
  ["18_abandoned", "abandoned building", "unknown", "found where all the perfect memecoins went"],
  ["19_news", "tv studio", "live", "breaking news: foggy"],
  ["20_pool", "indoor pool", "3:15pm", "foggy does not know how to swim. he will not learn."],
  ["21_fog_army", "farm road", "dawn", "the fog is rolling in"],
  ["22_door", "your building", "right now", "knocking on your door to ask if you sold"],
  ["23_alley", "italy", "noon", "went to italy. nothing changed. still foggy."],
  ["24_lake", "the lake", "dusk", "standing on it. nobody told him he can't."],
  ["25_misty_hill", "the hill", "6:40am", "no roadmap. it's too foggy."],
  ["26_giant", "the horizon", "at 1b", "foggy at 1b"],
];

const $ = (s) => document.querySelector(s);

// ---- links + CA ----
document.querySelectorAll("[data-link]").forEach((a) => (a.href = CONFIG.links[a.dataset.link] || "#"));
if (CONFIG.ca) $("#ca-text").textContent = CONFIG.ca;
$("#ca-copy").addEventListener("click", async () => {
  const b = $("#ca-copy");
  if (!CONFIG.ca) { b.textContent = "not yet"; setTimeout(() => (b.textContent = "copy"), 1200); return; }
  await navigator.clipboard.writeText(CONFIG.ca);
  b.textContent = "copied";
  setTimeout(() => (b.textContent = "copy"), 1200);
});

// ---- galleries + lightbox ----
function openLightbox(src, cap, file) {
  $("#lb-img").src = src;
  $("#lb-cap").textContent = cap;
  $("#lb-dl").href = src;
  $("#lb-dl").download = file;
  $("#lightbox").hidden = false;
}
$("#lb-close").addEventListener("click", () => ($("#lightbox").hidden = true));
$("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") e.target.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#lightbox").hidden = true; });

SIGHTINGS.forEach(([id, place, time, quote], i) => {
  const c = document.createElement("div");
  c.className = "card";
  c.innerHTML = `<img loading="lazy" src="img/sightings/${id}.jpg" alt="foggy sighting: ${place}"><div class="meta"><b>#${String(i + 1).padStart(3, "0")} · ${place} · ${time}</b>${quote}</div>`;
  c.addEventListener("click", () => openLightbox(`img/sightings/${id}.jpg`, `${place}, ${time}: ${quote}`, `fog-${id}.jpg`));
  $("#grid").appendChild(c);

  const m = document.createElement("div");
  m.className = "card";
  m.innerHTML = `<img loading="lazy" src="img/memes/${id}.jpg" alt="foggy meme: ${quote}">`;
  m.addEventListener("click", () => openLightbox(`img/memes/${id}.jpg`, quote, `fog-meme-${id}.jpg`));
  $("#memes-grid").appendChild(m);
});

// ---- the fog: drifting puffs; the cursor wipes holes that slowly fill back in ----
(() => {
  const hero = $("#hero");
  const cv = $("#fogcanvas");
  const ctx = cv.getContext("2d");
  const mask = document.createElement("canvas");
  const mctx = mask.getContext("2d");
  const SCALE = 0.5;
  let W = 0, H = 0, puffs = [];

  function resize() {
    W = cv.width = mask.width = Math.ceil(hero.clientWidth * SCALE);
    H = cv.height = mask.height = Math.ceil(hero.clientHeight * SCALE);
    puffs = Array.from({ length: 46 }, () => ({
      x: Math.random() * W,
      y: H * (0.15 + Math.random() * 0.9),
      r: (0.18 + Math.random() * 0.32) * Math.max(W, H),
      v: (0.08 + Math.random() * 0.25) * (Math.random() < 0.5 ? -1 : 1),
      a: 0.04 + Math.random() * 0.08,
    }));
  }
  function wipe(e) {
    const r = cv.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    const x = (p.clientX - r.left) * SCALE, y = (p.clientY - r.top) * SCALE;
    const rad = Math.max(W, H) * 0.09;
    const g = mctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, "rgba(0,0,0,0.9)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    mctx.fillStyle = g;
    mctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  hero.addEventListener("mousemove", wipe);
  hero.addEventListener("touchmove", wipe, { passive: true });

  function frame() {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, W, H);
    // base veil, thicker near the ground
    const veil = ctx.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, "rgba(232,236,232,0.10)");
    veil.addColorStop(0.55, "rgba(226,230,226,0.22)");
    veil.addColorStop(1, "rgba(220,225,220,0.55)");
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
    for (const p of puffs) {
      p.x += p.v;
      if (p.x - p.r > W) p.x = -p.r;
      if (p.x + p.r < 0) p.x = W + p.r;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(240,243,240,${p.a})`);
      g.addColorStop(1, "rgba(240,243,240,0)");
      ctx.fillStyle = g;
      ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    // cut the wiped holes out, then let the holes fade (fog creeps back)
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(mask, 0, 0);
    mctx.globalCompositeOperation = "destination-out";
    mctx.fillStyle = "rgba(0,0,0,0.012)";
    mctx.fillRect(0, 0, W, H);
    mctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(frame);
  }
  window.addEventListener("resize", resize);
  resize();
  frame();
})();

// ---- meme maker ----
(() => {
  const cv = $("#mk-canvas");
  const ctx = cv.getContext("2d");
  const thumbs = $("#mk-thumbs");
  let current = SIGHTINGS[0][0];
  const cache = {};

  function load(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res((cache[id] = im));
      im.src = `img/sightings/${id}.jpg`;
    });
  }
  function wrap(text, maxW) {
    const out = [];
    for (const para of text.split("\n")) {
      let line = "";
      for (const w of para.split(/\s+/)) {
        const t = line ? line + " " + w : w;
        if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
      }
      out.push(line);
    }
    return out;
  }
  async function draw() {
    const im = await load(current);
    const S = 1080, style = $("#mk-style").value, text = $("#mk-text").value.trim();
    if (style === "top" && text) {
      ctx.font = "50px Arial, Helvetica, sans-serif";
      const lines = wrap(text, S - 90);
      const bar = 50 + 62 * lines.length + 30;
      cv.width = S; cv.height = S + bar;
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, S, bar);
      ctx.font = "50px Arial, Helvetica, sans-serif";
      ctx.fillStyle = "#0f0f0f"; ctx.textBaseline = "top";
      lines.forEach((l, i) => ctx.fillText(l, 45, 46 + i * 62));
      ctx.drawImage(im, 0, bar, S, S);
      return;
    }
    cv.width = S; cv.height = S;
    ctx.drawImage(im, 0, 0, S, S);
    if (style !== "impact" || !text) return;
    const [top, bot = ""] = text.toUpperCase().split("|");
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.lineJoin = "round"; ctx.strokeStyle = "#000"; ctx.fillStyle = "#fff";
    for (const [t, isTop] of [[top.trim(), true], [bot.trim(), false]]) {
      if (!t) continue;
      let size = 104, lines;
      do { ctx.font = `${size}px Impact, "Arial Black", sans-serif`; lines = wrap(t, S - 70); size -= 6; } while (lines.length > 2 && size > 60);
      size += 6;
      const lh = size * 1.08;
      const y0 = isTop ? 26 : S - 34 - lh * lines.length;
      ctx.lineWidth = Math.max(8, size / 7);
      lines.forEach((l, i) => { ctx.strokeText(l, S / 2, y0 + i * lh); ctx.fillText(l, S / 2, y0 + i * lh); });
    }
  }
  SIGHTINGS.forEach(([id]) => {
    const t = document.createElement("img");
    t.src = `img/sightings/${id}.jpg`;
    t.alt = id;
    t.addEventListener("click", () => {
      current = id;
      thumbs.querySelectorAll("img").forEach((x) => x.classList.toggle("on", x === t));
      draw();
    });
    if (id === current) t.classList.add("on");
    thumbs.appendChild(t);
  });
  $("#mk-text").addEventListener("input", draw);
  $("#mk-style").addEventListener("change", draw);
  $("#mk-random").addEventListener("click", () => {
    const pick = SIGHTINGS[Math.floor(Math.random() * SIGHTINGS.length)];
    thumbs.querySelectorAll("img")[SIGHTINGS.indexOf(pick)].click();
  });
  $("#mk-dl").addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = `fog-meme-${Date.now()}.png`;
    try {
      a.href = cv.toDataURL("image/png");
    } catch {
      // browsers block canvas export for pages opened straight from disk (file://)
      alert("download needs the site to be hosted (or run: npx serve site). opening the file directly blocks it.");
      return;
    }
    a.click();
  });
  document.fonts.ready.then(draw);
})();

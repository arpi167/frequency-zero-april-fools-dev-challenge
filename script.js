const tracks = [
  { name: "Invisible Song",  artist: "The Inaudible · 2024" },
  { name: "Frequency Zero",  artist: "Cosmic Void · 2024"   },
  { name: "Silent Banger",   artist: "DJ Nothing · 2024"    },
  { name: "The Nothing",     artist: "Pure Silence · 2024"  },
];

const msgs = [
  "Music is playing... 🎶",
  "You can't hear it 😌",
  "Check your ears",
  "Working perfectly on our side ✅",
  "Crystal clear sound ✨",
  "It's not us, it's you 😇",
  "Try harder to listen 👂",
  "Audio confirmed: flawless",
  "Upgrade your ears, maybe?",
  "Others are vibing right now 🎧",
];

let playing = false;
let secs    = 0;
const total = 120;
let tick    = null;
let mt      = null;
let mi      = 0;
let ti      = 0;
let liked   = false;

/* ── Canvas animated background ── */
(function initCanvas() {
  const canvas = document.getElementById("bgCanvas");
  const ctx    = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  /* Orbs */
  const orbs = [
    { x: 0.15, y: 0.15, r: 260, color: "29,185,84",  speed: 0.0006, angle: 0    },
    { x: 0.82, y: 0.80, r: 220, color: "124,58,237", speed: 0.0005, angle: 2    },
    { x: 0.50, y: 0.50, r: 180, color: "6,182,212",  speed: 0.0007, angle: 4    },
    { x: 0.20, y: 0.85, r: 160, color: "245,158,11", speed: 0.0004, angle: 1    },
    { x: 0.88, y: 0.15, r: 140, color: "236,72,153", speed: 0.0008, angle: 3    },
  ];

  /* Stars */
  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.2 + 0.2,
    o: Math.random() * 0.6 + 0.1,
    t: Math.random() * Math.PI * 2,
    s: Math.random() * 0.01 + 0.004,
  }));

  /* Aurora bands */
  const auroras = [
    { y: 0.25, color: "29,185,84",  alpha: 0.06, phase: 0,   speed: 0.0003 },
    { y: 0.55, color: "124,58,237", alpha: 0.05, phase: 2,   speed: 0.0004 },
    { y: 0.75, color: "6,182,212",  alpha: 0.04, phase: 1.5, speed: 0.0002 },
  ];

  function draw(ts) {
    const W = canvas.width;
    const H = canvas.height;

    /* Deep space base */
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    bg.addColorStop(0,   "#0d0d1a");
    bg.addColorStop(0.5, "#07070f");
    bg.addColorStop(1,   "#030308");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* Aurora bands */
    auroras.forEach(a => {
      a.phase += a.speed;
      const cy = H * a.y + Math.sin(a.phase) * H * 0.06;
      const grad = ctx.createLinearGradient(0, cy - 120, 0, cy + 120);
      grad.addColorStop(0,   `rgba(${a.color},0)`);
      grad.addColorStop(0.5, `rgba(${a.color},${a.alpha})`);
      grad.addColorStop(1,   `rgba(${a.color},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, cy - 120, W, 240);
    });

    /* Glowing orbs */
    orbs.forEach(o => {
      o.angle += o.speed * ts * 0.016;
      const cx = W * o.x + Math.cos(o.angle) * W * 0.06;
      const cy = H * o.y + Math.sin(o.angle * 1.3) * H * 0.06;
      const g  = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
      g.addColorStop(0,   `rgba(${o.color},0.22)`);
      g.addColorStop(0.5, `rgba(${o.color},0.08)`);
      g.addColorStop(1,   `rgba(${o.color},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
      ctx.fill();
    });

    /* Twinkling stars */
    stars.forEach(s => {
      s.t += s.s;
      const opacity = s.o * (0.6 + 0.4 * Math.sin(s.t));
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${opacity})`;
      ctx.fill();
    });

    /* Fine grid */
    ctx.strokeStyle = "rgba(255,255,255,0.025)";
    ctx.lineWidth   = 0.5;
    const gsize = 44;
    for (let x = 0; x < W; x += gsize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += gsize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();

/* ── Floating particles ── */
(function spawnParticles() {
  const container = document.querySelector(".particles");
  function spawn() {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:0;
      animation-duration:${Math.random() * 8 + 6}s;
      animation-delay:${Math.random() * 4}s;
      opacity:0;
    `;
    container.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }
  setInterval(spawn, 600);
})();

/* ── Helpers ── */
function fmt(s) {
  return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60;
}

function setMsg(text) {
  const el = document.getElementById("msg");
  el.classList.add("fade");
  setTimeout(() => { el.textContent = text; el.classList.remove("fade"); }, 350);
}

/* ── Play / Pause ── */
function toggle() {
  playing = !playing;
  const ic   = document.getElementById("picon");
  const dot  = document.getElementById("mdot");
  const pb   = document.getElementById("pbar");
  const ds   = document.getElementById("dspin");
  const wbars = document.querySelectorAll(".wbar");

  if (playing) {
    ic.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/>';
    dot.className = "msg-dot pulse";
    pb.classList.add("on");
    ds.classList.add("on");
    wbars.forEach(b => b.classList.add("on"));

    tick = setInterval(() => {
      secs = Math.min(secs + 1, total);
      pb.style.width = (secs / total * 100) + "%";
      document.getElementById("cur").textContent = fmt(secs);
      if (secs >= total) { reset(); setMsg("Track ended. You heard: nothing. 👏"); }
    }, 1000);

    mi = 0;
    setMsg(msgs[0]);
    mt = setInterval(() => { mi = (mi + 1) % msgs.length; setMsg(msgs[mi]); }, 3000);
  } else {
    stopAnim();
    setMsg("Paused. The silence continues.");
  }
}

function stopAnim() {
  const ic    = document.getElementById("picon");
  const dot   = document.getElementById("mdot");
  const pb    = document.getElementById("pbar");
  const ds    = document.getElementById("dspin");
  const wbars = document.querySelectorAll(".wbar");
  ic.innerHTML = '<polygon points="6,4 20,12 6,20"/>';
  dot.className = "msg-dot off";
  pb.classList.remove("on");
  ds.classList.remove("on");
  wbars.forEach(b => b.classList.remove("on"));
  clearInterval(tick);
  clearInterval(mt);
}

function reset() {
  stopAnim();
  playing = false;
  secs    = 0;
  document.getElementById("pbar").style.width = "0%";
  document.getElementById("cur").textContent  = "0:00";
}

/* ── Track switching ── */
function nextT() {
  ti = (ti + 1) % tracks.length;
  loadTrack();
  if (playing) setMsg("New track. Same silence. 🎉");
}

function prevT() {
  ti = (ti - 1 + tracks.length) % tracks.length;
  loadTrack();
}

function loadTrack() {
  document.getElementById("tname").textContent   = tracks[ti].name;
  document.getElementById("tartist").textContent = tracks[ti].artist;
  document.getElementById("snum").textContent    = String(ti + 1).padStart(2, "0") + " / 04";
  secs = 0;
  document.getElementById("pbar").style.width = "0%";
  document.getElementById("cur").textContent  = "0:00";
}

/* ── Volume ── */
function onVol(v) {
  document.getElementById("vnum").textContent = v + "%";
  if (playing) setMsg("Volume changed. Still silence. 🔊");
}

/* ── Like ── */
function toggleLike() {
  liked = !liked;
  const btn = document.getElementById("likebtn");
  btn.className = "like-btn" + (liked ? " liked" : "");
  btn.querySelector("svg").setAttribute("fill", liked ? "#ff4d6d" : "none");
}

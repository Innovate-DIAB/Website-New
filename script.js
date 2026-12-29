// ===== SCROLLING PHOTOS =====
const photos = ["presenting", "cad-lesson", "designing", "teamwork", "workshop", "getting-started"];
const track = document.getElementById("track");
for (const p of [...photos, ...photos]) {
  track.innerHTML += `<img src="images/meetings/${p}.jpg" alt="">`;
}

// ===== TEAM: [name, role, photo file name, bio] =====
const team = [
  ["Saikrish Elangovan", "Co-President", "sai", "Into coding and AI. On the winning team at Boeing's AI Hackathon."],
  ["Aditya Jain", "Co-President", "aditya", "Loves coding and AI. Won multiple inter-school competitions and Boeing's AI Hackathon."],
  ["Navya Gupta", "Head of Events", "navya", "Performer since age 3 who loves hosting events."],
  ["Zina Al Baddad", "Head of Communications", "zina", "Cinema fan and travel writer."],
  ["Aashritha Reddy Settipalli", "Communications", "aashritha", "TEDx speaker and cross country runner."],
  ["Zainab Aslam", "Head of Design", "zainab", "Theatre kid, figure skater and video editor."],
  ["Ada Narain", "Design & Social Media", "ada", "Singer, performer and huge Friends fan."],
  ["Reyansh Singh", "Social Media", "reyansh", "Into woodworking, architecture and sustainability."],
  ["Salvador Vasco Lopes", "Tech Team Head", "salvador", "Gamer who codes and builds in CAD."],
  ["Rudrakshi Chaudhary", "Tech Support Lead", "rud", "Passionate for coding, AI, design, and building gadgets"],
  ["Arjun Chopra", "Tech Innovation Lead", "arjun", "Problem-solver who brings tech into real life."],
  ["Kriyansh Aggarwal", "Chief Finance Officer", "kriyansh", "Cricket fan with a head for business."],
  ["Riaan Parikh", "Finance Director", "riaan", "Ten years of 3D printing, coding and tech."],
  ["Agastya Johri", "Finance Team", "agastya", "Competitive cricketer into business and tech."],
];

const grid = document.getElementById("grid");
for (const [name, role, pic, bio] of team) {
  grid.innerHTML += `
    <div class="flip" onclick="this.classList.toggle('on')">
      <div>
        <div class="face"><img src="images/team/${pic}.jpg" alt=""><h3>${name}</h3><p>${role}</p></div>
        <div class="face back"><h3>${name}</h3><p>${bio}</p></div>
      </div>
    </div>`;
}

// ===== COUNTDOWN TO WEDNESDAY =====
const days = (3 - new Date().getDay() + 7) % 7; // 3 = Wednesday
next.textContent = days === 0 ? "We meet TODAY at lunch!" : `Next meeting in ${days} day${days > 1 ? "s" : ""}`;

// ===== MOVING WORDS IN THE BACKGROUND =====
const words = document.getElementById("words");
for (let i = 0; i < 40; i++) {
  words.innerHTML += `<div>${"INNOVATION. CODING. ARTIFICIAL INTELLIGENCE. ".repeat(20)}</div>`;
}

// ===== INNO THE BRAIN PET =====
const inno = document.getElementById("inno");
const bubble = document.getElementById("bubble");
let p = 0, x = 0, y = 0, held = false, falling = false;

function loop() {
  const w = innerWidth - 60, h = innerHeight - 60;
  let r = 15;
  if (falling) {
    y += 15;
    if (y >= h) { y = h; falling = false; p = x; }
  } else if (!held) {
    p = (p + 1.5) % (2 * (w + h));
    if (p < w)            { x = p;           y = h;           r = 0; }
    else if (p < w + h)   { x = w;           y = h - (p - w); r = -90; }
    else if (p < 2*w + h) { x = 2*w + h - p; y = 0;           r = 180; }
    else                  { x = 0;           y = p - 2*w - h; r = 90; }
  }
  inno.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
  bubble.style.transform = `translate(${Math.min(x, innerWidth - 230)}px, ${Math.max(70, y - 60)}px)`;
  requestAnimationFrame(loop);
}
loop();

// drag Inno around (a quick click makes it talk instead)
let dragged = false, sx = 0, sy = 0;
inno.onpointerdown = (e) => { held = true; dragged = false; sx = e.clientX; sy = e.clientY; inno.setPointerCapture(e.pointerId); };
inno.onpointermove = (e) => {
  if (held && Math.hypot(e.clientX - sx, e.clientY - sy) > 5) dragged = true;
  if (dragged) { x = e.clientX - 30; y = e.clientY - 30; }
};
inno.onpointerup = () => {
  held = false;
  if (dragged) { falling = true; x = Math.max(0, Math.min(x, innerWidth - 60)); }
  else talk();
};

// Inno talks
const lines = [next.textContent, "Free food at meetings 🍕", "Have you shipped yet?", "I'm Inno, the club brain!", "Psst… check out the gallery"];
let bubbleTimer;
function talk() {
  bubble.textContent = lines[Math.floor(Math.random() * lines.length)];
  bubble.classList.add("on");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("on"), 2500);
}

// squish Inno
inno.ondblclick = () => {
  inno.classList.add("squish");
  setTimeout(() => inno.classList.remove("squish"), 1000);
};

// ===== STATS: count up when scrolled into view =====
const counter = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target, to = +el.dataset.to, start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / 1500);
    el.textContent = Math.round(to * (1 - (1 - t) ** 3)) + (t === 1 ? el.dataset.plus || "" : "");
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  counter.unobserve(el);
}));
document.querySelectorAll(".count").forEach((el) => counter.observe(el));

// ===== LIVE PROJECTS: 3 random approved ones from the gallery =====
fetch("https://innovatediab-gallery.dino.icu/showcase.json")
  .then((res) => res.json())
  .then((data) => {
    const all = Object.values(data).flat().filter((s) => s.status === "approved");
    const picks = all.sort(() => Math.random() - 0.5).slice(0, 3);
    document.getElementById("ships").innerHTML = picks.map((s) => `
      <a class="card tape ship" href="https://innovatediab-gallery.dino.icu" target="_blank">
        <h3>${s.title}</h3>
        <p class="by">by ${s.author}</p>
        <p>${s.description}</p>
      </a>`).join("");
  });

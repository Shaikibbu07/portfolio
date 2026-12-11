(function () {
'use strict';

const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

/* ═══════════ PRELOADER ═══════════ */
const preloader = document.getElementById('preloader');
const plName = document.getElementById('pl-name');
const plLine = document.getElementById('pl-line');
const plPct = document.getElementById('pl-pct');

'SHAIK IBRAHEEM'.split('').forEach((ch, i) => {
  const s = document.createElement('span');
  s.textContent = ch === ' ' ? '\u00A0' : ch;
  s.style.transitionDelay = (i * 0.04) + 's';
  plName.appendChild(s);
});

let pct = 0;
function tickPreloader() {
  pct += Math.floor(Math.random() * 14) + 8;
  if (pct > 100) pct = 100;
  plPct.textContent = (pct < 10 ? '0' : '') + pct + '%';
  if (pct < 100) {
    setTimeout(tickPreloader, 50);
  } else {
    setTimeout(() => {
      preloader.classList.add('done');
      startIntro();
    }, 240);
  }
}

setTimeout(() => {
  plName.querySelectorAll('span').forEach(s => s.classList.add('show'));
  setTimeout(() => plLine.classList.add('go'), 240);
  setTimeout(tickPreloader, 380);
}, 140);

/* ═══════════ INTRO SEQUENCE ═══════════ */
function startIntro() {
  document.getElementById('nav').classList.add('show');
  document.getElementById('status').classList.add('show');
  document.getElementById('scroll-cue').classList.add('show');
  const rail = document.getElementById('section-rail');
  if (rail) rail.classList.add('show');
  document.querySelectorAll('.hero-name .line span').forEach((s, i) => {
    setTimeout(() => s.classList.add('show'), i * 110);
  });
  setTimeout(startTypewriter, 700);
}

/* ═══════════ TIME GREETING ═══════════ */
const h = new Date().getHours();
document.getElementById('hero-greeting').textContent =
  (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + ', welcome.';

/* ═══════════ TYPEWRITER ═══════════ */
const phrases = [
  'Building modular REST backends with Spring Boot.',
  'Crafting React 18 & TypeScript frontends.',
  'Engineering FastAPI & ML cybersecurity systems.',
  'Solved 1000+ algorithmic problems.',
  'Seeking SDE internship opportunities.'
];
let pi = 0, ci = 0, deleting = false;
const twEl = document.getElementById('typewriter');
function startTypewriter() { typeStep(); }
function typeStep() {
  const phrase = phrases[pi];
  ci += deleting ? -1 : 1;
  twEl.textContent = phrase.substring(0, ci);
  let speed = deleting ? 36 : 72;
  if (!deleting && ci === phrase.length) { speed = 2100; deleting = true; }
  else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; speed = 350; }
  setTimeout(typeStep, speed);
}

/* ═══════════ THREE.JS SCENE ═══════════ */
const canvasWrap = document.getElementById('canvas-wrap');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050507, 0.0055);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 0, 80);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
canvasWrap.appendChild(renderer.domElement);

const pCount = innerWidth < 768 ? 750 : 2400;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(pCount * 3);
const pCol = new Float32Array(pCount * 3);
const pKinds = new Uint8Array(pCount); // 0 = neutral, 1 = accent, 2 = accent2
const accentC = new THREE.Color('#ff4d2e');
const accent2C = new THREE.Color('#7cffb2');
const lightNeutralC = new THREE.Color('#222228');
const darkNeutralC = new THREE.Color('#ffffff');

for (let i = 0; i < pCount; i++) {
  const idx = i * 3;
  pPos[idx] = (Math.random() - 0.5) * 125;
  pPos[idx + 1] = (Math.random() - 0.5) * 125;
  pPos[idx + 2] = (Math.random() - 0.5) * 320 - 60;
  const r = Math.random();
  const kind = r > 0.94 ? 1 : r > 0.88 ? 2 : 0;
  pKinds[i] = kind;
  const c = kind === 1 ? accentC : kind === 2 ? accent2C : darkNeutralC;
  pCol[idx] = c.r; pCol[idx + 1] = c.g; pCol[idx + 2] = c.b;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
const pMat = new THREE.PointsMaterial({
  size: 0.14, vertexColors: true, transparent: true,
  opacity: 0.72, blending: THREE.AdditiveBlending
});
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

function updateParticleTheme(isLight) {
  const neutral = isLight ? lightNeutralC : darkNeutralC;
  const colAttr = pGeo.getAttribute('color');
  for (let i = 0; i < pCount; i++) {
    if (pKinds[i] === 0) {
      colAttr.setXYZ(i, neutral.r, neutral.g, neutral.b);
    }
  }
  colAttr.needsUpdate = true;
  scene.fog.color.setHex(isLight ? 0xf5f5f0 : 0x050507);
  pMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
  pMat.opacity = isLight ? 0.45 : 0.72;
}

const shapes = [];
const geos = [
  new THREE.IcosahedronGeometry(2.5, 0),
  new THREE.TorusGeometry(2, 0.55, 6, 18),
  new THREE.OctahedronGeometry(2.1, 0),
  new THREE.TetrahedronGeometry(2.4, 0),
  new THREE.IcosahedronGeometry(1.6, 1)
];
const sColors = [0xff4d2e, 0x7cffb2, 0x6366f1, 0xffffff, 0xff4d2e];
for (let i = 0; i < 8; i++) {
  const mat = new THREE.MeshBasicMaterial({
    color: sColors[i % sColors.length], wireframe: true,
    transparent: true, opacity: 0.06 + Math.random() * 0.06
  });
  const mesh = new THREE.Mesh(geos[i % geos.length], mat);
  mesh.position.set(
    (Math.random() - 0.5) * 52,
    (Math.random() - 0.5) * 42,
    -Math.random() * 190 - 20
  );
  mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  mesh.scale.setScalar(0.85 + Math.random());
  shapes.push({
    mesh,
    rx: (Math.random() - 0.5) * 0.003,
    ry: (Math.random() - 0.5) * 0.005
  });
  scene.add(mesh);
}

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* ═══════════ CUSTOM SMOOTH SCROLL ═══════════ */
let scrollTarget = 0, scrollCurrent = 0;
const EASE = 0.075;
const camStart = 80, camTravel = 210;
window.addEventListener('scroll', () => { scrollTarget = scrollY; }, { passive: true });

/* ═══════════ CURSOR & PHOTO TILT ═══════════ */
let mx = innerWidth / 2, my = innerHeight / 2;
let rx = mx, ry = my;
const trails = [document.getElementById('ct0'), document.getElementById('ct1'), document.getElementById('ct2')];
const tPos = trails.map(() => ({ x: mx, y: my }));
const dot = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
const label = document.getElementById('cur-label');

if (!isTouch) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  document.addEventListener('mouseover', e => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      ring.classList.add('active');
      label.textContent = target.getAttribute('data-cursor') || '';
    }
  });
  document.addEventListener('mouseout', e => {
    const target = e.target.closest('[data-cursor]');
    if (target && (!e.relatedTarget || !target.contains(e.relatedTarget))) {
      ring.classList.remove('active');
      label.textContent = '';
    }
  });
}

let camMX = 0, camMY = 0, camTX = 0, camTY = 0;
if (!isTouch) {
  window.addEventListener('mousemove', e => {
    camTX = (e.clientX / innerWidth - 0.5) * 2;
    camTY = (e.clientY / innerHeight - 0.5) * 2;
  });
}

/* ═══════════ SECTION CONFIG ═══════════ */
const SECTIONS = {
  hero:       { el: document.getElementById('layer-hero'),       range: [0.00, 0.11], label: 'HERO' },
  marquee:    { el: document.getElementById('layer-marquee'),    range: [0.09, 0.17], label: 'TECH' },
  about:      { el: document.getElementById('layer-about'),      range: [0.15, 0.28], label: 'ABOUT' },
  skills:     { el: document.getElementById('layer-skills'),     range: [0.26, 0.40], label: 'SKILLS' },
  projects:   { el: document.getElementById('layer-projects'),   range: [0.38, 0.70], label: 'WORK' },
  experience: { el: document.getElementById('layer-experience'), range: [0.68, 0.84], label: 'EXPERIENCE' },
  contact:    { el: document.getElementById('layer-contact'),    range: [0.82, 1.00], label: 'CONTACT' }
};

const scrollBar = document.getElementById('scroll-bar');
const statusSec = document.getElementById('status-section');
const statusPct = document.getElementById('status-pct');
const scrollCue = document.getElementById('scroll-cue');
const nav = document.getElementById('nav');
const projTabs = document.querySelectorAll('.proj-tab');
let statsAnimated = false, skillsAnimated = false;

function updateProjectCards(lp) {
  const projP = Math.max(0, Math.min(1, (lp - 0.04) / 0.92));
  const cards = document.querySelectorAll('.project-card');
  let closestIdx = 0;
  let closestDist = Infinity;

  cards.forEach((card, i) => {
    const targetP = i / (cards.length - 1);
    const dist = projP - targetP;
    if (Math.abs(dist) < closestDist) {
      closestDist = Math.abs(dist);
      closestIdx = i;
    }
    if (Math.abs(dist) < 0.34) {
      const cOpacity = 1 - Math.abs(dist) * 3.1;
      card.style.opacity = Math.max(0, cOpacity);
      card.style.transform = `translateY(${dist * 95}vh) scale(${1 - Math.abs(dist) * 0.14})`;
      card.style.pointerEvents = Math.abs(dist) < 0.14 ? 'auto' : 'none';
    } else {
      card.style.opacity = 0;
      card.style.pointerEvents = 'none';
    }
  });

  projTabs.forEach((tab, i) => tab.classList.toggle('active', i === closestIdx));
}

/* ═══════════ ANIMATION LOOP ═══════════ */
function frame() {
  requestAnimationFrame(frame);

  scrollCurrent += (scrollTarget - scrollCurrent) * EASE;
  const maxScroll = document.body.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollCurrent / maxScroll)) : 0;

  camMX += (camTX - camMX) * 0.04;
  camMY += (camTY - camMY) * 0.04;
  camera.position.z = camStart - progress * camTravel;
  camera.position.x = camMX * 3.2;
  camera.position.y = -camMY * 2.2;
  camera.rotation.z = camMX * 0.025;

  particles.rotation.y += 0.0003;
  shapes.forEach(s => { s.mesh.rotation.x += s.rx; s.mesh.rotation.y += s.ry; });

  if (!isTouch) {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    tPos[0].x += (mx - tPos[0].x) * 0.22;
    tPos[0].y += (my - tPos[0].y) * 0.22;
    trails[0].style.left = tPos[0].x + 'px'; trails[0].style.top = tPos[0].y + 'px';
    for (let i = 1; i < tPos.length; i++) {
      tPos[i].x += (tPos[i - 1].x - tPos[i].x) * 0.22;
      tPos[i].y += (tPos[i - 1].y - tPos[i].y) * 0.22;
      trails[i].style.left = tPos[i].x + 'px'; trails[i].style.top = tPos[i].y + 'px';
    }
  }

  scrollBar.style.width = (progress * 100) + '%';
  statusPct.textContent = (progress * 100).toFixed(1) + '%';
  nav.classList.toggle('scrolled', progress > 0.04);
  scrollCue.style.opacity = Math.max(0, 1 - progress * 14);

  let activeKey = 'hero';
  let activeLabel = 'HERO';
  for (const key in SECTIONS) {
    const sec = SECTIONS[key];
    const [start, end] = sec.range;
    if (progress >= start - 0.02 && progress <= end + 0.02) {
      const lp = Math.max(0, Math.min(1, (progress - start) / (end - start)));
      const fadeIn = Math.min(lp / 0.18, 1);
      const fadeOut = key === 'contact' ? 1 : Math.min((1 - lp) / 0.18, 1);
      let opacity = Math.min(fadeIn, fadeOut);
      let transform = '';

      if (key === 'hero') {
        opacity = 1 - lp * 1.5;
        transform = `scale(${1 - lp * 0.07}) translateY(${lp * 50}px)`;
        if (opacity < 0) opacity = 0;
      } else if (key === 'marquee') {
        transform = `scale(${0.92 + opacity * 0.08})`;
      } else if (key === 'projects') {
        updateProjectCards(lp);
      } else if (key === 'about') {
        transform = `translateY(${(1 - fadeIn) * 32}px)`;
        if (fadeIn > 0.45 && !statsAnimated) {
          statsAnimated = true;
          document.querySelectorAll('.counter').forEach(el => animateCounter(el, +el.dataset.target));
        }
      } else if (key === 'skills') {
        if (fadeIn > 0.45 && !skillsAnimated) {
          skillsAnimated = true;
          document.querySelectorAll('.skill-fill').forEach((bar, i) => {
            setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, i * 40);
          });
        }
      } else if (key === 'experience') {
        sec.el.querySelectorAll('.timeline-item').forEach((item, i) => {
          if (lp > 0.03 + i * 0.05) item.classList.add('show');
        });
      } else if (key === 'contact') {
        transform = `translateY(${(1 - fadeIn) * 44}px)`;
      }

      sec.el.style.opacity = opacity;
      sec.el.style.transform = transform;
      sec.el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';

      if (lp >= 0.08 && lp <= 0.92) {
        activeKey = key;
        activeLabel = sec.label;
      }
    } else {
      sec.el.style.opacity = 0;
      sec.el.style.pointerEvents = 'none';
    }
  }

  statusSec.textContent = activeLabel;
  document.querySelectorAll('.nav-links a, .rail-dot').forEach(el => {
    const s = el.dataset.section;
    const matchKey = activeKey === 'marquee' ? 'hero' : activeKey;
    el.classList.toggle('active', s === matchKey);
  });

  renderer.render(scene, camera);
}

if (!reduced) {
  frame();
} else {
  Object.values(SECTIONS).forEach(s => { s.el.style.opacity = 1; s.el.style.pointerEvents = 'auto'; });
  document.querySelectorAll('.timeline-item').forEach(item => item.classList.add('show'));
  document.querySelectorAll('.skill-fill').forEach(bar => { bar.style.width = bar.dataset.w + '%'; });
  document.querySelectorAll('.counter').forEach(el => { el.textContent = el.dataset.target; });
  renderer.render(scene, camera);
}

function animateCounter(el, target) {
  const dur = 1500;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* ═══════════ NAVIGATION & JUMP HELPERS ═══════════ */
function navTo(key, ratio) {
  if (!SECTIONS[key]) return;
  const maxScroll = document.body.scrollHeight - innerHeight;
  const [start, end] = SECTIONS[key].range;
  const r = typeof ratio === 'number' ? ratio : (key === 'hero' ? 0 : key === 'contact' ? 0.55 : 0.32);
  window.scrollTo({ top: (start + (end - start) * r) * maxScroll, behavior: 'smooth' });
}

function jumpToProject(idx) {
  const cards = document.querySelectorAll('.project-card');
  if (!cards.length) return;
  const targetP = idx / (cards.length - 1);
  const lp = 0.04 + targetP * 0.92;
  navTo('projects', lp);
}

document.querySelectorAll('[data-section]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navTo(el.dataset.section);
  });
});

projTabs.forEach(tab => {
  tab.addEventListener('click', () => jumpToProject(+tab.dataset.proj));
});

/* ═══════════ EXPERIENCE TABS ═══════════ */
const expTabs = document.querySelectorAll('.exp-tab');
const expPanels = document.querySelectorAll('.exp-panel');
expTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    expTabs.forEach(t => t.classList.toggle('active', t === tab));
    expPanels.forEach(p => p.classList.toggle('active', p.dataset.panel === target));
    if (target === 'timeline') {
      document.querySelectorAll('.timeline-item').forEach(item => item.classList.add('show'));
    }
  });
});

/* ═══════════ THEME TOGGLE ═══════════ */
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  const isLight = document.documentElement.classList.toggle('light');
  themeBtn.textContent = isLight ? '☾' : '☀';
  updateParticleTheme(isLight);
  showToast(isLight ? 'Light mode' : 'Dark mode');
});

/* ═══════════ COPY EMAIL & CONTACT FORM ═══════════ */
function copyEmail() {
  const email = 'shaikibbu548@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast('Copied: ' + email)).catch(() => showToast(email));
  } else {
    showToast(email);
  }
}
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmail);

document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:shaikibbu548@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening email client ✓');
  form.reset();
});

/* ═══════════ COMMAND PALETTE ═══════════ */
const cmdEl = document.getElementById('cmd');
const cmdInput = document.getElementById('cmd-input');
const cmdList = document.getElementById('cmd-list');
const COMMANDS = [
  { label: 'Go to About', key: '↵', action: () => navTo('about') },
  { label: 'Go to Skills', key: '↵', action: () => navTo('skills') },
  { label: 'Go to Projects', key: '↵', action: () => navTo('projects') },
  { label: 'Project 01: HireFlow', key: '01', action: () => jumpToProject(0) },
  { label: 'Project 02: CyberGuard AI', key: '02', action: () => jumpToProject(1) },
  { label: 'Project 03: GMV-DF (SIH Finalist)', key: '03', action: () => jumpToProject(2) },
  { label: 'Project 04: TV7ibbu News Portal', key: '04', action: () => jumpToProject(3) },
  { label: 'Go to Experience & Credentials', key: '↵', action: () => navTo('experience') },
  { label: 'Go to Contact', key: '↵', action: () => navTo('contact') },
  { label: 'Download Resume (PDF)', key: '↓', action: () => window.open('resume.pdf', '_blank') },
  { label: 'Copy Email Address', key: '⌘C', action: copyEmail },
  { label: 'Open GitHub', key: '↗', action: () => window.open('https://github.com/Shaikibbu07', '_blank') },
  { label: 'Open LinkedIn', key: '↗', action: () => window.open('https://www.linkedin.com/in/ibraheem-shaik-914930317/', '_blank') },
  { label: 'Open LeetCode', key: '↗', action: () => window.open('https://leetcode.com/u/ibbu07_x-dev/', '_blank') },
  { label: 'Toggle Light / Dark Theme', key: '↵', action: () => themeBtn.click() },
  { label: 'Back to Top', key: '↑', action: () => navTo('hero', 0) }
];
let cmdSel = 0;

function renderCmds(filter) {
  const q = (filter || '').toLowerCase();
  const filtered = COMMANDS.filter(c => c.label.toLowerCase().includes(q));
  cmdList.innerHTML = '';
  filtered.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'cmd-item' + (i === 0 ? ' sel' : '');
    div.innerHTML = `<span>${c.label}</span><span class="key">${c.key}</span>`;
    div.addEventListener('click', () => { c.action(); toggleCmd(); });
    div.addEventListener('mouseenter', () => {
      cmdList.querySelectorAll('.cmd-item').forEach(x => x.classList.remove('sel'));
      div.classList.add('sel');
      cmdSel = i;
    });
    cmdList.appendChild(div);
  });
  cmdSel = 0;
}

function toggleCmd() {
  const open = cmdEl.classList.toggle('open');
  if (open) { cmdInput.value = ''; renderCmds(''); setTimeout(() => cmdInput.focus(), 80); }
}

document.getElementById('cmd-btn').addEventListener('click', toggleCmd);
cmdEl.addEventListener('click', e => { if (e.target === cmdEl) toggleCmd(); });
cmdInput.addEventListener('input', e => renderCmds(e.target.value));

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleCmd(); }
  if (!cmdEl.classList.contains('open')) return;
  if (e.key === 'Escape') toggleCmd();
  const items = cmdList.querySelectorAll('.cmd-item');
  if (!items.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); cmdSel = (cmdSel + 1) % items.length; items.forEach((x, i) => x.classList.toggle('sel', i === cmdSel)); }
  if (e.key === 'ArrowUp') { e.preventDefault(); cmdSel = (cmdSel - 1 + items.length) % items.length; items.forEach((x, i) => x.classList.toggle('sel', i === cmdSel)); }
  if (e.key === 'Enter') {
    e.preventDefault();
    const q = cmdInput.value.toLowerCase();
    const filtered = COMMANDS.filter(c => c.label.toLowerCase().includes(q));
    if (filtered[cmdSel]) { filtered[cmdSel].action(); toggleCmd(); }
  }
});

/* ═══════════ TOAST ═══════════ */
function showToast(msg) {
  const area = document.getElementById('toast-area');
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  area.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2500);
}

/* ═══════════ KONAMI CODE ═══════════ */
const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let ki = 0;
document.addEventListener('keydown', e => {
  if (e.key === konami[ki]) { ki++; if (ki === konami.length) { ki = 0; activateMatrix(); } }
  else ki = 0;
});

function activateMatrix() {
  showToast('Matrix Mode Activated');
  document.documentElement.style.setProperty('--accent', '#00ff66');
  document.documentElement.style.setProperty('--accent2', '#00cc52');
  setTimeout(() => {
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent2');
    showToast('Matrix Mode ended');
  }, 8000);
}

})();

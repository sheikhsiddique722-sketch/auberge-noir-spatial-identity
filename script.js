/* ---- Scroll reveal ---- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
document.querySelectorAll('section, .space-card, .way-block, .material, .stat').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

/* ---- Scroll progress bar ---- */
const spEl = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
  spEl.style.width = Math.min(pct, 100) + '%';
}, { passive: true });

/* ---- Custom ember cursor ---- */
const cur  = document.getElementById('cursor');
const curR = document.getElementById('cursor-ring');
let mx = -200, my = -200, rx = -200, ry = -200;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  cur.style.left  = mx + 'px';
  cur.style.top   = my + 'px';
  curR.style.left = rx + 'px';
  curR.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.width  = '20px';
    cur.style.height = '20px';
    curR.style.width  = '60px';
    curR.style.height = '60px';
    curR.style.borderColor = 'rgba(181,137,78,0.9)';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.width  = '8px';
    cur.style.height = '8px';
    curR.style.width  = '36px';
    curR.style.height = '36px';
    curR.style.borderColor = 'rgba(181,137,78,0.45)';
  });
});

/* ---- Hero image subtle zoom-in on load ---- */
const heroImg = document.getElementById('hero-img');
if (heroImg) {
  const onLoad = () => heroImg.classList.add('loaded');
  if (heroImg.complete) { onLoad(); }
  else { heroImg.addEventListener('load', onLoad); }
}

/* ---- Ember particles in hero ---- */
const emberContainer = document.getElementById('embers');
if (emberContainer) {
  const count = 22;
  for (let i = 0; i < count; i++) {
    const e = document.createElement('div');
    e.className = 'ember';
    const size = 2 + Math.random() * 3;
    e.style.cssText = [
      'left:' + (Math.random() * 100) + '%',
      'width:' + size + 'px',
      'height:' + size + 'px',
      '--dur:' + (3.5 + Math.random() * 5) + 's',
      '--delay:' + (Math.random() * 7) + 's',
      '--drift:' + (Math.random() * 70 - 35) + 'px'
    ].join(';');
    emberContainer.appendChild(e);
  }
}

document.getElementById('yr').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-btn');
function toggleMenu(open) {
  document.body.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click',()=>toggleMenu(!document.body.classList.contains('open')));
document.querySelectorAll('#primary a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && document.body.classList.contains('open')) {toggleMenu(false);menuButton.focus();}
});
/* Scroll fade-in */
document.documentElement.classList.add('js');
const fadeEls = document.querySelectorAll('.card,.step,.stat,.faq details,.intro p');
fadeEls.forEach(el => el.classList.add('fade'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
fadeEls.forEach(el => io.observe(el));

/* Reviews carousel */
const track = document.getElementById('reviewTrack');
if (track) {
  const step = () => track.querySelector('.review').offsetWidth + 22;
  document.querySelector('.car-btn.next').addEventListener('click', () => {
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
    track.scrollBy({ left: end ? -track.scrollWidth : step(), behavior: 'smooth' });
  });
  document.querySelector('.car-btn.prev').addEventListener('click', () => {
    track.scrollBy({ left: track.scrollLeft <= 10 ? track.scrollWidth : -step(), behavior: 'smooth' });
  });
}

/* Lightbox with zoom, pan, pinch */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let scale = 1, tx = 0, ty = 0, moved = false, startDist = 0, startScale = 1;
const pts = new Map();

function apply() { lbImg.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; }
function setScale(s) {
  scale = Math.min(5, Math.max(1, s));
  if (scale === 1) { tx = 0; ty = 0; }
  lbImg.style.cursor = scale > 1 ? 'grab' : 'zoom-in';
  apply();
}
function openLB(src, alt) {
  lbImg.src = src; lbImg.alt = alt || '';
  scale = 1; tx = 0; ty = 0; apply();
  lb.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeLB() {
  lb.classList.remove('show');
  document.body.style.overflow = '';
}

document.querySelectorAll('.zoomable').forEach(img =>
  img.addEventListener('click', () => openLB(img.currentSrc || img.src, img.alt)));

lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
lb.querySelector('.lb-x').addEventListener('click', closeLB);
lb.querySelectorAll('[data-z]').forEach(b =>
  b.addEventListener('click', e => { e.stopPropagation(); setScale(scale + parseFloat(b.dataset.z)); }));
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('show')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === '+' || e.key === '=') setScale(scale + 0.5);
  if (e.key === '-') setScale(scale - 0.5);
});
lb.addEventListener('wheel', e => {
  e.preventDefault();
  setScale(scale + (e.deltaY < 0 ? 0.4 : -0.4));
}, { passive: false });

lbImg.addEventListener('pointerdown', e => {
  lbImg.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  moved = false;
  if (pts.size === 2) {
    const [a, b] = [...pts.values()];
    startDist = Math.hypot(a.x - b.x, a.y - b.y);
    startScale = scale;
  }
});
lbImg.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return;
  const p = pts.get(e.pointerId);
  if (pts.size === 2) {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const [a, b] = [...pts.values()];
    setScale(startScale * Math.hypot(a.x - b.x, a.y - b.y) / startDist);
    moved = true;
    return;
  }
  if (scale > 1) {
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
    tx += dx; ty += dy; apply();
  }
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
['pointerup', 'pointercancel'].forEach(t =>
  lbImg.addEventListener(t, e => pts.delete(e.pointerId)));
lbImg.addEventListener('click', e => {
  e.stopPropagation();
  if (moved) return;
  setScale(scale > 1 ? 1 : 2.5);
});

/* Quote form */
const form = document.getElementById('quoteForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) { form.reset(); status.textContent = "Thanks! We'll be in touch shortly."; }
    else throw new Error();
  } catch {
    status.textContent = 'Something went wrong. Please call 519-636-9023.';
  }
});
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('img[src*="logo.jpeg"]').forEach(function (img) {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});

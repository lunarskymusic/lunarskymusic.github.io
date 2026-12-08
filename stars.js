// Ciel étoilé animé
const c = document.getElementById('stars');
const ctx = c.getContext('2d');
let stars = [];
function resize() {
  c.width = innerWidth; c.height = innerHeight;
  stars = Array.from({ length: Math.floor(c.width * c.height / 4000) }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: Math.random() * 1.3 + .2, p: Math.random() * Math.PI * 2, s: Math.random() * .02 + .005
  }));
}
function draw() {
  ctx.clearRect(0, 0, c.width, c.height);
  for (const s of stars) {
    s.p += s.s;
    ctx.globalAlpha = .4 + Math.sin(s.p) * .4 + .2;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize(); draw();
document.getElementById('year').textContent = new Date().getFullYear();
// Galerie : bouton "Voir plus"
const g = document.querySelector('.gallery'), vb = document.getElementById('voir-plus');
if (g && vb) {
  if (g.children.length <= 12) vb.remove();
  vb.addEventListener('click', () => {
    const open = g.classList.toggle('collapsed');
    vb.textContent = open ? 'Voir plus de photos' : 'Voir moins';
  });
}
// Clips : bouton "Voir plus"
const cl = document.querySelector('.clips'), cb = document.getElementById('voir-plus-clips');
if (cl && cb) {
  if (cl.children.length <= 4) cb.remove();
  cb.addEventListener('click', () => {
    const closed = cl.classList.toggle('collapsed');
    cb.textContent = closed ? 'Voir plus de clips' : 'Voir moins';
  });
}

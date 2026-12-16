// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

// MOBILE NAV
const burger = document.getElementById('navBurger');
const drawer = document.getElementById('navDrawer');
burger.addEventListener('click', () => drawer.classList.toggle('open'));
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

// SCROLL REVEAL
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// NEURAL NETWORK BACKGROUND ANIMATION
(function() {
  const canvas = document.getElementById('neural-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const NODE_COUNT = 60;
  const MAX_DIST = 160;
  const COLORS = ['99,102,241', '34,211,238', '167,139,250'];
  let nodes = [], W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.8,
      a: Math.random() * 0.5 + 0.25,
      col: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0) { n.x = 0; n.vx *= -1; }
      if (n.x > W) { n.x = W; n.vx *= -1; }
      if (n.y < 0) { n.y = 0; n.vy *= -1; }
      if (n.y > H) { n.y = H; n.vy *= -1; }
    }

    // connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${(1 - dist / MAX_DIST) * 0.18})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    // nodes with glow
    for (const n of nodes) {
      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
      grd.addColorStop(0, `rgba(${n.col},${n.a * 0.5})`);
      grd.addColorStop(1, `rgba(${n.col},0)`);
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
      ctx.fillStyle = grd; ctx.fill();
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${n.col},${n.a})`; ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  resize(); createNodes(); animate();
  window.addEventListener('resize', () => { resize(); createNodes(); }, { passive: true });
})();

// PUBLICATION MODAL
// Password is stored as a SHA-256 hash — the plain text never appears in public code.
// To set your password:
//   1. Open any browser console and run:
//      crypto.subtle.digest('SHA-256', new TextEncoder().encode('YourPassword'))
//        .then(b => console.log(Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')))
//   2. Copy the printed hash and replace the value below.
const PUB_PASSWORD_HASH = 'placeholder_replace_with_your_sha256_hash';

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function openPubModal() {
  const modal = document.getElementById('pub-modal');
  modal.style.display = 'flex';
  document.getElementById('pub-pwd').value = '';
  document.getElementById('pub-error').style.display = 'none';
  setTimeout(() => document.getElementById('pub-pwd').focus(), 100);
}

function closePubModal() {
  document.getElementById('pub-modal').style.display = 'none';
}

async function checkPubPassword() {
  const pwd = document.getElementById('pub-pwd').value;
  const hash = await sha256(pwd);
  if (hash === PUB_PASSWORD_HASH) {
    closePubModal();
    // Replace the alert with: window.open('https://doi.org/YOUR_DOI', '_blank');
    alert('Access granted. Add your paper URL in script.js to open it automatically.');
  } else {
    document.getElementById('pub-error').style.display = 'block';
    document.getElementById('pub-pwd').value = '';
    document.getElementById('pub-pwd').focus();
  }
}

const pwdInput = document.getElementById('pub-pwd');
if (pwdInput) {
  pwdInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') checkPubPassword();
    if (e.key === 'Escape') closePubModal();
  });
}

// IMAGE ERROR FALLBACK
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() { this.style.display = 'none'; });
});

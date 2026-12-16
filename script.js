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

// PUBLICATION MODAL
// Set your access password here (change this to your real password):
const PUB_PASSWORD = 'changeme';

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

function checkPubPassword() {
  const pwd = document.getElementById('pub-pwd').value;
  if (pwd === PUB_PASSWORD) {
    closePubModal();
    // Add your paper URL here, e.g.: window.open('https://doi.org/10.1109/...', '_blank');
    alert('Access granted. Add your paper URL to script.js to open the PDF.');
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

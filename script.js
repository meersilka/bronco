// === reveal on scroll ===
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

const targets = document.querySelectorAll(
  '.section-head, .about-text, .manifest, .srv, .mst, .poster, .ci-row, .cnt-form, .hm-col'
);
targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });

// === phone mask ===
const phoneInput = document.querySelector('input[type="tel"]');
if (phoneInput) {
  phoneInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (!v.startsWith('7') && v.length) v = '7' + v;
    const p = v.slice(1);
    let out = p.length ? '+7' : '';
    if (p.length > 0) out += ' ' + p.slice(0, 3);
    if (p.length >= 3) out += ' ' + p.slice(3, 6);
    if (p.length >= 6) out += '-' + p.slice(6, 8);
    if (p.length >= 8) out += '-' + p.slice(8, 10);
    e.target.value = out;
  });
}

// === form submit ===
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const original = btn.textContent;
    btn.textContent = '★ КРЕСЛО ЗАРЕЗЕРВИРОВАНО ★';
    btn.style.background = '#3a281a';
    btn.style.borderColor = '#1f140b';
    form.querySelectorAll('input, select').forEach(el => el.value = '');
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 5000);
  });
}

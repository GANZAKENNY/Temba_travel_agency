// ===== TEMBA TRAVEL AGENCY — SHARED JS =====

// ── Mobile Nav ──
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = toggle.querySelector('i');
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar')) {
        navLinks.classList.remove('open');
        const icon = toggle.querySelector('i');
        if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-times'); }
      }
    });
  }

  // Mark active nav link by filename
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Newsletter form
  const nlForm = document.querySelector('.newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value.trim();
      if (!isValidEmail(email)) { showToast('Please enter a valid email.', 'error'); return; }
      this.reset();
      showToast('Subscribed! Welcome to Temba Travel.', 'success');
    });
  }

  // Scroll-to-top button
  initScrollTop();
});

// ── Email Validation ──
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

// ── Toast ──
function showToast(msg, type = 'info') {
  document.querySelectorAll('.tt-toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'tt-toast';
  t.innerHTML = `<span>${msg}</span><button onclick="this.parentElement.remove()">×</button>`;
  const colors = { success: '#2e7d32', error: '#c62828', info: '#1565c0' };
  t.style.cssText = `position:fixed;top:90px;right:20px;background:${colors[type]||colors.info};
    color:#fff;padding:13px 18px;border-radius:8px;display:flex;align-items:center;
    justify-content:space-between;gap:14px;min-width:280px;max-width:440px;
    box-shadow:0 4px 16px rgba(0,0,0,.18);z-index:9999;font-family:'DM Sans',sans-serif;
    font-size:13.5px;animation:ttSlide .3s ease`;
  t.querySelector('button').style.cssText = 'background:none;border:none;color:#fff;font-size:1.3rem;cursor:pointer;';
  if (!document.getElementById('tt-style')) {
    const s = document.createElement('style');
    s.id = 'tt-style';
    s.textContent = '@keyframes ttSlide{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}';
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(() => { t.style.animation = 'ttSlide .3s ease reverse'; setTimeout(() => t.remove(), 280); }, 4500);
}

// ── Modal ──
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

// ── Booking ──
function bookItem(name, price) {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  modal.querySelector('.booking-item-name').textContent = name;
  modal.querySelector('.booking-item-price').textContent = price;
  modal.querySelector('#booking-result').style.display = 'none';
  modal.querySelector('#booking-form-body').style.display = '';
  openModal('booking-modal');
}

function submitBooking(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('[name="fullname"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  if (!name || !isValidEmail(email)) { showToast('Please fill in all required fields.', 'error'); return; }
  document.getElementById('booking-form-body').style.display = 'none';
  document.getElementById('booking-result').style.display = 'block';
  form.reset();
}

// ── Scroll to Top ──
function initScrollTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  btn.style.cssText = `position:fixed;bottom:86px;right:24px;width:42px;height:42px;
    background:var(--green);color:#fff;border:none;border-radius:50%;cursor:pointer;
    font-size:1rem;z-index:997;display:none;align-items:center;justify-content:center;
    box-shadow:0 3px 12px rgba(26,92,42,.3);transition:all .2s`;
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => { btn.style.display = window.scrollY > 340 ? 'flex' : 'none'; });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

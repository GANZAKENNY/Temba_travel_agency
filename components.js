// ===== SHARED COMPONENTS =====
// Inject nav, footer, booking modal, whatsapp button

(function () {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const NAV_LINKS = [
    { href: 'index.html',    label: 'Home' },
    { href: 'services.html', label: 'Services' },
    { href: 'tours.html',    label: 'Tours' },
    { href: 'memories.html', label: 'Memories' },
    { href: 'about.html',    label: 'About' },
    { href: 'contact.html',  label: 'Contact' },
  ];

  const navHTML = `
  <div class="info-bar">
    <div class="info-bar-item"><i class="fas fa-phone-alt"></i> Emergency: +250 788 123 456</div>
    <div class="info-bar-item"><i class="fas fa-ambulance"></i> Rwanda Emergency: 112</div>
    <div class="info-bar-item"><i class="fab fa-whatsapp"></i> WhatsApp 24/7 Support</div>
    <div class="info-bar-item"><i class="fas fa-star" style="color:#f0c040"></i> 4.9/5 · 1,200+ reviews</div>
  </div>
  <header class="main-header">
    <nav class="navbar">
      <a href="index.html" class="logo">
        <div class="logo-icon"><i class="fas fa-leaf"></i></div>
        <div><div class="logo-text">Temba Travel</div><div class="logo-sub">Rwanda & East Africa</div></div>
      </a>
      <ul class="nav-links">
        ${NAV_LINKS.map(l => `<li><a href="${l.href}" class="${currentPage===l.href?'active':''}">${l.label}</a></li>`).join('')}
      </ul>
      <div class="nav-cta">
        <a href="login.html" class="btn btn-outline btn-sm"><i class="fas fa-sign-in-alt"></i> Login</a>
        <a href="signup.html" class="btn btn-primary btn-sm"><i class="fas fa-user-plus"></i> Sign Up</a>
        <button class="mobile-toggle"><i class="fas fa-bars"></i></button>
      </div>
    </nav>
  </header>`;

  const footerHTML = `
  <footer class="main-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand"><i class="fas fa-leaf" style="color:#4caf50"></i> Temba Travel Agency</div>
          <p class="footer-desc">Rwanda's premier platform for foreign visitors. Hotels, tours, transport, health, dining and more — all in one place since 2008.</p>
          <div class="footer-social">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-youtube"></i></a>
            <a href="#"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="services.html#hotels">Hotels & Apartments</a></li>
            <li><a href="services.html#taxi">Taxi & Transport</a></li>
            <li><a href="services.html#health">Hospitals & Clinics</a></li>
            <li><a href="services.html#food">Restaurants & Bars</a></li>
            <li><a href="services.html#money">Money Exchange</a></li>
            <li><a href="services.html#sim">SIM Cards</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Tours</h4>
          <ul>
            <li><a href="tours.html#gorilla">Gorilla Trekking</a></li>
            <li><a href="tours.html#safari">Akagera Safari</a></li>
            <li><a href="tours.html#nyungwe">Nyungwe Forest</a></li>
            <li><a href="tours.html#kivu">Lake Kivu</a></li>
            <li><a href="tours.html#cultural">Cultural Tours</a></li>
            <li><a href="east-africa.html">East Africa</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="memories.html">Memories</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2024 Temba Travel Agency. All rights reserved. Kigali, Rwanda.</span>
        <span>Built with ❤️ for travelers discovering Africa</span>
      </div>
    </div>
  </footer>
  <button class="whatsapp-float" title="Chat on WhatsApp" onclick="window.open('https://wa.me/250788123456','_blank')">
    <i class="fab fa-whatsapp"></i>
  </button>`;

  const bookingModalHTML = `
  <div class="modal-overlay" id="booking-modal" onclick="if(event.target===this)closeModal('booking-modal')">
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal('booking-modal')">×</button>
      <div id="booking-form-body">
        <h2 class="modal-title"><i class="fas fa-calendar-check" style="color:var(--green);margin-right:8px"></i>Book Now</h2>
        <p class="modal-sub">Booking: <strong class="booking-item-name">—</strong> · <strong class="booking-item-price">—</strong></p>
        <form onsubmit="submitBooking(event)">
          <div class="form-grid">
            <div class="form-group"><label>Full Name *</label><input name="fullname" placeholder="Your full name" required></div>
            <div class="form-group"><label>Nationality</label><input name="nationality" placeholder="e.g. American"></div>
            <div class="form-group form-full"><label>Email *</label><input type="email" name="email" placeholder="you@email.com" required></div>
            <div class="form-group"><label>Phone / WhatsApp</label><input name="phone" placeholder="+1 555 000 0000"></div>
            <div class="form-group"><label>Date</label><input type="date" name="date"></div>
            <div class="form-group"><label>Number of People</label>
              <select name="people"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
            </div>
            <div class="form-group form-full"><label>Special Requests</label><textarea name="notes" placeholder="Any special requirements…"></textarea></div>
          </div>
          <div style="background:var(--green-light);border-radius:8px;padding:11px 14px;margin:14px 0;font-size:13px;color:var(--green)">
            <i class="fas fa-info-circle" style="margin-right:6px"></i>Confirmation sent to your email within 2 hours.
          </div>
          <div style="display:flex;gap:10px;margin-top:4px">
            <button type="submit" class="btn btn-primary btn-lg" style="flex:1;justify-content:center"><i class="fas fa-check"></i> Confirm Booking</button>
            <button type="button" class="btn btn-outline" onclick="closeModal('booking-modal')">Cancel</button>
          </div>
        </form>
      </div>
      <div id="booking-result" style="display:none" class="modal-success">
        <div class="success-icon"><i class="fas fa-check"></i></div>
        <h2>Booking Confirmed!</h2>
        <p style="color:var(--muted);font-size:14px;margin:10px 0 18px">Our team will contact you within 2 hours to finalise details.</p>
        <div style="background:var(--green-light);border-radius:8px;padding:12px;font-size:13.5px;color:var(--green);margin-bottom:20px">
          <i class="fab fa-whatsapp" style="margin-right:6px"></i> WhatsApp confirmation coming shortly.
        </div>
        <button class="btn btn-primary" onclick="closeModal('booking-modal')"><i class="fas fa-check"></i> Done</button>
      </div>
    </div>
  </div>`;

  // Inject before body content
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
  document.body.insertAdjacentHTML('beforeend', bookingModalHTML);
})();

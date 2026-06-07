// ============================
//  PAGE ROUTING
// ============================
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ============================
//  SIDEBAR ACTIVE STATE
// ============================
function setActive(el) {
  el.closest('.sidebar-nav').querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
}

// ============================
//  SIDEBAR TOGGLE (mobile)
// ============================
function toggleSidebar() {
  const sidebars = document.querySelectorAll('.app-page.active .sidebar');
  sidebars.forEach(sb => {
    sb.classList.toggle('sidebar-open');
  });
}

// ============================
//  HAMBURGER (public nav)
// ============================
document.getElementById('hamburger')?.addEventListener('click', () => {
  openMobileNav();
});

function openMobileNav() {
  let overlay = document.querySelector('.mobile-nav-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    overlay.innerHTML = `
      <nav class="mobile-nav">
        <a href="#" onclick="showPage('page-landing'); closeMobileNav()">Home</a>
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">Contact</a>
        <a href="#" onclick="showPage('page-login'); closeMobileNav()">Login</a>
        <a href="#" onclick="showPage('page-register'); closeMobileNav()">Register</a>
      </nav>
    `;
    overlay.addEventListener('click', (e) => {
      if (!e.target.closest('.mobile-nav')) closeMobileNav();
    });
    document.body.appendChild(overlay);
  }
  overlay.classList.add('open');
}

function closeMobileNav() {
  const overlay = document.querySelector('.mobile-nav-overlay');
  if (overlay) overlay.classList.remove('open');
}

// ============================
//  FORM VALIDATION (Register)
// ============================
document.querySelectorAll('.btn-primary.full').forEach(btn => {
  const card = btn.closest('.auth-card');
  if (!card) return;

  btn.addEventListener('click', () => {
    const inputs = card.querySelectorAll('input');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = '#ef4444';
        input.style.boxShadow = '0 0 0 3px rgba(239,68,68,.1)';
        setTimeout(() => {
          input.style.borderColor = '';
          input.style.boxShadow = '';
        }, 1500);
      }
    });
    if (!valid) return;

    // Proceed to dashboard if valid
    if (card.querySelector('[type="password"]')) {
      showPage('page-dashboard');
    }
  });
});

// ============================
//  SIDEBAR MOBILE SWIPE/CLOSE
// ============================
document.addEventListener('click', (e) => {
  if (e.target.matches('.app-page')) {
    document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('sidebar-open'));
  }
});

// ============================
//  STAT COUNTER ANIMATION
// ============================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.textContent, 10);
    if (isNaN(target) || target === 0) return;
    let start = 0;
    const step = Math.ceil(target / 20);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target; clearInterval(timer); }
      else { el.textContent = start; }
    }, 40);
  });
}

// Trigger counter animation when dashboard becomes visible
const observer = new MutationObserver(() => {
  const dash = document.getElementById('page-dashboard');
  if (dash && dash.classList.contains('active')) {
    setTimeout(animateCounters, 200);
  }
});
observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });

// ============================
//  ANNOUNCEMENT HOVER
// ============================
document.querySelectorAll('.announcement-item').forEach(item => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    item.style.background = '#f0f4ff';
    setTimeout(() => item.style.background = '', 300);
  });
});

// ============================
//  TOOLTIP ON ACTION BUTTONS
// ============================
document.querySelectorAll('.action-btn').forEach(btn => {
  btn.title = 'View Details';
  btn.addEventListener('click', () => {
    alert('View Registration Details\n\nProgram: B.Sc. Computer Science\nAcademic Year: 2024/2025\nStatus: Approved\nDate: May 10, 2024');
  });
});

// ============================
//  INITIAL PAGE
// ============================
showPage('page-landing');

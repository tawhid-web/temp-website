/* =========================================================
   FnocWave - JavaScript
   1. Settings
   2. Booking buttons
   3. Mobile menu
   4. Navigation on scroll
   5. FAQ open / close
   6. Card animation delay
   7. Privacy / Terms popup
   ========================================================= */

/* ---------- 1. Settings ---------- */

// Booking link. NOTE: index.html also has this link directly in some <a> tags,
// so update both places if it changes.
const BOOKING_URL = 'https://cal.com/fnocwave/discovery-call';

const nav = document.getElementById('mainNav');
const drawer = document.getElementById('mobileDrawer');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-links a');


/* ---------- 2. Booking buttons ---------- */

// Every element with the "data-booking" attribute opens the booking page.
document.querySelectorAll('[data-booking]').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    setMobileNav(false);
    window.open(BOOKING_URL, '_blank', 'noopener');
  });
});


/* ---------- 3. Mobile menu ---------- */

function setMobileNav(isOpen) {
  drawer.classList.toggle('open', isOpen);
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : ''; // stop page scroll behind the menu
}

hamburger.addEventListener('click', () => setMobileNav(!drawer.classList.contains('open')));

// Close the menu: on link click, on Escape key, or when the screen gets wide.
drawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileNav(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMobileNav(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) setMobileNav(false);
});


/* ---------- 4. Navigation on scroll ---------- */

// Section IDs whose nav link gets highlighted while scrolling.
// Only "faq" is tracked right now. To highlight the other links too, add:
// 'services', 'results', 'founder'
const trackedSections = ['faq']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateNavOnScroll() {
  // Dark nav background after scrolling a little
  nav.classList.toggle('scrolled', window.scrollY > 60);

  let currentId = '';
  trackedSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', updateNavOnScroll, { passive: true });
updateNavOnScroll();


/* ---------- 5. FAQ open / close ---------- */

// Only one answer stays open at a time.
function toggleFaq(button) {
  const item = button.closest('.faq-item');
  const shouldOpen = !item.classList.contains('open');

  document.querySelectorAll('.faq-item.open').forEach((openItem) => {
    openItem.classList.remove('open');
    openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
  });

  if (shouldOpen) {
    item.classList.add('open');
    button.setAttribute('aria-expanded', 'true');
  }
}

document.querySelectorAll('.faq-question').forEach((button) => {
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => toggleFaq(button));
});


/* ---------- 6. Card animation delay ---------- */

// Gives each card a slightly later hover transition.
document.querySelectorAll('.step-card').forEach((card, index) => {
  card.style.transitionDelay = index * 0.1 + 's';
});


/* ---------- 7. Privacy / Terms popup ---------- */

// Footer "Privacy" and "Terms" links open a popup instead of jumping.
document.querySelectorAll('footer a[href="#privacy"], footer a[href="#terms"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector(link.hash).showModal();
  });
});

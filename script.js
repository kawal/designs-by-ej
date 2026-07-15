const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('#mobile-menu');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
  mobileMenu.hidden = true;
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  mobileMenu.hidden = isOpen;
  document.body.classList.toggle('menu-open', !isOpen);
});

mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

window.addEventListener('resize', () => {
  if (window.innerWidth > 1050) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    closeMenu();
    menuButton.focus();
  }
});

const newsletterForm = document.querySelector('#newsletter-form');
const newsletterMessage = document.querySelector('#newsletter-message');

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  newsletterMessage.textContent = 'You’re on the list — thanks for joining us.';
  newsletterForm.reset();
});

const contactForm = document.querySelector('#contact-form');
const contactMessage = document.querySelector('#contact-message');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactMessage.textContent = 'Thanks — this demo form is ready to connect to your inbox.';
  contactForm.reset();
});

const toast = document.querySelector('#toast');
const bagCount = document.querySelector('.bag-count');
let itemsInBag = 0;
let toastTimer;

document.querySelectorAll('.quick-add').forEach((button) => {
  button.addEventListener('click', () => {
    itemsInBag += 1;
    bagCount.textContent = itemsInBag;
    document.querySelector('.bag-button').setAttribute('aria-label', `Shopping bag, ${itemsInBag} ${itemsInBag === 1 ? 'item' : 'items'}`);
    toast.textContent = `${button.dataset.product} added for this demo.`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

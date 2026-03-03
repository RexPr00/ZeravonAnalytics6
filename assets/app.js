const body = document.body;
const lockScroll = (lock) => body.classList.toggle('lock-scroll', lock);

document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
  const trigger = dropdown.querySelector('.lang-trigger');
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = dropdown.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(open));
  });
});

document.addEventListener('click', () => {
  document.querySelectorAll('[data-dropdown].open').forEach((d) => {
    d.classList.remove('open');
    const trigger = d.querySelector('.lang-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
});

const drawer = document.getElementById('mobile-drawer');
const openBtn = document.querySelector('.burger');
const closeBtn = drawer?.querySelector('.drawer-close');
let focusables = [];
let previousFocus = null;

const trapFocus = (event) => {
  if (event.key !== 'Tab' || !focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

const closeDrawer = () => {
  drawer?.classList.remove('open');
  drawer?.setAttribute('aria-hidden', 'true');
  openBtn?.setAttribute('aria-expanded', 'false');
  lockScroll(false);
  document.removeEventListener('keydown', trapFocus);
  if (previousFocus) previousFocus.focus();
};

const openDrawer = () => {
  previousFocus = document.activeElement;
  drawer?.classList.add('open');
  drawer?.setAttribute('aria-hidden', 'false');
  openBtn?.setAttribute('aria-expanded', 'true');
  lockScroll(true);
  focusables = drawer.querySelectorAll('a,button');
  focusables[0]?.focus();
  document.addEventListener('keydown', trapFocus);
};

openBtn?.addEventListener('click', openDrawer);
closeBtn?.addEventListener('click', closeDrawer);

drawer?.addEventListener('click', (e) => {
  if (e.target === drawer) closeDrawer();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (drawer?.classList.contains('open')) closeDrawer();
    closeModal();
  }
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const button = item.querySelector('button');
  button.addEventListener('click', () => {
    faqItems.forEach((other) => {
      const open = other === item ? !other.classList.contains('open') : false;
      other.classList.toggle('open', open);
      other.querySelector('button').setAttribute('aria-expanded', String(open));
    });
  });
});

const modal = document.getElementById('privacy-modal');
const openModalBtn = document.querySelector('[data-open-modal]');
const closeModalBtns = document.querySelectorAll('[data-close-modal]');
const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  lockScroll(false);
};
openModalBtn?.addEventListener('click', () => {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  lockScroll(true);
  modal.querySelector('.modal-x')?.focus();
});
closeModalBtns.forEach((btn) => btn.addEventListener('click', closeModal));
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.querySelectorAll('section').forEach((section) => section.setAttribute('data-reveal', ''));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

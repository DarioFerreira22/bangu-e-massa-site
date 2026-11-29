document.getElementById('year').textContent = new Date().getFullYear();

// mobile menu toggle
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  document.body.classList.toggle('nav-open');
});
document.querySelectorAll('.header__nav a').forEach(link => {
  link.addEventListener('click', () => document.body.classList.remove('nav-open'));
});

// gallery category filter
const tabs = document.querySelectorAll('.menu__tab');
const photos = document.querySelectorAll('#galleryGrid .photo');

function showCategory(cat) {
  photos.forEach(photo => {
    photo.classList.toggle('is-visible', photo.dataset.cat === cat);
  });
  tabs.forEach(tab => tab.classList.toggle('is-active', tab.dataset.cat === cat));
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => showCategory(tab.dataset.cat));
});

showCategory(tabs[0].dataset.cat);

// hero photo banner
const heroSlides = document.querySelectorAll('#heroSlides .hero__slide');
if (heroSlides.length) {
  let heroIndex = 0;
  setInterval(() => {
    heroSlides[heroIndex].classList.remove('is-active');
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add('is-active');
  }, 3500);
}

// sticky header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
});

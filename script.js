const slides = [
  { title: "Discover innovative ways to decorate",
    text: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love." },
  { title: "We are available all across the globe",
    text: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today." },
  { title: "Manufactured with the best materials",
    text: "Our modern furniture store provides a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office." }
];

const hero = document.getElementById('hero');
const titleEl = document.getElementById('title');
const textEl = document.getElementById('text');
const copyEl = document.getElementById('copy');
let index = 0;

function show(n) {
  index = (n + slides.length) % slides.length;
  hero.dataset.slide = index + 1;
  titleEl.textContent = slides[index].title;
  textEl.textContent = slides[index].text;
  
  copyEl.style.animation = 'none'; void copyEl.offsetWidth; copyEl.style.animation = '';
  const img = hero.querySelector('.hero-img');
  img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
}
document.getElementById('prev').addEventListener('click', () => show(index - 1));
document.getElementById('next').addEventListener('click', () => show(index + 1));
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(index - 1);
  else if (e.key === 'ArrowRight') show(index + 1);
  else if (e.key === 'Escape') closeMenu();
});


const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Menyunu aç'); }
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Menyunu bağla' : 'Menyunu aç');
});
window.addEventListener('resize', () => { if (window.innerWidth > 800) closeMenu(); });
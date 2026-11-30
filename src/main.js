const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const themeButton = $('#theme-toggle');
const mobileMenu = $('#mobile-menu');
const mobileNav = $('#mobile-nav');
const toast = $('#toast');
let toastTimer;

function setTheme(theme) {
  document.body.classList.toggle('theme-dark', theme === 'dark');
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111d30' : '#eaf4ff');
  try { localStorage.setItem('tablomon-landing-theme', theme); } catch { /* Storage is optional. */ }
}

let savedTheme;
try { savedTheme = localStorage.getItem('tablomon-landing-theme'); } catch { savedTheme = null; }
setTheme(savedTheme === 'dark' ? 'dark' : 'light');
themeButton.addEventListener('click', () => setTheme(document.body.classList.contains('theme-dark') ? 'light' : 'dark'));

function closeMobileNav() {
  mobileNav.hidden = true;
  mobileMenu.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-label', 'باز کردن منو');
}
mobileMenu.addEventListener('click', () => {
  const isOpen = mobileMenu.getAttribute('aria-expanded') === 'true';
  mobileMenu.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.setAttribute('aria-label', isOpen ? 'باز کردن منو' : 'بستن منو');
  mobileNav.hidden = isOpen;
});
$$('#mobile-nav a').forEach((link) => link.addEventListener('click', closeMobileNav));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMobileNav(); });

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function formatPersianDate(dateString) {
  if (!dateString) return 'یک شبِ خاص';
  const date = new Date(`${dateString}T12:00:00`);
  if (Number.isNaN(date.getTime())) return 'یک شبِ خاص';
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}

$$('[data-creator-form]').forEach((form) => {
  const type = form.dataset.creatorForm;
  const card = form.closest('.creator-card');
  const preview = $('.phone-preview', card);
  const nameNode = $('.preview-name', preview);
  const dateNode = $('.preview-date', preview);
  const nameInput = form.elements.namedItem('name');
  const dateInput = form.elements.namedItem('date');
  const deviceInput = form.elements.namedItem('device');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!dateInput.value) {
      dateInput.focus();
      showToast('اول تاریخ خاطره‌ت رو انتخاب کن.');
      return;
    }
    nameNode.textContent = nameInput.value.trim() || (type === 'moon' ? 'ماه، برای تاریخ تو' : 'قصه‌ی تو بین ستاره‌ها');
    dateNode.textContent = formatPersianDate(dateInput.value);
    preview.classList.toggle('desktop', deviceInput.value === 'desktop');
    card.dataset.previewReady = 'true';
    showToast('پیش‌نمایش به‌روز شد؛ می‌تونی قبل از سفارش بررسیش کنی.');
  });

  deviceInput.addEventListener('change', () => preview.classList.toggle('desktop', deviceInput.value === 'desktop'));
});

$$('[data-locked-download]').forEach((button) => button.addEventListener('click', () => {
  const card = button.closest('.creator-card');
  if (card.dataset.previewReady !== 'true') {
    showToast('اول تاریخ رو وارد کن و پیش‌نمایش رو ببین.');
    $('[name="date"]', card).focus();
    return;
  }
  showToast('سفارش و دریافت فایل نهایی در نسخه‌ی نمایشی فعال نیست.');
}));

const carousel = $('#flower-carousel');
const scrollCarousel = (direction) => carousel.scrollBy({ left: direction * Math.min(carousel.clientWidth * .72, 450), behavior: 'smooth' });
$('[data-carousel-prev]').addEventListener('click', () => scrollCarousel(1));
$('[data-carousel-next]').addEventListener('click', () => scrollCarousel(-1));
carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); scrollCarousel(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); scrollCarousel(1); }
});

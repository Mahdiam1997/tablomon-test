import { calculateMoonPhase } from './moon.js';
import { addCartItem, cartCount, cartTotal, FORMAT_PRICES, isReadyForCart } from './cart.js';
import { buildPreviewSvg } from './preview.js';

const $ = (selector) => document.querySelector(selector);
const form = $('#design-form'); const dateInput = $('#memory-date'); const cityInput = $('#memory-city');
const titleInput = $('#memory-title'); const noteInput = $('#memory-note'); const approveInput = $('#approve-design');
const addButton = $('#add-to-cart'); const formHint = $('#form-hint'); const artboard = $('#artboard');
const artwork = $('#artwork'); const cartDrawer = $('#cart-drawer'); const adminDrawer = $('#admin-drawer');
const scrim = $('#scrim'); const cartList = $('#cart-items'); const toast = $('#toast');
let designType = 'moon'; let format = 'poster'; let moon = null; let memoryImageUrl = null; let items = readCart();
const labels = { moon: 'ماه شب تولد', stars: 'نقشه‌ی آسمان', city: 'نقشه‌ی شهر', memory: 'موزیکال', fingerprint: 'اثر انگشت', collage: 'کلاژ', custom: 'سفارشی و ترکیبی', mug: 'ماگ' };
const formatLabels = { poster: 'تابلوی چاپی', wallpaper: 'تصویر زمینه', bundle: 'تابلو و تصویر زمینه' };
const faNumber = new Intl.NumberFormat('fa-IR');

function readCart() { try { const stored = JSON.parse(localStorage.getItem('tablomon-cart') ?? '[]'); return Array.isArray(stored) ? stored : []; } catch { return []; } }
function persistCart() { localStorage.setItem('tablomon-cart', JSON.stringify(items)); }
function displayDate(value) {
  if (!value) return 'تاریخ انتخاب نشده';
  const date = new Date(`${value}T12:00:00.000Z`);
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
}
function showToast(message) {
  toast.textContent = message; toast.classList.add('show'); window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2400);
}
function currentDesign() {
  return { designType, format, date: dateInput.value, mount: $('#mount')?.value ?? 'wall', city: cityInput.value.trim() || 'تهران',
    title: titleInput.value.trim() || labels[designType], note: noteInput.value.trim(), audioLink: $('#memory-audio').value.trim(), size: $('#size').value, mount: $('#mount').value, frame: $('#frame').value, moon };
}
function updatePreview() {
  const design = currentDesign(); moon = calculateMoonPhase(design.date);
  artwork.innerHTML = buildPreviewSvg({ ...design, moon });
  $('#memory-controls').hidden = !['memory','collage','custom'].includes(designType);
  const selectSize = $('#size'); const mountField = $('#mount-field'); const mountSelect = $('#mount');
  const largeFormat = ['A3','A2'].includes(selectSize.value);
  if (largeFormat && mountSelect.value === 'table') mountSelect.value = 'wall';
  mountField.hidden = ['phone','desktop'].includes(selectSize.value);
  mountSelect.disabled = largeFormat;
  if (designType === 'memory' && memoryImageUrl) { const image = document.createElement('img'); image.className = 'uploaded-photo'; image.src = memoryImageUrl; image.alt = 'عکس انتخاب‌شده برای پیش‌نمایش'; artwork.append(image); }
  $('#preview-title').textContent = design.title; $('#preview-meta').textContent = `${design.city} · ${labels[designType]}`;
  $('#preview-note').textContent = design.note;
  $('#phase-name').textContent = moon ? moon.phaseLabel : 'ماه شب تولد';
  $('#phase-detail').textContent = moon ? `${faNumber.format(moon.illumination)}٪ روشنایی` : 'تاریخ تولد را وارد کن';
  $('#location-label').textContent = design.city; $('#date-label').textContent = displayDate(design.date); artboard.dataset.frame = design.frame; artboard.dataset.size = design.size; artboard.dataset.mount = design.mount; artboard.dataset.format = ['phone','desktop'].includes(design.size) ? design.size : design.format;
  const validDate = Boolean(design.date && !Number.isNaN(Date.parse(`${design.date}T12:00:00Z`)));
  addButton.disabled = !isReadyForCart(design.date, approveInput.checked);
  formHint.textContent = !validDate ? 'برای ادامه، تاریخ خاطره را انتخاب کن.' : !approveInput.checked ? 'برای افزودن طرح، پیش‌نمایش را تأیید کن.' : 'طرح تأیید شد؛ می‌توانی آن را به سبد خرید اضافه کنی.';
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }
function updateCart() {
  $('#cart-count').textContent = faNumber.format(cartCount(items));
  $('#cart-subtitle').textContent = items.length ? `${faNumber.format(cartCount(items))} محصول در سبد` : 'هنوز محصولی انتخاب نکرده‌ای';
  $('#cart-total').textContent = `${faNumber.format(cartTotal(items))} تومان`; $('#checkout-demo').disabled = items.length === 0;
  if (!items.length) { cartList.innerHTML = '<div class="empty-cart">سبد خریدت فعلاً خالی است.<br><a href="#designer" data-close>ساخت تابلو را شروع کن</a></div>'; return; }
  cartList.innerHTML = items.map((item) => `<article class="cart-line"><strong>${escapeHtml(item.title)}</strong><span>× ${faNumber.format(item.quantity)}</span><small>${escapeHtml(item.city)} · ${escapeHtml(item.phaseLabel)}<br>${escapeHtml(formatLabels[item.format] ?? item.format)} · ${escapeHtml(item.size)} · ${escapeHtml(item.mount === 'table' ? 'رومیزی' : 'دیواری')}</small><b>${faNumber.format(item.price * item.quantity)} تومان</b></article>`).join('') + '<p class="cart-download-note">فایل چاپی و تصویر زمینه پس از پرداخت و نهایی‌شدن سفارش در بخش دانلودها قرار می‌گیرد.</p>';
}
const builderModal = $('#builder-modal'); const builderClose = $('#builder-close'); let lastBuilderTrigger = null;
function openBuilder(trigger) { lastBuilderTrigger = trigger || document.activeElement; builderModal.classList.add('open'); builderModal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; builderClose.focus(); }
function closeBuilder() { builderModal.classList.remove('open'); builderModal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; lastBuilderTrigger?.focus?.(); }
document.querySelectorAll('[data-open-builder]').forEach((button) => button.addEventListener('click', () => openBuilder(button)));
builderClose.addEventListener('click', closeBuilder); builderModal.addEventListener('click', (event) => { if (event.target === builderModal) closeBuilder(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && builderModal.classList.contains('open')) closeBuilder(); });
function openDrawer(drawer) {
  cartDrawer.classList.remove('open'); adminDrawer.classList.remove('open'); drawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', String(drawer !== cartDrawer));
  adminDrawer.setAttribute('aria-hidden', String(drawer !== adminDrawer));
  drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('open');
}
function closeDrawers() {
  cartDrawer.classList.remove('open'); adminDrawer.classList.remove('open'); cartDrawer.setAttribute('aria-hidden', 'true');
  adminDrawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('open');
}

document.querySelectorAll('[data-design]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-design]').forEach((choice) => { choice.classList.toggle('selected', choice === button); choice.setAttribute('aria-pressed', String(choice === button)); });
  designType = button.dataset.design; updatePreview();
}));
document.querySelectorAll('[data-format]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-format]').forEach((choice) => { choice.classList.toggle('selected', choice === button); choice.setAttribute('aria-pressed', String(choice === button)); });
  format = button.dataset.format;
  if (format === 'wallpaper') $('#size').value = ['phone','desktop'].includes($('#size').value) ? $('#size').value : 'phone';
  else if (['phone','desktop'].includes($('#size').value)) $('#size').value = 'A4';
  updatePreview();
}));
form.addEventListener('input', updatePreview); form.addEventListener('change', updatePreview);
form.addEventListener('submit', (event) => {
  event.preventDefault(); updatePreview(); if (addButton.disabled) return;
  const design = currentDesign(); const product = { ...design, phaseLabel: moon.phaseLabel, illumination: moon.illumination, price: FORMAT_PRICES[format] };
  items = addCartItem(items, product); persistCart(); updateCart(); showToast('طرح تأییدشده به سبد خرید اضافه شد.'); openDrawer(cartDrawer);
});
$('#cart-open').addEventListener('click', () => openDrawer(cartDrawer)); $('#admin-open').addEventListener('click', () => openDrawer(adminDrawer));
scrim.addEventListener('click', closeDrawers); document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', closeDrawers));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeDrawers(); });
$('#frame').addEventListener('change', updatePreview); $('#size').addEventListener('change', () => { if (['phone','desktop'].includes($('#size').value)) { format = 'wallpaper'; document.querySelectorAll('[data-format]').forEach((choice) => { choice.classList.toggle('selected', choice.dataset.format === 'wallpaper'); choice.setAttribute('aria-pressed', String(choice.dataset.format === 'wallpaper')); }); } updatePreview(); }); $('#mount').addEventListener('change', updatePreview);
$('#memory-image').addEventListener('change', (event) => {
  if (memoryImageUrl) URL.revokeObjectURL(memoryImageUrl);
  const file = event.currentTarget.files?.[0];
  memoryImageUrl = file ? URL.createObjectURL(file) : null;
  updatePreview();
});
const themeToggle = $('#theme-toggle');
try { if (localStorage.getItem('tablomon-theme') === 'dark') document.body.classList.add('theme-dark'); } catch {}
function syncThemeButton() { themeToggle.textContent = document.body.classList.contains('theme-dark') ? '☀' : '☾'; themeToggle.setAttribute('aria-label', document.body.classList.contains('theme-dark') ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'); }
syncThemeButton(); themeToggle.addEventListener('click', () => { document.body.classList.toggle('theme-dark'); try { localStorage.setItem('tablomon-theme', document.body.classList.contains('theme-dark') ? 'dark' : 'light'); } catch {} syncThemeButton(); });
$('#save-admin').addEventListener('click', () => {
  const title = $('#admin-title').value.trim(); const copy = $('#admin-copy').value.trim(); const moonCopy = $('#admin-moon-copy').value.trim();
  if (title) $('#hero-title').textContent = title; if (copy) $('#hero-copy').textContent = copy; if (moonCopy) $('#moon-title').textContent = moonCopy;
  localStorage.setItem('tablomon-admin', JSON.stringify({ title, copy, moonCopy })); closeDrawers(); showToast('تغییرات نمایشی در همین مرورگر ذخیره شد.');
});
$('#checkout-demo').addEventListener('click', () => showToast('اتصال پرداخت در این نسخه‌ی آزمایشی فعال نیست.'));
function restoreAdminConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem('tablomon-admin') ?? 'null');
    if (!saved) return;
    if (saved.title) $('#admin-title').value = saved.title;
    if (saved.copy) $('#admin-copy').value = saved.copy;
    if (saved.moonCopy) $('#admin-moon-copy').value = saved.moonCopy;
    if (saved.title) $('#hero-title').textContent = saved.title;
    if (saved.copy) $('#hero-copy').textContent = saved.copy;
    if (saved.moonCopy) $('#moon-title').textContent = saved.moonCopy;
  } catch { /* Ignore invalid local demo settings. */ }
}
restoreAdminConfig();
updatePreview(); updateCart();

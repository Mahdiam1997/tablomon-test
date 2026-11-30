export const FORMAT_PRICES = Object.freeze({ poster: 890000, wallpaper: 190000, bundle: 990000 });

export function isReadyForCart(date, approved) {
  if (!approved || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T12:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

export function addCartItem(items, product) {
  const sku = product.sku ?? [product.designType, product.date, product.format, product.size, product.city, product.title, product.note].join(':');
  const existing = items.find((item) => item.sku === sku);
  if (existing) return items.map((item) => item.sku === sku ? { ...item, quantity: item.quantity + 1 } : item);
  return [...items, { ...product, sku, quantity: 1 }];
}

export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function cartCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

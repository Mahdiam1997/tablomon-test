import test from 'node:test';
import assert from 'node:assert/strict';
import { addCartItem, cartCount, cartTotal, isReadyForCart } from '../src/cart.js';

const sample = { sku: 'moon-2000-01-21-wallpaper', title: 'ماه شب تولد', price: 190000, quantity: 1 };
test('adding a new design adds one cart line', () => {
  const cart = addCartItem([], sample);
  assert.equal(cart.length, 1); assert.equal(cartCount(cart), 1); assert.equal(cartTotal(cart), 190000);
});
test('adding the same design increments quantity', () => {
  const cart = addCartItem([sample], sample);
  assert.equal(cart.length, 1); assert.equal(cart[0].quantity, 2); assert.equal(cartCount(cart), 2); assert.equal(cartTotal(cart), 380000);
});
test('different designs remain separate', () => {
  const second = { ...sample, sku: 'moon-2000-01-21-poster', price: 890000 };
  const cart = addCartItem([sample], second);
  assert.equal(cart.length, 2); assert.equal(cartTotal(cart), 1080000);
});
test('a design cannot enter the cart until its date is valid and it is approved', () => {
  assert.equal(isReadyForCart('2000-01-21', false), false);
  assert.equal(isReadyForCart('not-a-date', true), false);
  assert.equal(isReadyForCart('2000-02-30', true), false);
  assert.equal(isReadyForCart('2000-01-21', true), true);
});

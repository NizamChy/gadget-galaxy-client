import type { CartLine } from "./queries";

export const countItems = (cart: CartLine[] = []) => cart.reduce((sum, { quantity }) => sum + quantity, 0);

// Added up in cents: 0.1 + 0.2 is not 0.3 in floating point.
export const totalPrice = (cart: CartLine[] = []) =>
  cart.reduce((sum, { product, quantity }) => sum + Math.round(product.price * 100) * quantity, 0) / 100;

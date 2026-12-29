import { expect, test } from "vitest";
import type { Product } from "@/features/products/types";
import { countItems, totalPrice } from "./totals";

const line = (price: number, quantity: number) => ({ product: { price } as Product, quantity });

test("totals count every piece", () => {
  const cart = [line(139.99, 3), line(0.1, 1), line(0.2, 1)];
  expect(countItems(cart)).toBe(5);
  expect(totalPrice(cart)).toBe(420.27);
});

test("a cart that has not loaded counts as empty", () => {
  expect(countItems(undefined)).toBe(0);
  expect(totalPrice(undefined)).toBe(0);
});

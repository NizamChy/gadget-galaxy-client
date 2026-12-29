import { expect, test } from "vitest";
import { choices, filterProducts } from "./filter";
import type { Product } from "./types";

const make = (name: string, brand: string, type: string, price: number, rating: number): Product => ({
  _id: name,
  name,
  brand,
  type,
  price,
  rating,
  image: "",
  description: "",
});
const products = [
  make("Pixel 8", "Google", "Phone", 999, 3),
  make("Pixel Watch", "Google", "Watch", 349, 4),
  make("iPhone 14", "Apple", "Phone", 699, 5),
];
const none = { search: "", brand: "", type: "", sort: "newest" };
const names = (filters: object) => filterProducts(products, { ...none, ...filters }).map(({ name }) => name);

test("no filters keep every product in order", () => {
  expect(names({})).toEqual(["Pixel 8", "Pixel Watch", "iPhone 14"]);
});

test("search needs every word, in any field", () => {
  expect(names({ search: " google WATCH " })).toEqual(["Pixel Watch"]);
});

test("brand and type combine and ignore capitals", () => {
  expect(names({ brand: "google", type: "phone" })).toEqual(["Pixel 8"]);
});

test("sorting does not change the original list", () => {
  expect(names({ sort: "low" })).toEqual(["Pixel Watch", "iPhone 14", "Pixel 8"]);
  expect(names({ sort: "rating" })[0]).toBe("iPhone 14");
  expect(products[0].name).toBe("Pixel 8");
});

test("choices lists each value once", () => {
  expect(choices(["Watch", "Phone", "phone"])).toEqual(["phone", "Watch"]);
});

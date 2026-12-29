import type { Product } from "./types";

export const SORTS = {
  newest: "Newest",
  low: "Price: low to high",
  high: "Price: high to low",
  rating: "Top rated",
};

export interface Filters {
  search: string;
  brand: string;
  type: string;
  sort: string;
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

// The server already sends the newest first.
export const filterProducts = (products: Product[], { search, brand, type, sort }: Filters) => {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = products.filter((product) => {
    const text = `${product.name} ${product.brand} ${product.type}`.toLowerCase();
    return (
      (!brand || same(product.brand, brand)) &&
      (!type || same(product.type, type)) &&
      words.every((word) => text.includes(word))
    );
  });
  if (sort === "low") found.sort((a, b) => a.price - b.price);
  if (sort === "high") found.sort((a, b) => b.price - a.price);
  if (sort === "rating") found.sort((a, b) => b.rating - a.rating);
  return found;
};

// Each value once, whatever its capitals.
export const choices = (values: string[]) =>
  [...new Map(values.map((value) => [value.toLowerCase(), value])).values()].sort((a, b) =>
    a.localeCompare(b),
  );

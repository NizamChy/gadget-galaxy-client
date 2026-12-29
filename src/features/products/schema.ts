import { z } from "zod";

const text = (what: string, max: number) =>
  z.string().trim().min(1, `Type the ${what}.`).max(max, `Use ${max} characters or fewer.`);

export const productSchema = z.object({
  name: text("name", 120),
  image: z.url({ protocol: /^https$/, error: "Use a full link that starts with https://" }),
  brand: text("brand", 60),
  type: text("type", 60),
  price: z.coerce
    .number("Type a number.")
    .positive("The price must be more than 0.")
    .max(1_000_000, "That price is too high."),
  rating: z.coerce.number().int().min(1).max(5),
  description: text("description", 2000),
});

export type ProductFields = z.input<typeof productSchema>;
export type ProductInput = z.output<typeof productSchema>;

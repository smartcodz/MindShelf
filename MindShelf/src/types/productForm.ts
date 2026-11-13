import type { CreateProductInput } from "./product";

// What the form holds while the user types: everything is text.
// Same keys as CreateProductInput, but every value is a string.
export type ProductFormValues = Record<keyof CreateProductInput, string>;

// A field only has a message when something is wrong with it.
export type ProductFormErrors = Partial<
  Record<keyof CreateProductInput, string>
>;

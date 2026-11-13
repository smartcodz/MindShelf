// Pure TypeScript, no React: it checks the form and converts it into a book.
import type { Category, CreateProductInput } from "../types/product";
import type {
  ProductFormErrors,
  ProductFormValues,
} from "../types/productForm";
import { CATEGORIES } from "./constants";

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: "",
  category: "",
  price: "",
  stock: "",
  rating: "",
  image: "",
  description: "",
};

// The order fields appear on screen. We use it to find the FIRST wrong field.
export const PRODUCT_FIELD_ORDER: readonly (keyof ProductFormValues)[] = [
  "name",
  "category",
  "price",
  "stock",
  "rating",
  "image",
  "description",
];

// A "type guard": after this check returns true, TypeScript knows the text
// is one of the real categories.
export function isCategory(value: string): value is Category {
  return CATEGORIES.some((category) => category === value);
}

// Number("") is 0, which would let an empty box pass as "0".
// So we treat empty text as "not a number" on purpose.
function parseNumber(text: string): number {
  return text.trim() === "" ? Number.NaN : Number(text);
}

function isWebAddress(text: string): boolean {
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateProductForm(
  values: ProductFormValues,
): ProductFormErrors {
  const errors: ProductFormErrors = {};

  const name = values.name.trim();
  if (name === "") {
    errors.name = "Enter the book title.";
  } else if (name.length < 2) {
    errors.name = "The title needs at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Shorten the title to 100 characters or fewer.";
  }

  if (values.category === "") {
    errors.category = "Choose a category.";
  } else if (!isCategory(values.category)) {
    errors.category = "Choose a category from the list.";
  }

  const price = parseNumber(values.price);
  if (values.price.trim() === "") {
    errors.price = "Enter the price in naira.";
  } else if (!Number.isInteger(price) || price <= 0) {
    errors.price = "Use a whole number above 0, for example 7500.";
  }

  const stock = parseNumber(values.stock);
  if (values.stock.trim() === "") {
    errors.stock = "Enter how many copies you have. Use 0 if none.";
  } else if (!Number.isInteger(stock) || stock < 0) {
    errors.stock = "Use a whole number, 0 or more.";
  }

  const rating = parseNumber(values.rating);
  if (values.rating.trim() === "") {
    errors.rating = "Enter a rating from 0 to 5.";
  } else if (Number.isNaN(rating) || rating < 0 || rating > 5) {
    errors.rating = "Use a number from 0 to 5, for example 4.5.";
  }

  const image = values.image.trim();
  if (image !== "" && !isWebAddress(image)) {
    errors.image = "Enter a full web address starting with https://.";
  }

  const description = values.description.trim();
  if (description === "") {
    errors.description = "Write a short description of the book.";
  } else if (description.length < 20) {
    errors.description =
      "Write at least 20 characters so buyers know what the book is about.";
  } else if (description.length > 500) {
    errors.description = "Shorten the description to 500 characters or fewer.";
  }

  return errors;
}

// Checks the whole form, then returns the message for just one field.
export function validateProductField(
  field: keyof ProductFormValues,
  values: ProductFormValues,
): string | undefined {
  return validateProductForm(values)[field];
}

// Turns the text values into a real book. Only call this AFTER validation passes.
export function toCreateProductInput(
  values: ProductFormValues,
): CreateProductInput {
  if (!isCategory(values.category)) {
    throw new Error(
      "toCreateProductInput was called with an invalid category.",
    );
  }

  return {
    name: values.name.trim(),
    category: values.category,
    price: Number(values.price),
    stock: Number(values.stock),
    rating: Number(values.rating),
    // An empty string means "draw a cover for me" (BookCover handles it).
    image: values.image.trim(),
    description: values.description.trim(),
  };
}

// One place for every query key, so we never mistype a label.
// `as const` makes TypeScript treat the array as fixed, not "any strings".
export const queryKeys = {
  products: {
    // The list of all books.
    all: ["products"] as const,
    // One book. The id is part of the key, so each book has its own box.
    // `null` means "no valid id yet" (the query will not run).
    detail: (id: number | null) => ["products", id] as const,
  },
};

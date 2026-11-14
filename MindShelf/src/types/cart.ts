// One line in the shopping cart. We copy the book's name, price, image and
// stock into the cart, so the cart can show itself without asking the server.
export interface CartItem {
  productId: number;
  name: string;
  price: number; // naira, at the time the book was added
  image: string;
  stock: number; // the most the customer can buy
  quantity: number;
}

// What the customer types on the checkout page.
// Everything is a string because that is what form inputs give us.
export interface CheckoutFormValues {
  fullName: string;
  whatsappNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  notes: string;
}

// One message per field that is wrong. A field with no problem has no entry.
export type CheckoutFormErrors = Partial<
  Record<keyof CheckoutFormValues, string>
>;

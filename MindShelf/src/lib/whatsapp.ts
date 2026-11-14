import type { CartItem, CheckoutFormValues } from "../types/cart";
import { formatPrice } from "./utils";

// Makes the reference the customer and MindShelf both use to talk about one
// order. Format: MS-YYMMDD-NNNN, for example MS-261114-4821.
export function createOrderRef(now: Date = new Date()): string {
  const year = String(now.getFullYear()).slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  // A number from 1000 to 9999. This is a label, not a secret, so
  // Math.random is fine.
  const suffix = Math.floor(1000 + Math.random() * 9000);

  return `MS-${year}${month}${day}-${suffix}`;
}

// Turns the order into the text that will appear in the customer's WhatsApp
// message box. *Text between stars* shows as bold in WhatsApp.
export function buildOrderMessage(
  items: CartItem[],
  form: CheckoutFormValues,
  orderRef: string,
  total: number,
): string {
  const itemLines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity} - ${formatPrice(
        item.price * item.quantity,
      )}`,
  );

  const email = form.email.trim();
  const notes = form.notes.trim();
  const address = [form.address.trim(), form.city.trim(), form.state.trim()]
    .filter((part) => part !== "")
    .join(", ");

  const lines: string[] = [
    "Hello MindShelf, I would like to order these books.",
    "",
    `*Order reference:* ${orderRef}`,
    "",
    "*Items*",
    ...itemLines,
    "",
    `*Total:* ${formatPrice(total)}`,
    "",
    "*My details*",
    `Name: ${form.fullName.trim()}`,
    `WhatsApp: ${form.whatsappNumber.trim()}`,
  ];

  if (email !== "") {
    lines.push(`Email: ${email}`);
  }

  lines.push(`Address: ${address}`);

  if (notes !== "") {
    lines.push(`Notes: ${notes}`);
  }

  lines.push(
    "",
    "I will send my payment receipt in this chat. Please confirm my payment and delivery. Thank you.",
  );

  return lines.join("\n");
}

// Builds the link that opens WhatsApp with the message already typed in.
// `number` may contain "+", spaces or dashes; wa.me needs digits only.
export function buildWhatsAppLink(number: string, message: string): string {
  const digitsOnly = number.replace(/\D/g, "");

  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

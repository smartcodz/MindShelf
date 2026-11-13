import { Link } from "react-router";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Textarea } from "../ui/Textarea";
import { CATEGORIES } from "../../lib/constants";

// The category choices for the dropdown, built from our single list.
const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

export function ProductForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    // Stops the browser from reloading the page.
    // TEMPORARY: Step 3 sends the book to the server here.
    event.preventDefault();
  }

  return (
    // noValidate: we will show our own friendly messages in Step 2,
    // instead of the browser's pop-up bubbles.
    <form noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Book title" name="name" type="text" required />
        </div>

        <Select
          label="Category"
          name="category"
          options={CATEGORY_OPTIONS}
          placeholder="Choose a category"
          required
        />

        <Input
          label="Price in naira"
          name="price"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          hint="Whole naira, for example 7500"
          required
        />

        <Input
          label="Copies in stock"
          name="stock"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          required
        />

        <Input
          label="Rating"
          name="rating"
          type="number"
          inputMode="decimal"
          min={0}
          max={5}
          step={0.1}
          hint="A number from 0 to 5, for example 4.5"
          required
        />

        <div className="sm:col-span-2">
          <Input
            label="Cover image address"
            name="image"
            type="url"
            inputMode="url"
            hint="Optional. Leave empty and we draw a cover for you."
          />
        </div>

        <div className="sm:col-span-2">
          <Textarea
            label="Description"
            name="description"
            hint="Two or three sentences about the book."
            required
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-gray-600">
        All fields are required except the cover image address.
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button type="submit">Save book</Button>
        <Link
          to="/products"
          className="inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-semibold text-gray-700 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

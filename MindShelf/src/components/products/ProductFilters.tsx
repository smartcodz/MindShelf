import { ChevronDown, Search } from "lucide-react";
import { CATEGORIES } from "../../lib/constants";
import type { Category } from "../../types/product";

interface ProductFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: Category | "All";
  onCategoryChange: (value: Category | "All") => void;
  disabled?: boolean;
}

// Type guard: proves that a plain string is one of our allowed values.
// (event.target.value is always `string`, never `Category`.)
function isCategoryOrAll(value: string): value is Category | "All" {
  return value === "All" || CATEGORIES.some((item) => item === value);
}

const controlClasses =
  "h-11 w-full rounded-lg border border-gray-300 bg-white text-base text-gray-900 transition-colors duration-150 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500";

export function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  disabled = false,
}: ProductFiltersProps) {
  function handleSearchChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ): void {
    onSearchChange(event.target.value);
  }

  function handleCategoryChange(
    event: React.ChangeEvent<HTMLSelectElement>,
  ): void {
    const value = event.target.value;
    if (isCategoryOrAll(value)) {
      onCategoryChange(value);
    }
  }

  return (
    <div role="search" className="flex flex-col gap-4 sm:flex-row sm:items-end">
      {/* Search */}
      <div className="flex-1">
        <label
          htmlFor="product-search"
          className="mb-1.5 block text-sm font-medium text-gray-900"
        >
          Search books
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={handleSearchChange}
            disabled={disabled}
            placeholder="Title or topic"
            autoComplete="off"
            className={`${controlClasses} pl-10 pr-3 placeholder:text-gray-500`}
          />
        </div>
      </div>

      {/* Category */}
      <div className="sm:w-56">
        <label
          htmlFor="product-category"
          className="mb-1.5 block text-sm font-medium text-gray-900"
        >
          Category
        </label>
        <div className="relative">
          <select
            id="product-category"
            value={category}
            onChange={handleCategoryChange}
            disabled={disabled}
            className={`${controlClasses} appearance-none pl-3 pr-10`}
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

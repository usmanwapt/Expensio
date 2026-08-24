import { CATEGORIES } from "@/lib/constants";
import { ExpenseCategory } from "@/types/expense";

interface ExpenseFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: ExpenseCategory | "All";
  onCategoryChange: (value: ExpenseCategory | "All") => void;
  month: string;
  onMonthChange: (value: string) => void;
}

export function ExpenseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  month,
  onMonthChange,
}: ExpenseFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <label htmlFor="search" className="sr-only">
          Search expenses
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search note, category, payment method…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        />
      </div>
      <div>
        <label htmlFor="category-filter" className="sr-only">
          Filter by category
        </label>
        <select
          id="category-filter"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as ExpenseCategory | "All")}
          className="w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white sm:w-auto"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="month-filter" className="sr-only">
          Filter by month
        </label>
        <input
          id="month-filter"
          type="month"
          value={month}
          onChange={(e) => onMonthChange(e.target.value)}
          className="w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white sm:w-auto"
        />
      </div>
      {month && (
        <button
          type="button"
          onClick={() => onMonthChange("")}
          className="rounded-md border border-black/15 px-3 py-2 text-sm font-medium hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
        >
          Clear month
        </button>
      )}
    </div>
  );
}

import { CategoryTotal, formatCurrency } from "@/lib/expense-utils";

export function CategorySummary({ totals }: { totals: CategoryTotal[] }) {
  if (totals.length === 0) {
    return <p className="text-sm text-zinc-500 dark:text-zinc-400">No expenses yet this month.</p>;
  }

  const max = Math.max(...totals.map((t) => t.total));

  return (
    <ul className="flex flex-col gap-3">
      {totals.map(({ category, total }) => (
        <li key={category}>
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-medium">{category}</span>
            <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
              {formatCurrency(total)}
            </span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100"
              style={{ width: `${max > 0 ? (total / max) * 100 : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

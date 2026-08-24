import Link from "next/link";
import { Expense } from "@/types/expense";
import { formatCurrency, formatDate } from "@/lib/expense-utils";

export function RecentExpenses({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        No expenses recorded yet.{" "}
        <Link href="/expense/new" className="font-medium underline underline-offset-2">
          Add your first one
        </Link>
        .
      </p>
    );
  }

  return (
    <ul className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center justify-between py-2.5 text-sm">
          <div>
            <p className="font-medium">{expense.note || expense.category}</p>
            <p className="text-zinc-500 dark:text-zinc-400">
              {expense.category} &middot; {formatDate(expense.date)}
            </p>
          </div>
          <span className="tabular-nums font-medium">{formatCurrency(expense.amount)}</span>
        </li>
      ))}
    </ul>
  );
}

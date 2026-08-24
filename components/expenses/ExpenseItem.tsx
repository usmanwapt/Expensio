import Link from "next/link";
import { Expense } from "@/types/expense";
import { formatCurrency, formatDate } from "@/lib/expense-utils";

interface ExpenseItemProps {
  expense: Expense;
  onDeleteRequest: (expense: Expense) => void;
}

export function ExpenseItem({ expense, onDeleteRequest }: ExpenseItemProps) {
  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="font-medium">{expense.category}</p>
        <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
          {formatDate(expense.date)}
          {expense.paymentMethod ? ` · ${expense.paymentMethod}` : ""}
          {expense.note ? ` · ${expense.note}` : ""}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="tabular-nums font-medium">{formatCurrency(expense.amount)}</span>
        <Link
          href={`/expense/${expense.id}`}
          className="text-sm font-medium text-zinc-600 underline underline-offset-2 hover:text-black dark:text-zinc-400 dark:hover:text-white"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDeleteRequest(expense)}
          className="text-sm font-medium text-red-600 underline underline-offset-2 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

import { Expense } from "@/types/expense";
import { ExpenseItem } from "@/components/expenses/ExpenseItem";

interface ExpenseListProps {
  expenses: Expense[];
  hasAnyExpenses: boolean;
  onDeleteRequest: (expense: Expense) => void;
}

export function ExpenseList({ expenses, hasAnyExpenses, onDeleteRequest }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {hasAnyExpenses
          ? "No expenses match your search or filters."
          : "No expenses yet. Add your first one to get started."}
      </p>
    );
  }

  return (
    <ul className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} onDeleteRequest={onDeleteRequest} />
      ))}
    </ul>
  );
}

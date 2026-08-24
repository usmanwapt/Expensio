"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ExpenseFilters } from "@/components/expenses/ExpenseFilters";
import { ExpenseList } from "@/components/expenses/ExpenseList";
import { DeleteExpenseDialog } from "@/components/expenses/DeleteExpenseDialog";
import { deleteExpense, getExpenses } from "@/lib/storage";
import { filterExpenses, sortByNewest } from "@/lib/expense-utils";
import { Expense, ExpenseCategory } from "@/types/expense";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ExpenseCategory | "All">("All");
  const [month, setMonth] = useState("");
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);

  useEffect(() => {
    // Loading from localStorage, an external system — must happen client-side, after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpenses(getExpenses());
  }, []);

  const filtered = useMemo(
    () => sortByNewest(filterExpenses(expenses, { search, category, month })),
    [expenses, search, category, month]
  );

  function handleConfirmDelete(expense: Expense) {
    deleteExpense(expense.id);
    setExpenses(getExpenses());
    setPendingDelete(null);
  }

  return (
    <PageContainer>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Expenses</h2>
          <Link
            href="/expense/new"
            className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            + Add
          </Link>
        </div>

        <ExpenseFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          month={month}
          onMonthChange={setMonth}
        />

        <div className="rounded-lg border border-black/10 bg-white px-4 dark:border-white/10 dark:bg-zinc-950">
          <ExpenseList
            expenses={filtered}
            hasAnyExpenses={expenses.length > 0}
            onDeleteRequest={setPendingDelete}
          />
        </div>
      </div>

      <DeleteExpenseDialog
        expense={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </PageContainer>
  );
}

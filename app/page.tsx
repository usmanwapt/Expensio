"use client";

import { useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { CategorySummary } from "@/components/dashboard/CategorySummary";
import { RecentExpenses } from "@/components/dashboard/RecentExpenses";
import { getExpenses } from "@/lib/storage";
import {
  categoryTotals,
  currentMonthKey,
  formatCurrency,
  formatMonthLabel,
  monthlyTotal,
  sortByNewest,
  todayTotal,
} from "@/lib/expense-utils";
import { Expense } from "@/types/expense";

export default function DashboardPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    // Loading from localStorage, an external system — must happen client-side, after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpenses(getExpenses());
  }, []);

  const month = currentMonthKey();
  const monthExpenses = expenses.filter((e) => e.date.startsWith(month));
  const recent = sortByNewest(expenses).slice(0, 5);

  return (
    <PageContainer>
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{formatMonthLabel(month)}</p>
          <h2 className="text-lg font-semibold">Dashboard</h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <SummaryCard label="Total Spent (Month)" value={formatCurrency(monthlyTotal(expenses, month))} />
          <SummaryCard label="Today" value={formatCurrency(todayTotal(expenses))} />
          <SummaryCard label="Total Expenses" value={String(expenses.length)} />
        </div>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Spending by Category
          </h3>
          <div className="rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
            <CategorySummary totals={categoryTotals(monthExpenses)} />
          </div>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Recent Expenses
          </h3>
          <div className="rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
            <RecentExpenses expenses={recent} />
          </div>
        </section>
      </div>
    </PageContainer>
  );
}

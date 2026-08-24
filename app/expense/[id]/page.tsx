"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { ExpenseForm } from "@/components/expense/ExpenseForm";
import { getExpenseById, updateExpense } from "@/lib/storage";
import { Expense, ExpenseInput } from "@/types/expense";

export default function EditExpensePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [expense, setExpense] = useState<Expense | null | undefined>(undefined);

  useEffect(() => {
    // Loading from localStorage, an external system — must happen client-side, after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpense(getExpenseById(id) ?? null);
  }, [id]);

  function handleSubmit(input: ExpenseInput) {
    updateExpense(id, input);
    router.push("/expenses");
  }

  if (expense === undefined) {
    return null;
  }

  if (expense === null) {
    return (
      <PageContainer>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          This expense could not be found.{" "}
          <Link href="/expenses" className="font-medium underline underline-offset-2">
            Back to expenses
          </Link>
          .
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <h2 className="mb-5 text-lg font-semibold">Edit Expense</h2>
      <ExpenseForm initialExpense={expense} onSubmit={handleSubmit} />
    </PageContainer>
  );
}

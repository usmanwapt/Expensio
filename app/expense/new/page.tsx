"use client";

import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { ExpenseForm } from "@/components/expense/ExpenseForm";
import { addExpense } from "@/lib/storage";
import { ExpenseInput } from "@/types/expense";

export default function NewExpensePage() {
  const router = useRouter();

  function handleSubmit(input: ExpenseInput) {
    addExpense(input);
    router.push("/expenses");
  }

  return (
    <PageContainer>
      <h2 className="mb-5 text-lg font-semibold">Add Expense</h2>
      <ExpenseForm onSubmit={handleSubmit} />
    </PageContainer>
  );
}

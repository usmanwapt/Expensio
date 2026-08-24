"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, NOTE_MAX_LENGTH, PAYMENT_METHODS } from "@/lib/constants";
import { todayKey } from "@/lib/expense-utils";
import { Expense, ExpenseCategory, ExpenseInput, PaymentMethod } from "@/types/expense";

interface ExpenseFormProps {
  initialExpense?: Expense;
  onSubmit: (input: ExpenseInput) => void;
}

interface FormErrors {
  amount?: string;
  category?: string;
  date?: string;
  note?: string;
}

export function ExpenseForm({ initialExpense, onSubmit }: ExpenseFormProps) {
  const router = useRouter();
  const [amount, setAmount] = useState(initialExpense ? String(initialExpense.amount) : "");
  const [category, setCategory] = useState<ExpenseCategory | "">(initialExpense?.category ?? "");
  const [date, setDate] = useState(initialExpense?.date ?? todayKey());
  const [note, setNote] = useState(initialExpense?.note ?? "");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">(
    initialExpense?.paymentMethod ?? ""
  );
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const next: FormErrors = {};
    const amountValue = Number(amount);
    if (amount.trim() === "" || Number.isNaN(amountValue)) {
      next.amount = "Enter a valid amount.";
    } else if (amountValue <= 0) {
      next.amount = "Amount must be greater than 0.";
    }
    if (!category) {
      next.category = "Select a category.";
    }
    if (!date || Number.isNaN(new Date(date).getTime())) {
      next.date = "Enter a valid date.";
    }
    if (note.length > NOTE_MAX_LENGTH) {
      next.note = `Note must be ${NOTE_MAX_LENGTH} characters or fewer.`;
    }
    return next;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      amount: Number(amount),
      category: category as ExpenseCategory,
      date,
      note: note.trim() || undefined,
      paymentMethod: paymentMethod || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="amount" className="block text-sm font-medium">
          Amount (₹)
        </label>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-invalid={Boolean(errors.amount)}
          aria-describedby={errors.amount ? "amount-error" : undefined}
          className="mt-1 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        />
        {errors.amount && (
          <p id="amount-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.amount}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
          className="mt-1 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        >
          <option value="">Select a category</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && (
          <p id="category-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.category}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium">
          Date
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
          className="mt-1 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        />
        {errors.date && (
          <p id="date-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.date}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="paymentMethod" className="block text-sm font-medium">
          Payment method <span className="text-zinc-500 dark:text-zinc-400">(optional)</span>
        </label>
        <select
          id="paymentMethod"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
          className="mt-1 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        >
          <option value="">None</option>
          {PAYMENT_METHODS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="note" className="block text-sm font-medium">
          Note <span className="text-zinc-500 dark:text-zinc-400">(optional)</span>
        </label>
        <input
          id="note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={NOTE_MAX_LENGTH}
          aria-invalid={Boolean(errors.note)}
          aria-describedby={errors.note ? "note-error" : undefined}
          className="mt-1 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/20 dark:bg-zinc-950 dark:focus:border-white dark:focus:ring-white"
        />
        {errors.note && (
          <p id="note-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.note}
          </p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 rounded-md border border-black/15 px-4 py-2 text-sm font-medium hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 dark:border-white/20 dark:hover:bg-white/10"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

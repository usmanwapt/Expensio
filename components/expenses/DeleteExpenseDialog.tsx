"use client";

import { useEffect, useRef } from "react";
import { Expense } from "@/types/expense";

interface DeleteExpenseDialogProps {
  expense: Expense | null;
  onCancel: () => void;
  onConfirm: (expense: Expense) => void;
}

export function DeleteExpenseDialog({ expense, onCancel, onConfirm }: DeleteExpenseDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (expense) confirmRef.current?.focus();
  }, [expense]);

  if (!expense) return null;

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-lg bg-white p-5 shadow-lg dark:bg-zinc-900"
      >
        <h2 id="delete-dialog-title" className="text-base font-semibold">
          Delete this expense?
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {expense.category} · {expense.note || "No note"} — this cannot be undone.
        </p>
        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-black/15 px-4 py-2 text-sm font-medium hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 dark:border-white/20 dark:hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            ref={confirmRef}
            type="button"
            onClick={() => onConfirm(expense)}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

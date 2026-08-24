import { Expense, ExpenseInput } from "@/types/expense";
import { STORAGE_KEY } from "@/lib/constants";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function generateId(): string {
  return `expense_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function getExpenses(): Expense[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Expense[]) : [];
  } catch {
    return [];
  }
}

function saveExpenses(expenses: Expense[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // localStorage may be unavailable (private mode, quota exceeded) — fail silently for MVP
  }
}

export function getExpenseById(id: string): Expense | undefined {
  return getExpenses().find((expense) => expense.id === id);
}

export function addExpense(input: ExpenseInput): Expense {
  const now = new Date().toISOString();
  const expense: Expense = {
    id: generateId(),
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  const expenses = getExpenses();
  expenses.push(expense);
  saveExpenses(expenses);
  return expense;
}

export function updateExpense(id: string, input: ExpenseInput): Expense | null {
  const expenses = getExpenses();
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index === -1) return null;
  const updated: Expense = {
    ...expenses[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  expenses[index] = updated;
  saveExpenses(expenses);
  return updated;
}

export function deleteExpense(id: string): void {
  saveExpenses(getExpenses().filter((expense) => expense.id !== id));
}

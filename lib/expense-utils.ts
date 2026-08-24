import { Expense, ExpenseCategory } from "@/types/expense";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function monthKey(dateStr: string): string {
  return dateStr.slice(0, 7);
}

export function currentMonthKey(): string {
  return monthKey(todayKey());
}

export function formatMonthLabel(month: string): string {
  const date = new Date(`${month}-01T00:00:00`);
  if (Number.isNaN(date.getTime())) return month;
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function sortByNewest(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.createdAt < b.createdAt ? 1 : -1;
  });
}

export function totalAmount(expenses: Expense[]): number {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function monthlyTotal(expenses: Expense[], month: string = currentMonthKey()): number {
  return totalAmount(expenses.filter((expense) => monthKey(expense.date) === month));
}

export function todayTotal(expenses: Expense[], day: string = todayKey()): number {
  return totalAmount(expenses.filter((expense) => expense.date === day));
}

export interface CategoryTotal {
  category: ExpenseCategory;
  total: number;
}

export function categoryTotals(expenses: Expense[]): CategoryTotal[] {
  const totals = new Map<ExpenseCategory, number>();
  for (const expense of expenses) {
    totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount);
  }
  return Array.from(totals.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

export interface ExpenseFilterOptions {
  search?: string;
  category?: ExpenseCategory | "All";
  month?: string;
}

export function filterExpenses(expenses: Expense[], opts: ExpenseFilterOptions): Expense[] {
  return expenses.filter((expense) => {
    if (opts.category && opts.category !== "All" && expense.category !== opts.category) {
      return false;
    }
    if (opts.month && monthKey(expense.date) !== opts.month) {
      return false;
    }
    if (opts.search) {
      const query = opts.search.trim().toLowerCase();
      if (query) {
        const haystack = `${expense.category} ${expense.note ?? ""} ${expense.paymentMethod ?? ""}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
    }
    return true;
  });
}

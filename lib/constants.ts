import { ExpenseCategory, PaymentMethod } from "@/types/expense";

export const STORAGE_KEY = "expensio_expenses";

export const CATEGORIES: ExpenseCategory[] = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Other",
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  "Cash",
  "UPI",
  "Debit Card",
  "Credit Card",
  "Bank Transfer",
  "Other",
];

export const NOTE_MAX_LENGTH = 200;

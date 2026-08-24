export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Bills"
  | "Entertainment"
  | "Health"
  | "Other";

export type PaymentMethod =
  | "Cash"
  | "UPI"
  | "Debit Card"
  | "Credit Card"
  | "Bank Transfer"
  | "Other";

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  note?: string;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseInput {
  amount: number;
  category: ExpenseCategory;
  date: string;
  note?: string;
  paymentMethod?: PaymentMethod;
}

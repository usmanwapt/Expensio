# Expensio — Phase 1 Development Plan

## 1. Application Name

**Expensio**

Expensio is a simple personal expense tracking web application designed to help individual users quickly record, review, and understand their daily spending.

The application will start as a small Phase 1 MVP and will be designed so that additional financial features can be added in future phases.

## 2. Problem Statement

People often spend money throughout the day without having a simple way to keep track of where their money goes.

Existing finance applications can be too complicated for someone who only wants to:
- Record an expense quickly
- See how much they have spent
- Understand where their money is going
- Review their recent expenses

Expensio aims to solve this problem by providing a simple, lightweight expense tracker with minimal setup.

The user should be able to open the application and record an expense within a few seconds.

## 3. Target Users

**Primary Users**

Individual users who want to track their personal expenses.

Examples:
- Working professionals
- Students
- Freelancers
- Individuals managing their personal spending

**Phase 1 User Characteristics**

The user:
- Does not need an account
- Uses the application for personal expenses
- Uses INR (₹)
- Wants quick expense entry
- Does not require cloud synchronization
- Uses the application primarily from a web browser

## 4. Phase 1 Goal

The goal of Phase 1 is to build a small but complete personal expense tracker.

The user should be able to:
1. Open Expensio
2. See their spending summary
3. Add an expense
4. View expense history
5. Edit an expense
6. Delete an expense
7. Filter/search expenses
8. Understand spending by category
9. Close and reopen the browser without losing their expenses

No account or backend server should be required for the core application.

## 5. Phase 1 Main Features

### 5.1 Dashboard

The dashboard provides a quick overview of the user's spending.

Display:
- Total spending for the current month
- Today's spending
- Total number of expenses
- Spending by category
- Recent expenses

Example:

```
-----------------------------------------
Expensio

August 2026

Total Spent
₹12,450

Today
₹850

Categories
Food             ₹4,200
Transport        ₹2,100
Shopping         ₹3,000
Bills            ₹2,500
Other              ₹650

Recent Expenses
Lunch              ₹450
Bus                  ₹50
Shopping          ₹1,200
-----------------------------------------
```

### 5.2 Add Expense

Users can add a new expense.

Required fields: Amount, Category, Date

Optional fields: Note, Payment method

Example:
```
Amount: ₹450
Category: Food
Date: 24 Aug 2026
Payment Method: UPI
Note: Lunch
```

### 5.3 Edit Expense

Users can edit an existing expense.

Editable fields: Amount, Category, Date, Note, Payment method

### 5.4 Delete Expense

Users can delete an expense. Before deletion, the application should ask for confirmation.

Example:
```
Are you sure you want to delete this expense?

[Cancel] [Delete]
```

### 5.5 Expense History

Users can view their expenses in a list.

Each expense should display: Category, Amount, Date, Note (if available), Payment method (if available).

The default order should be newest expense first.

### 5.6 Search and Filtering

Users should be able to find expenses using:
- Text search
- Category filter
- Month/date filter

Phase 1 does not need advanced filtering.

### 5.7 Expense Categories

Phase 1 will use predefined categories:

Food, Transport, Shopping, Bills, Entertainment, Health, Other

Custom categories are not included in Phase 1.

### 5.8 Payment Methods

Phase 1 can provide a small predefined list:

Cash, UPI, Debit Card, Credit Card, Bank Transfer, Other

The payment method is optional.

### 5.9 Local Data Persistence

Expenses will be stored in the browser's local storage.

The user should not lose their expenses when:
- Closing the browser
- Refreshing the page
- Reopening the application

No backend database is required in Phase 1.

## 6. Pages / Screens Required

Phase 1 should contain only three primary screens.

### 6.1 Dashboard

Purpose: Give the user a quick overview of their spending.

Contains: Monthly total, Today's total, Category summary, Recent expenses, Add Expense button

### 6.2 Expenses

Purpose: Allow users to view and manage their expense history.

Contains: Search, Filters, Expense list, Edit action, Delete action, Add Expense button

### 6.3 Add / Edit Expense

Purpose: Create or modify an expense.

Contains: Amount, Category, Date, Payment method, Note, Save button, Cancel button

The same screen/form can be reused for both Add and Edit operations.

## 7. UI Flow

The main application flow should remain simple.

```
                    ┌──────────────┐
                    │   Dashboard  │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
         View Recent   View Summary   Add Expense
              │                         │
              ▼                         ▼
         Expenses List            Expense Form
              │                         │
        ┌─────┴─────┐                   │
        │           │                   │
        ▼           ▼                   ▼
       Edit       Delete               Save
        │           │                   │
        └─────┬─────┘                   │
              │                         │
              └───────────┬─────────────┘
                          ▼
                   Expenses List
```

**Recommended Navigation**

```
┌─────────────────────────────────────┐
│ Expensio                            │
│                                     │
│          Application Content        │
│                                     │
├─────────────────────────────────────┤
│ Dashboard │ Expenses │ + Add        │
└─────────────────────────────────────┘
```

On desktop, this can become a sidebar or top navigation. On mobile-sized screens, a bottom navigation can be used.

## 8. Technology Stack

The technology stack should prioritize simplicity, maintainability, and easy deployment.

**Frontend**: Next.js
- React-based, easy routing, good project structure, easy deployment to Vercel, suitable for future expansion

**Language**: TypeScript
- Type safety, better maintainability, clear data models, easier future development

**Styling**: Tailwind CSS
- Fast UI development, responsive design, consistent styling, avoiding unnecessary CSS complexity

**Data Storage**: Browser localStorage
- Phase 1 will use browser localStorage. No backend is required.

**Deployment**: Vercel
- The application will be deployed on Vercel. The project should be connected to a Git repository so that future changes can be deployed easily.

## 9. Project Folder Structure

```
expensio/
│
├── app/
│   ├── page.tsx
│   ├── expenses/
│   │   └── page.tsx
│   ├── expense/
│   │   ├── new/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   └── PageContainer.tsx
│   │
│   ├── dashboard/
│   │   ├── SummaryCard.tsx
│   │   ├── CategorySummary.tsx
│   │   └── RecentExpenses.tsx
│   │
│   ├── expenses/
│   │   ├── ExpenseList.tsx
│   │   ├── ExpenseItem.tsx
│   │   ├── ExpenseFilters.tsx
│   │   └── DeleteExpenseDialog.tsx
│   │
│   └── expense/
│       └── ExpenseForm.tsx
│
├── lib/
│   ├── storage.ts
│   ├── expense-utils.ts
│   └── constants.ts
│
├── types/
│   └── expense.ts
│
├── public/
│   └── ...
│
├── README.md
├── PLAN.md
├── package.json
├── tsconfig.json
└── ...
```

The exact structure can be adjusted during implementation, but the separation between UI, data/storage logic, and types should remain.

## 10. Data That Needs to Be Stored

**Expense Model**

Each expense should contain: `id`, `amount`, `category`, `date`, `note`, `paymentMethod`, `createdAt`, `updatedAt`

**TypeScript Model**

```ts
Expense {
  id: string
  amount: number
  category: ExpenseCategory
  date: string
  note?: string
  paymentMethod?: PaymentMethod
  createdAt: string
  updatedAt: string
}
```

**Example**

```json
{
  "id": "expense_001",
  "amount": 450,
  "category": "Food",
  "date": "2026-08-24",
  "note": "Lunch",
  "paymentMethod": "UPI",
  "createdAt": "2026-08-24T08:00:00.000Z",
  "updatedAt": "2026-08-24T08:00:00.000Z"
}
```

**Storage**

Expenses can initially be stored under a single localStorage key: `expensio_expenses`

```json
[
  {
    "id": "expense_001",
    "amount": 450,
    "category": "Food",
    "date": "2026-08-24",
    "note": "Lunch",
    "paymentMethod": "UPI"
  }
]
```

## 11. Functional Requirements

**Expense Creation** — the application must:
- Allow the user to enter an amount
- Require a category
- Require a date
- Allow an optional note
- Allow an optional payment method
- Save the expense to localStorage
- Show the newly created expense in the expense list

**Expense Editing** — the application must:
- Load the existing expense
- Allow fields to be modified
- Save the updated expense
- Update the `updatedAt` timestamp

**Expense Deletion** — the application must:
- Ask for confirmation
- Remove the expense from localStorage
- Remove it from the UI immediately

**Dashboard Calculations** — the dashboard must calculate:
- **Monthly Total**: sum of all expenses belonging to the current month
- **Today's Total**: sum of all expenses belonging to the current date
- **Category Total**: sum of expenses grouped by category

These values should be calculated from the stored expense data rather than stored separately.

## 12. Validation Rules

**Amount**: Required, must be numeric, must be greater than 0, should support decimal amounts

**Category**: Required, must be one of the predefined categories

**Date**: Required, must be a valid date

**Note**: Optional, reasonable maximum length should be applied

**Payment Method**: Optional, must be one of the predefined payment methods

## 13. Currency

Phase 1 supports: **Indian Rupee (INR / ₹)**

All amounts should be displayed using INR formatting, e.g. `₹450.00`, `₹1,250.00`, `₹12,450.00`

Multi-currency support is reserved for a future phase.

## 14. Scope and Non-Goals

Keeping the Phase 1 scope small is important. The following are explicitly **not** included:

- User registration
- Login
- Password management
- Cloud database
- Cloud synchronization
- Multiple users
- Shared expenses
- Bank integration
- Credit/debit card integration
- Receipt scanning
- AI categorization
- Budgets
- Income tracking
- Recurring expenses
- Notifications
- Multiple currencies
- Advanced financial reports
- PDF export
- Excel export
- Mobile application

These features can be considered in future phases.

## 15. Development Steps

**Step 1 — Project Setup**
- Create Next.js project
- Configure TypeScript
- Configure Tailwind CSS
- Set up Git repository
- Create initial folder structure

**Step 2 — Application Layout**
- Header, Navigation, main content container, responsive layout, empty states

**Step 3 — Data Model**
- Expense type, category constants, payment method constants

**Step 4 — Local Storage Layer**

Create a small storage abstraction. Responsibilities: get expenses, save expenses, add expense, update expense, delete expense. UI components should not directly manipulate localStorage.

**Step 5 — Add Expense**
- Expense form, validation, save functionality, success navigation

**Step 6 — Expense List**
- Expense list, expense item, empty state, sorting by newest first

**Step 7 — Edit Expense**
- Reuse the expense form for editing.

**Step 8 — Delete Expense**
- Delete button, confirmation dialog, local storage update, UI update

**Step 9 — Search and Filters**
- Search, category filter, month/date filter

**Step 10 — Dashboard**
- Monthly total, today's total, expense count, category summary, recent expenses

**Step 11 — Responsive UI**
- Test on desktop, tablet, mobile-sized screens

**Step 12 — Validation and Error Handling**
- Invalid amounts, missing required fields, invalid dates, empty expense state, localStorage errors

**Step 13 — Testing**
- Test the complete user flow: Add → View → Edit → Delete → Refresh → Reopen. Verify that data remains available after refreshing and reopening the application.

**Step 14 — Production Build**
- Run `npm run build`. Fix all build errors before deployment.

**Step 15 — Deploy to Vercel**
- Connect the Git repository to Vercel. Configure production branch, build command, deployment settings. Push the application and verify the production deployment.

## 16. Testing Strategy

Phase 1 does not need a complicated testing system. Focus on testing the important user workflows.

**Manual Testing**

*Add Expense*: add valid expense, try empty amount, try zero amount, try negative amount, try missing category, try invalid date

*Edit Expense*: change amount, change category, change date, change note, save changes

*Delete Expense*: open delete confirmation, cancel deletion, confirm deletion

*Persistence*: add expense, refresh browser, close browser, reopen application, verify expense still exists

*Dashboard*: verify monthly total, today's total, category totals, recent expenses

*Responsive Design*: verify the application on mobile, tablet, desktop

## 17. Deployment Approach

**Repository**

Store the source code in Git.

```
GitHub
   ↓
Vercel
   ↓
Expensio Production
```

**Deployment**
1. Create GitHub repository
2. Push Expensio source code
3. Create Vercel project
4. Connect GitHub repository
5. Select the project
6. Deploy
7. Verify production application

**Future Deployments**

```
Developer
    ↓
Git commit
    ↓
Git push
    ↓
Vercel
    ↓
Automatic deployment
```

This allows future phases to be deployed easily.

**Important Phase 1 Consideration**

Because expenses are stored in browser localStorage, data belongs to the user's browser/device. Clearing browser data will remove the stored expenses. There is no cloud backup in Phase 1.

## 18. Security and Privacy

Phase 1 has no authentication and no backend. Expense data stays in the user's browser.

The application should:
- Avoid sending expense information to a server
- Avoid collecting unnecessary personal information
- Avoid storing sensitive information
- Avoid putting financial data in URLs
- Use HTTPS through the production hosting platform

Future cloud-based versions will need a more comprehensive security and privacy design.

## 19. Accessibility and UX Basics

Even though Phase 1 is small, basic accessibility should be included:

- Clear labels for form fields
- Keyboard-accessible controls
- Visible focus states
- Sufficient text contrast
- Meaningful button labels
- Accessible confirmation dialogs
- Responsive layouts

The goal is not to create a complex design system yet.

## 20. Phase 1 Definition of Done

Phase 1 is complete when a user can successfully:

- [ ] Open Expensio
- [ ] View the dashboard
- [ ] Add an expense
- [ ] Edit an expense
- [ ] Delete an expense
- [ ] View expense history
- [ ] Search expenses
- [ ] Filter expenses
- [ ] See monthly spending
- [ ] See today's spending
- [ ] See category spending
- [ ] Use INR formatting
- [ ] Refresh the browser without losing data
- [ ] Close and reopen the browser without losing data
- [ ] Use the application on mobile-sized screens
- [ ] Use the application on desktop
- [ ] Deploy the application successfully to Vercel

## 21. Phase 1 UI Flow Summary

```
                    ┌─────────────┐
                    │   Expensio  │
                    │  Dashboard  │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
          Dashboard     Expenses     Add Expense
              │            │            │
              │            ▼            ▼
              │       Expense List   Expense Form
              │            │            │
              │       ┌────┴────┐       │
              │       ▼         ▼       ▼
              │      Edit     Delete   Save
              │       │         │       │
              │       └────┬────┘       │
              │            │            │
              └────────────┴────────────┘
                           │
                           ▼
                    Updated Dashboard
```

**Core user journey**

```
Open Expensio
      ↓
See spending summary
      ↓
Add expense
      ↓
Expense saved locally
      ↓
Review expense history
      ↓
Edit/Delete when required
      ↓
Understand spending
```

## 22. Future Phase Roadmap

**Phase 2 — Better Expense Management**
- Custom categories, budgets, income tracking, recurring expenses, better charts, export to CSV/Excel, import/export backup

**Phase 3 — Cloud & Accounts**
- User accounts, authentication, cloud database, data synchronization, backup and restore, multiple devices

**Phase 4 — Smart Features**
- Receipt scanning, automatic categorization, spending insights, budget alerts, recurring expense detection

**Phase 5 — Advanced Finance**
- Multiple currencies, shared expenses, family accounts, bank integrations, financial goals, advanced reports

## 23. Product Principles

Expensio should follow these principles throughout development.

- **Keep It Small** — do not add a feature simply because it could be useful.
- **Make Expense Entry Fast** — recording an expense should take only a few seconds.
- **Avoid Unnecessary Complexity** — Phase 1 does not need accounts, servers, or complicated financial functionality.
- **Build for Expansion** — the code should be organized so future features can be added without rewriting the core application.
- **Local First** — Phase 1 should work without requiring an internet connection for expense management.

## 24. Phase 1 Summary

Expensio Phase 1 is a small personal expense tracking web application.

**Technology**: Next.js, TypeScript, Tailwind CSS, localStorage, GitHub, Vercel

**Screens**: Dashboard, Expenses, Add/Edit Expense

**Core functionality**: Create, Read, Update, Delete, Search, Filter, Summarize, Persist locally

**Core workflow**

```
Record Expense
      ↓
Store Locally
      ↓
Review Expenses
      ↓
Understand Spending
```

The objective is not to build a complete financial management platform in Phase 1. The objective is to build a simple, polished, reliable foundation that can grow into one later.

---

## My notes / changes
<!-- add your points here -->

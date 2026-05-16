// Expense report status — values match the global option set philurb_expensereportstatus
// declared in dataverse/planning-payload.json.

export const ExpenseReportStatus = {
  Draft: 100000000,
  Submitted: 100000001,
  ManagerApproved: 100000002,
  FinanceApproved: 100000003,
  Rejected: 100000004,
  Paid: 100000005,
} as const;

export type ExpenseReportStatusValue =
  (typeof ExpenseReportStatus)[keyof typeof ExpenseReportStatus];

export const STATUS_LABEL: Record<number, string> = {
  [ExpenseReportStatus.Draft]: 'Draft',
  [ExpenseReportStatus.Submitted]: 'Submitted',
  [ExpenseReportStatus.ManagerApproved]: 'Manager Approved',
  [ExpenseReportStatus.FinanceApproved]: 'Finance Approved',
  [ExpenseReportStatus.Rejected]: 'Rejected',
  [ExpenseReportStatus.Paid]: 'Paid',
};

// Tailwind utility classes for badges per status.
export const STATUS_BADGE_CLASS: Record<number, string> = {
  [ExpenseReportStatus.Draft]:
    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  [ExpenseReportStatus.Submitted]:
    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  [ExpenseReportStatus.ManagerApproved]:
    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200',
  [ExpenseReportStatus.FinanceApproved]:
    'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200',
  [ExpenseReportStatus.Rejected]:
    'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  [ExpenseReportStatus.Paid]:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
};

// Threshold above which an approved expense report needs Finance sign-off.
export const FINANCE_APPROVAL_THRESHOLD = 1000;

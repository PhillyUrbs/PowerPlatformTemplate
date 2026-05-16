// Hand-curated realistic seed data. Re-running `npm run prototype:seed` will overwrite this file.
import type { ExpenseLine } from '@/types/domain-models';

export const mockExpenseLines: ExpenseLine[] = [
  // rpt-1001 — Alex Chen, March travel (Draft, $1,842.55)
  { id: 'ln-1001-a', name: 'Airfare on 2026-03-04', lineDescription: 'Airfare on 2026-03-04', expenseReport: 'rpt-1001', category: 'cat-airfare', expenseDate: '2026-03-04', amount: 612.40, vendor: 'Alaska Airlines',     description: 'SEA round-trip', hasReceipt: true },
  { id: 'ln-1001-b', name: 'Lodging 2026-03-04..06', lineDescription: 'Lodging 2026-03-04..06', expenseReport: 'rpt-1001', category: 'cat-lodging', expenseDate: '2026-03-05', amount: 738.00, vendor: 'Hyatt Regency',       description: '2 nights @ $369',     hasReceipt: true },
  { id: 'ln-1001-c', name: 'Rideshare to airport',   lineDescription: 'Rideshare to airport',   expenseReport: 'rpt-1001', category: 'cat-ground',  expenseDate: '2026-03-04', amount: 47.15,  vendor: 'Uber',                description: 'Home to SEA',          hasReceipt: true },
  { id: 'ln-1001-d', name: 'Client dinner',          lineDescription: 'Client dinner',          expenseReport: 'rpt-1001', category: 'cat-meals',   expenseDate: '2026-03-05', amount: 145.00, vendor: 'Canlis',              description: 'Dinner w/ 2 Contoso reps', hasReceipt: false },
  { id: 'ln-1001-e', name: 'Working lunch',          lineDescription: 'Working lunch',          expenseReport: 'rpt-1001', category: 'cat-meals',   expenseDate: '2026-03-05', amount: 62.30,  vendor: 'Tom Douglas',         description: '',                     hasReceipt: true },
  { id: 'ln-1001-f', name: 'Conference materials',   lineDescription: 'Conference materials',   expenseReport: 'rpt-1001', category: 'cat-supplies',expenseDate: '2026-03-06', amount: 237.70, vendor: 'FedEx Office',        description: 'Printed playbooks',    hasReceipt: true },

  // rpt-1002 — Software licenses ($612, Submitted)
  { id: 'ln-1002-a', name: 'JetBrains All-Products',   lineDescription: 'JetBrains All-Products',   expenseReport: 'rpt-1002', category: 'cat-software', expenseDate: '2026-05-10', amount: 489.00, vendor: 'JetBrains',  description: 'Team seat renewal',         hasReceipt: true },
  { id: 'ln-1002-b', name: 'Figma Professional seat',   lineDescription: 'Figma Professional seat',   expenseReport: 'rpt-1002', category: 'cat-software', expenseDate: '2026-05-10', amount: 123.00, vendor: 'Figma',      description: 'Additional design seat',    hasReceipt: true },

  // rpt-1003 — Build conference (Submitted, $3,475 — over $1k threshold)
  { id: 'ln-1003-a', name: 'Conference ticket',         lineDescription: 'Conference ticket',         expenseReport: 'rpt-1003', category: 'cat-training', expenseDate: '2026-05-11', amount: 2150.00, vendor: 'Microsoft Build',  description: 'Full-conference pass',   hasReceipt: true },
  { id: 'ln-1003-b', name: 'Airfare SFO',               lineDescription: 'Airfare SFO',               expenseReport: 'rpt-1003', category: 'cat-airfare',  expenseDate: '2026-05-11', amount: 412.50,  vendor: 'United',           description: '',                       hasReceipt: true },
  { id: 'ln-1003-c', name: 'Lodging 3 nights',          lineDescription: 'Lodging 3 nights',          expenseReport: 'rpt-1003', category: 'cat-lodging',  expenseDate: '2026-05-13', amount: 825.00,  vendor: 'Marriott Marquis', description: '$275 × 3',               hasReceipt: true },
  { id: 'ln-1003-d', name: 'Meals during conference',   lineDescription: 'Meals during conference',   expenseReport: 'rpt-1003', category: 'cat-meals',    expenseDate: '2026-05-12', amount: 87.68,   vendor: 'Various',          description: 'Per-diem covered meals', hasReceipt: false },

  // rpt-1004 — Team offsite (ManagerApproved, $2,188 — awaiting finance)
  { id: 'ln-1004-a', name: 'Conference room',          lineDescription: 'Conference room',          expenseReport: 'rpt-1004', category: 'cat-training', expenseDate: '2026-05-06', amount: 950.00,  vendor: 'WeWork',         description: 'Full-day private room', hasReceipt: true },
  { id: 'ln-1004-b', name: 'Team lunch',               lineDescription: 'Team lunch',               expenseReport: 'rpt-1004', category: 'cat-meals',    expenseDate: '2026-05-06', amount: 420.40,  vendor: 'Stumptown',      description: '8 people',              hasReceipt: true },
  { id: 'ln-1004-c', name: 'Whiteboard supplies',      lineDescription: 'Whiteboard supplies',      expenseReport: 'rpt-1004', category: 'cat-supplies', expenseDate: '2026-05-06', amount: 88.00,   vendor: 'Staples',        description: 'Markers, sticky notes', hasReceipt: true },
  { id: 'ln-1004-d', name: 'Group dinner',             lineDescription: 'Group dinner',             expenseReport: 'rpt-1004', category: 'cat-meals',    expenseDate: '2026-05-06', amount: 730.00,  vendor: 'Le Pigeon',      description: '8 people @ ~$91',        hasReceipt: true },

  // rpt-1005 — Supplies (Paid)
  { id: 'ln-1005-a', name: 'Standing-desk mats',       lineDescription: 'Standing-desk mats',       expenseReport: 'rpt-1005', category: 'cat-supplies', expenseDate: '2026-04-21', amount: 178.00,  vendor: 'Amazon Business', description: '4 × Imprint mats',     hasReceipt: true },
  { id: 'ln-1005-b', name: '27" monitor',              lineDescription: '27" monitor',              expenseReport: 'rpt-1005', category: 'cat-supplies', expenseDate: '2026-04-21', amount: 234.99,  vendor: 'Dell',            description: 'P2723QE',              hasReceipt: true },

  // rpt-1006 — Client dinner (Rejected)
  { id: 'ln-1006-a', name: 'Client dinner',            lineDescription: 'Client dinner',            expenseReport: 'rpt-1006', category: 'cat-meals',   expenseDate: '2026-05-02', amount: 387.50,  vendor: 'Aurora',          description: '4 people, no itemized receipt', hasReceipt: false },
];

// Hand-curated realistic seed data. Re-running `npm run prototype:seed` will overwrite this file.
import type { ExpenseCategory } from '@/types/domain-models';

export const mockExpenseCategorys: ExpenseCategory[] = [
  { id: 'cat-airfare',  name: 'Travel - Airfare',          categoryName: 'Travel - Airfare',          active: true, glCode: '6010' },
  { id: 'cat-lodging',  name: 'Travel - Lodging',          categoryName: 'Travel - Lodging',          perLineLimit: 400, active: true, glCode: '6020' },
  { id: 'cat-ground',   name: 'Travel - Ground Transport', categoryName: 'Travel - Ground Transport', perLineLimit: 150, active: true, glCode: '6030' },
  { id: 'cat-meals',    name: 'Meals',                     categoryName: 'Meals',                     perLineLimit: 75,  active: true, glCode: '6040' },
  { id: 'cat-supplies', name: 'Office Supplies',           categoryName: 'Office Supplies',           perLineLimit: 250, active: true, glCode: '6100' },
  { id: 'cat-software', name: 'Software / Subscriptions',  categoryName: 'Software / Subscriptions',  active: true, glCode: '6200' },
  { id: 'cat-training', name: 'Training & Conferences',    categoryName: 'Training & Conferences',    active: true, glCode: '6300' },
  { id: 'cat-other',    name: 'Other',                     categoryName: 'Other',                     perLineLimit: 100, active: true, glCode: '6900' },
];

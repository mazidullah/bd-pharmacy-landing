export const GITHUB_URL = 'https://github.com/mazidullah/bd-pharmacy-release';
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const DOWNLOAD_URL = `${GITHUB_URL}/releases/latest`;
export const APP_VERSION = '1.0.0';

export type Shot = {
  slug: string;
  title: string;
  blurb: string;
};

export const SCREENSHOTS: readonly Shot[] = [
  {
    slug: 'dashboard',
    title: 'Dashboard',
    blurb: 'Daily sales, dues, purchases, profit and cash flow at a glance, with trends and top-selling medicines.',
  },
  {
    slug: 'pos',
    title: 'New Sale (POS)',
    blurb: 'Keyboard-first billing with FEFO batch picks, discounts, hold & resume and instant thermal receipt printing.',
  },
  {
    slug: 'sales',
    title: 'Sales & Invoices',
    blurb: 'Search invoices, collect customer dues, reprint receipts and keep every sale on record.',
  },
  {
    slug: 'returns',
    title: 'Sales Returns',
    blurb: 'Return items against an invoice or for a walk-in customer while stock goes back to the original batch.',
  },
  {
    slug: 'purchases',
    title: 'Purchases & GRN',
    blurb: 'Receive goods into batches, track supplier dues and generate draft purchase orders for short stock.',
  },
  {
    slug: 'expiry',
    title: 'Expiry Claims',
    blurb: 'Claim near-expiry stock from suppliers and settle it by credit note, cash refund or replacement.',
  },
  {
    slug: 'stock',
    title: 'Stock',
    blurb: 'Batch-level stock with rack, expiry and valuation views, plus adjustments that keep a full audit trail.',
  },
  {
    slug: 'alerts',
    title: 'Alerts & Reorder',
    blurb: 'Short-item and near-expiry alerts so shelves never run empty and stock never expires silently.',
  },
  {
    slug: 'masters',
    title: 'Masters',
    blurb: 'Customers, suppliers, companies, generics, medicine types and a 23,900+ medicine catalog.',
  },
  {
    slug: 'employees',
    title: 'Employees',
    blurb: 'Staff profiles, attendance, advances, leave and salary payouts that post straight to payroll.',
  },
  {
    slug: 'finance',
    title: 'Finance',
    blurb: 'Record expenses and owner withdrawals and see how they shape your bottom line.',
  },
  {
    slug: 'audit',
    title: 'Audit Log',
    blurb: 'An immutable trail of logins, overrides, voids, refunds, stock changes and restores.',
  },
  {
    slug: 'settings',
    title: 'Settings & Backup',
    blurb: 'Store profile, receipt layout, staff accounts, automatic backups and CSV / XLSX / PDF exports.',
  },
  {
    slug: 'login',
    title: 'Secure Sign-in',
    blurb: 'Role-based staff accounts protect billing overrides, voids, settings and backups.',
  },
];

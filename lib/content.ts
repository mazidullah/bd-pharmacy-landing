import { SCREENSHOT_SLUGS, type ShotSlug } from './site';

export type Locale = 'en' | 'bn';

export type FeatureIconKey = 'keyboard' | 'calendar' | 'truck' | 'bell' | 'box' | 'users' | 'chart' | 'shield';

export type ShotContent = {
  slug: ShotSlug;
  title: string;
  blurb: string;
};

export type SiteContent = {
  locale: Locale;
  /** Link in the header that switches to the other language. */
  switchLabel: string;
  switchHref: string;
  switchAria: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
  };
  header: {
    homeAria: string;
    brandSub: string;
    navAria: string;
    nav: { href: string; label: string }[];
    githubAria: string;
    githubTitle: string;
    download: string;
  };
  hero: {
    pill: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    lede: string;
    download: string;
    github: string;
    meta: string[];
    shotTitle: string;
    shotAlt: string;
    chipA: { title: string; text: string };
    chipB: { title: string; text: string };
  };
  statsAria: string;
  stats: { value: string; label: string }[];
  features: {
    eyebrow: string;
    title: string;
    lede: string;
    items: { icon: FeatureIconKey; title: string; body: string }[];
  };
  screenshots: {
    eyebrow: string;
    title: string;
    lede: string;
    regionAria: string;
    prevLabel: string;
    nextLabel: string;
    tabsAria: string;
    barPrefix: string;
    /** Alt text template; `{title}` is replaced with the shot title. */
    altTemplate: string;
    shots: ShotContent[];
  };
  modules: {
    eyebrow: string;
    title: string;
    lede: string;
    items: { name: string; text: string }[];
  };
  download: {
    eyebrow: string;
    title: string;
    lede: string;
    points: string[];
    badge: string;
    cardTitle: string;
    cardText: string;
    button: string;
    allReleases: string;
    github: string;
    noteBefore: string;
    noteStrong: string;
    noteAfter: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lede: string;
    formAria: string;
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      successTitle: string;
      successBody: string;
      errorTitle: string;
      error: string;
      validation: string;
      note: string;
      notConfigured: string;
    };
    developer: {
      eyebrow: string;
      nameLabel: string;
      phoneLabel: string;
      role: string;
      call: string;
      whatsapp: string;
      availability: string;
    };
  };
  footer: {
    brandText: string;
    product: string;
    productLinks: { href: string; label: string }[];
    links: string;
    githubRepo: string;
    githubReleases: string;
    faq: string;
    contact: string;
    /** `{year}` is replaced with the current year. */
    copyright: string;
    builtWith: string;
  };
};

const EN: SiteContent = {
  locale: 'en',
  switchLabel: 'বাংলা',
  switchHref: '/bn/',
  switchAria: 'Read this page in Bengali',
  meta: {
    title: 'BD Pharmacy — Offline-first pharmacy management for Windows',
    description:
      'Billing, batch and expiry tracking, supplier ledgers, stock alerts, staff payroll, finance, audit trail and backups in one offline desktop app for your pharmacy. Free download from GitHub Releases.',
    keywords: [
      'BD Pharmacy',
      'pharmacy management software',
      'offline pharmacy software',
      'POS billing',
      'batch expiry tracking',
      'Windows pharmacy app',
      'Bangladesh pharmacy software',
    ],
    ogAlt: 'BD Pharmacy dashboard',
  },
  header: {
    homeAria: 'BD Pharmacy home',
    brandSub: 'Pharmacy management',
    navAria: 'Primary',
    nav: [
      { href: '#features', label: 'Features' },
      { href: '#screenshots', label: 'Screenshots' },
      { href: '#modules', label: 'Modules' },
      { href: '#download', label: 'Download' },
      { href: '#faq', label: 'FAQ' },
      { href: '#contact', label: 'Contact' },
    ],
    githubAria: 'BD Pharmacy on GitHub',
    githubTitle: 'View on GitHub',
    download: 'Download',
  },
  hero: {
    pill: 'Offline-first pharmacy management for Windows',
    titleBefore: 'Run your ',
    titleHighlight: 'whole pharmacy',
    titleAfter: ' from one screen.',
    lede: 'BD Pharmacy brings billing, batch & expiry tracking, supplier ledgers, stock alerts, staff payroll, finance and backups into one fast desktop app — installed on your PC and fully offline.',
    download: 'Download for Windows',
    github: 'View on GitHub',
    meta: ['Free download', 'Windows 10 / 11 (64-bit)', 'Works without internet'],
    shotTitle: 'BD Pharmacy — Dashboard',
    shotAlt: "BD Pharmacy dashboard showing today's sales, profit, a twelve-day sales chart and top medicines",
    chipA: { title: 'FEFO batch picks', text: 'Earliest expiry sold first' },
    chipB: { title: 'Private & offline', text: 'Data stays on your PC' },
  },
  statsAria: 'BD Pharmacy at a glance',
  stats: [
    { value: '23,900+', label: 'medicines in the built-in catalog' },
    { value: '13', label: 'connected modules in one install' },
    { value: '100%', label: 'offline — data stays on your PC' },
    { value: '৳', label: 'Taka-ready, or any currency symbol' },
  ],
  features: {
    eyebrow: 'Why BD Pharmacy',
    title: 'Built for the counter, not the back office.',
    lede: 'Every screen is designed for the pace of a busy pharmacy — fast billing, strict batch control and numbers you can trust.',
    items: [
      {
        icon: 'keyboard',
        title: 'Keyboard-first POS',
        body: 'Search or scan a medicine, press Enter and the earliest-expiring batch is added for you. Line discounts, hold & resume and thermal receipts keep the queue moving.',
      },
      {
        icon: 'calendar',
        title: 'Batch & expiry control',
        body: 'Every unit is tracked by batch, rack and expiry date. Near-expiry batches are flagged at billing, and returns always go back to the original batch.',
      },
      {
        icon: 'truck',
        title: 'Supplier GRN & ledgers',
        body: 'Goods-received notes create or top up batches and update supplier dues on the spot. Payments, purchase history and draft purchase orders live in one place.',
      },
      {
        icon: 'bell',
        title: 'Alerts & reorder',
        body: 'Short items and near-expiry stock surface on the dashboard before they become a problem — with draft purchase orders ready to send to suppliers.',
      },
      {
        icon: 'box',
        title: 'Stock you can trust',
        body: 'Filter by company, generic, rack, batch or expiry window. See valuation at cost and MRP, and adjust stock with a reason that is written to the audit log.',
      },
      {
        icon: 'users',
        title: 'Staff & payroll',
        body: 'Employee profiles, attendance and shifts, advances, leave approvals and salary payouts that post straight to payroll expenses.',
      },
      {
        icon: 'chart',
        title: 'Finance & real profit',
        body: 'Sales, dues, purchases, returns, COGS, expenses and owner drawings combine into a daily dashboard with trends and top-selling medicines.',
      },
      {
        icon: 'shield',
        title: 'Audit trail & backups',
        body: 'An append-only log records every login, override, void, refund and restore. Automatic backups and CSV, XLSX and PDF exports keep you covered.',
      },
    ],
  },
  screenshots: {
    eyebrow: 'Screenshots',
    title: 'See it in action.',
    lede: 'Real screens from the desktop app, filled with a demo shop. Pick any screen below, or use the arrows on either side of the picture to flip through them one by one.',
    regionAria: 'Screenshot viewer',
    prevLabel: 'Previous screenshot',
    nextLabel: 'Next screenshot',
    tabsAria: 'App screens',
    barPrefix: 'BD Pharmacy — ',
    altTemplate: '{title} screen in BD Pharmacy',
    shots: [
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
    ],
  },
  modules: {
    eyebrow: "What's inside",
    title: 'Thirteen modules. One install.',
    lede: 'No add-ons or subscriptions — every part of the shop is included and works on the same local database.',
    items: [
      { name: 'Dashboard', text: 'Daily KPIs, profit, cash flow and top medicines in one view.' },
      { name: 'New Sale (POS)', text: 'FEFO batch selection, discounts, partial payment, held bills and receipts.' },
      { name: 'Sales & Invoices', text: 'Invoice search, due collection, void with audit and receipt reprint.' },
      { name: 'Sales Returns', text: 'Invoice-linked and walk-in returns with stock restored to the original batch.' },
      { name: 'Purchases & GRN', text: 'Goods receipts that create batches, plus supplier dues and payments.' },
      { name: 'Expiry Claims', text: 'Near-expiry claims settled by credit note, cash refund or replacement stock.' },
      { name: 'Stock', text: 'Batch, rack and expiry views with cost / MRP valuation and adjustments.' },
      { name: 'Alerts & Reorder', text: 'Short items and near-expiry warnings, with draft purchase orders.' },
      { name: 'Masters', text: 'Customers, suppliers, companies, generics, types and medicines.' },
      { name: 'Employees', text: 'Profiles, attendance, advances, leave and salary payouts.' },
      { name: 'Finance', text: 'Expenses, owner withdrawals and employee advances.' },
      { name: 'Audit Log', text: 'Immutable record of logins, overrides, voids, refunds and adjustments.' },
      { name: 'Settings & Backup', text: 'Store profile, receipts, staff accounts, backups and data exports.' },
    ],
  },
  download: {
    eyebrow: 'Download',
    title: 'Get BD Pharmacy for Windows.',
    lede: 'Install it on the shop computer and start billing the same day. Everything runs locally, so a dropped connection never stops a sale.',
    points: [
      'Windows 10 / 11 (64-bit) installer',
      'Runs fully offline — no internet needed',
      'Your shop data stays on your computer',
      'New versions install automatically from GitHub Releases',
    ],
    badge: 'Latest release',
    cardTitle: 'BD Pharmacy for Windows',
    cardText: 'Download the newest installer from GitHub Releases.',
    button: 'Download installer',
    allReleases: 'All releases',
    github: 'Project on GitHub',
    noteBefore: 'Downloads are hosted on GitHub Releases. Choose the latest ',
    noteStrong: 'BD Pharmacy Setup',
    noteAfter: ' (.exe) file.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered.',
    items: [
      {
        q: 'Does BD Pharmacy need an internet connection?',
        a: 'No. Billing, stock, payroll, finance and reports all run locally on your computer with a built-in SQLite database. You only need internet to download the installer or a new release.',
      },
      {
        q: 'How do I install it?',
        a: 'Click the Download button, grab the latest BD Pharmacy setup file from GitHub Releases and run it. The installer lets you choose the installation folder and creates a desktop shortcut. On first launch, a short setup wizard creates your shop profile and admin login.',
      },
      {
        q: 'Where is my data stored, and how do I back it up?',
        a: 'Everything is saved locally on your PC. Settings & Backup lets you take manual backups, turn on automatic backups at a fixed interval, and restore with integrity checks. You can also export data as CSV, XLSX and PDF.',
      },
      {
        q: 'Can I use Bangladeshi Taka on invoices and receipts?',
        a: 'Yes. The currency symbol, tax, invoice prefix and receipt footer are editable under Settings & receipt, so your invoices and thermal receipts can show amounts in Taka or any other currency you choose.',
      },
      {
        q: 'What happens when a new version is released?',
        a: 'New versions are published on GitHub Releases. The installed Windows app checks for them automatically shortly after it starts and every 6 hours, and downloads them in the background. Choose Restart & install (from the bar at the top or Settings → Updates), or let the update install the next time you close the app. Your existing shop data stays on your computer between updates.',
      },
      {
        q: 'Who can see sensitive actions like voids and price overrides?',
        a: 'Every login, override, void, refund, stock adjustment and restore is written to the append-only Audit Log. Staff accounts with their own roles and PINs are managed from Settings.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact us',
    title: 'Questions, feedback or a custom setup?',
    lede: 'Send a message and the developer will get back to you. For a quick answer, call or message on WhatsApp.',
    formAria: 'Contact form',
    form: {
      name: 'Your name',
      namePlaceholder: 'e.g. Rahim Uddin',
      phone: 'Mobile number',
      phonePlaceholder: '01XXXXXXXXX',
      email: 'Email (optional)',
      emailPlaceholder: 'you@example.com',
      message: 'Message',
      messagePlaceholder: 'Tell us about your pharmacy or ask a question…',
      submit: 'Send message',
      sending: 'Sending…',
      successTitle: 'Message sent',
      successBody: 'Thanks for reaching out. We will contact you soon.',
      errorTitle: 'Message not sent',
      error: 'Could not send your message. Please try again, or call or WhatsApp us instead.',
      validation: 'Please fill in your name, mobile number and message.',
      note: 'Your message is stored securely and only the developer can read it.',
      notConfigured: 'Online messaging is not set up yet. Please call or WhatsApp us instead.',
    },
    developer: {
      eyebrow: 'Developer',
      nameLabel: 'Developer',
      phoneLabel: 'Mobile',
      role: 'Developer, BD Pharmacy',
      call: 'Call now',
      whatsapp: 'WhatsApp',
      availability: 'Available for support, customisation and new feature requests.',
    },
  },
  footer: {
    brandText:
      'Offline-first pharmacy management for Windows — billing, stock, expiry, staff, finance and backups in one desktop app.',
    product: 'Product',
    productLinks: [
      { href: '#features', label: 'Features' },
      { href: '#screenshots', label: 'Screenshots' },
      { href: '#modules', label: 'Modules' },
      { href: '#download', label: 'Download' },
      { href: '#contact', label: 'Contact' },
    ],
    links: 'Links',
    githubRepo: 'GitHub repository',
    githubReleases: 'GitHub Releases',
    faq: 'FAQ',
    contact: 'Contact us',
    copyright: '© {year} BD Pharmacy.',
    builtWith: 'Built with Electron, React, TypeScript & SQLite.',
  },
};

const BN: SiteContent = {
  locale: 'bn',
  switchLabel: 'English',
  switchHref: '/',
  switchAria: 'ইংরেজিতে দেখুন',
  meta: {
    title: 'BD Pharmacy — Windows-এর জন্য অফলাইন ফার্মেসি ম্যানেজমেন্ট',
    description:
      'বিলিং, ব্যাচ ও মেয়াদ ট্র্যাকিং, সাপ্লায়ার লেজার, স্টক অ্যালার্ট, কর্মীদের বেতন, হিসাব, অডিট লগ আর ব্যাকআপ — সব এক অফলাইন ডেস্কটপ অ্যাপে। GitHub Releases থেকে বিনামূল্যে ডাউনলোড করুন।',
    keywords: [
      'BD Pharmacy',
      'ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার',
      'অফলাইন ফার্মেসি সফটওয়্যার',
      'ফার্মেসি বিলিং',
      'POS বিলিং',
      'ব্যাচ ও মেয়াদ ট্র্যাকিং',
      'Windows ফার্মেসি অ্যাপ',
      'বাংলাদেশ ফার্মেসি সফটওয়্যার',
    ],
    ogAlt: 'BD Pharmacy ড্যাশবোর্ড',
  },
  header: {
    homeAria: 'BD Pharmacy হোম',
    brandSub: 'ফার্মেসি ম্যানেজমেন্ট',
    navAria: 'প্রধান মেনু',
    nav: [
      { href: '#features', label: 'ফিচার' },
      { href: '#screenshots', label: 'স্ক্রিনশট' },
      { href: '#modules', label: 'মডিউল' },
      { href: '#download', label: 'ডাউনলোড' },
      { href: '#faq', label: 'প্রশ্নোত্তর' },
      { href: '#contact', label: 'যোগাযোগ' },
    ],
    githubAria: 'GitHub-এ BD Pharmacy',
    githubTitle: 'GitHub-এ দেখুন',
    download: 'ডাউনলোড',
  },
  hero: {
    pill: 'Windows-এর জন্য অফলাইন-ফার্স্ট ফার্মেসি ম্যানেজমেন্ট',
    titleBefore: 'এক স্ক্রিনেই ',
    titleHighlight: 'পুরো ফার্মেসি',
    titleAfter: ' চালান।',
    lede: 'BD Pharmacy বিলিং, ব্যাচ ও মেয়াদ ট্র্যাকিং, সাপ্লায়ার লেজার, স্টক অ্যালার্ট, কর্মীদের বেতন, হিসাব আর ব্যাকআপ — সবকিছু এক দ্রুতগতির ডেস্কটপ অ্যাপে এনে দেয়, যা আপনার পিসিতে ইনস্টল হয় ও সম্পূর্ণ অফলাইনে চলে।',
    download: 'Windows-এর জন্য ডাউনলোড',
    github: 'GitHub-এ দেখুন',
    meta: ['ফ্রি ডাউনলোড', 'Windows 10 / 11 (64-bit)', 'ইন্টারনেট ছাড়াই চলে'],
    shotTitle: 'BD Pharmacy — ড্যাশবোর্ড',
    shotAlt: 'BD Pharmacy ড্যাশবোর্ডে আজকের বিক্রি, লাভ, বারো দিনের বিক্রির চার্ট আর বেশি বিক্রি হওয়া ওষুধ দেখা যাচ্ছে',
    chipA: { title: 'FEFO ব্যাচ বাছাই', text: 'আগে যার মেয়াদ শেষ, সেটাই আগে বিক্রি' },
    chipB: { title: 'সম্পূর্ণ ব্যক্তিগত ও অফলাইন', text: 'তথ্য থাকে আপনার পিসিতেই' },
  },
  statsAria: 'এক নজরে BD Pharmacy',
  stats: [
    { value: '23,900+', label: 'বিল্ট-ইন ক্যাটালগে ওষুধ' },
    { value: '13', label: 'এক ইনস্টলেই যুক্ত মডিউল' },
    { value: '100%', label: 'অফলাইন — তথ্য থাকে আপনার পিসিতে' },
    { value: '৳', label: 'টাকার জন্য প্রস্তুত, বা যেকোনো মুদ্রা চিহ্ন' },
  ],
  features: {
    eyebrow: 'কেন BD Pharmacy',
    title: 'কাউন্টারের জন্য বানানো, ব্যাক অফিসের জন্য নয়।',
    lede: 'ব্যস্ত ফার্মেসির গতি মাথায় রেখে প্রতিটি স্ক্রিন সাজানো — দ্রুত বিলিং, কঠোর ব্যাচ নিয়ন্ত্রণ আর যে হিসাবে ভরসা করা যায়।',
    items: [
      {
        icon: 'keyboard',
        title: 'কীবোর্ড-ফার্স্ট POS',
        body: 'ওষুধের নাম লিখে বা স্ক্যান করে Enter চাপলেই সবচেয়ে আগে মেয়াদ শেষ হওয়া ব্যাচটি যোগ হয়ে যাবে। লাইনভিত্তিক ডিসকাউন্ট, বিল Hold করে পরে আবার চালু করার সুবিধা আর থার্মাল রসিদ — সব মিলিয়ে লাইন এগিয়ে চলবে।',
      },
      {
        icon: 'calendar',
        title: 'ব্যাচ ও মেয়াদের নিয়ন্ত্রণ',
        body: 'প্রতিটি ইউনিট ব্যাচ, র্যাক আর মেয়াদের তারিখ অনুযায়ী হিসাবভুক্ত থাকে। বিল করার সময় কাছাকাছি মেয়াদ শেষ হওয়া ব্যাচে সতর্কতা আসে, আর রিটার্ন করা ওষুধ সবসময় আগের ব্যাচেই ফিরে যায়।',
      },
      {
        icon: 'truck',
        title: 'সাপ্লায়ার GRN ও লেজার',
        body: 'GRN (মাল বুঝে নেওয়ার হিসাব) নতুন ব্যাচ তৈরি বা পুরনো ব্যাচে যোগ করে আর সঙ্গে সঙ্গে সাপ্লায়ারের বাকি আপডেট করে। পেমেন্ট, কেনাকাটার ইতিহাস আর খসড়া পারচেজ অর্ডার — সব এক জায়গায়।',
      },
      {
        icon: 'bell',
        title: 'অ্যালার্ট ও রি-অর্ডার',
        body: 'স্টক কমে গেলে বা মেয়াদ ঘনিয়ে এলে ড্যাশবোর্ডেই সতর্কতা দেখাবে — সমস্যা হওয়ার আগেই। সাপ্লায়ারের কাছে পাঠানোর মতো খসড়া পারচেজ অর্ডারও তৈরি থাকবে।',
      },
      {
        icon: 'box',
        title: 'নির্ভরযোগ্য স্টক হিসাব',
        body: 'কোম্পানি, জেনেরিক, র্যাক, ব্যাচ বা মেয়াদের সীমা ধরে ফিল্টার করুন। ক্রয়মূল্য ও MRP-তে স্টকের মূল্য দেখুন, আর কারণ লিখে স্টক সমন্বয় করুন — প্রতিটি সমন্বয় অডিট লগে লেখা থাকবে।',
      },
      {
        icon: 'users',
        title: 'কর্মী ও বেতন',
        body: 'কর্মীর প্রোফাইল, উপস্থিতি ও শিফট, অগ্রিম, ছুটির অনুমোদন আর বেতন পরিশোধ — যা সরাসরি বেতন খরচের হিসাবে যোগ হয়ে যায়।',
      },
      {
        icon: 'chart',
        title: 'হিসাব ও প্রকৃত লাভ',
        body: 'বিক্রি, বাকি, কেনাকাটা, রিটার্ন, বিক্রীত পণ্যের মূল্য (COGS), খরচ আর মালিকের উত্তোলন মিলিয়ে দৈনিক ড্যাশবোর্ড — সঙ্গে ট্রেন্ড আর সবচেয়ে বেশি বিক্রি হওয়া ওষুধ।',
      },
      {
        icon: 'shield',
        title: 'অডিট ট্রেইল ও ব্যাকআপ',
        body: 'শুধু যোগ করা যায় এমন লগে প্রতিটি লগইন, ওভাররাইড, বিল বাতিল, রিফান্ড আর রিস্টোর লেখা থাকে। স্বয়ংক্রিয় ব্যাকআপ আর CSV, XLSX ও PDF এক্সপোর্ট আপনার তথ্য সুরক্ষিত রাখে।',
      },
    ],
  },
  screenshots: {
    eyebrow: 'স্ক্রিনশট',
    title: 'চলন্ত অবস্থায় দেখুন।',
    lede: 'ডেস্কটপ অ্যাপের আসল স্ক্রিন, ডেমো দোকানের তথ্য দিয়ে ভরা। নিচের যেকোনো স্ক্রিনে ক্লিক করে কাছ থেকে দেখুন, অথবা ছবির দুই পাশের তীর চেপে একের পর এক ছবি দেখুন।',
    regionAria: 'স্ক্রিনশট ভিউয়ার',
    prevLabel: 'আগের স্ক্রিনশট',
    nextLabel: 'পরের স্ক্রিনশট',
    tabsAria: 'অ্যাপের স্ক্রিনগুলো',
    barPrefix: 'BD Pharmacy — ',
    altTemplate: 'BD Pharmacy-র {title} স্ক্রিন',
    shots: [
      {
        slug: 'dashboard',
        title: 'ড্যাশবোর্ড',
        blurb: 'দৈনিক বিক্রি, বাকি, কেনাকাটা, লাভ আর নগদ প্রবাহ এক নজরে — সঙ্গে ট্রেন্ড ও বেশি বিক্রি হওয়া ওষুধ।',
      },
      {
        slug: 'pos',
        title: 'নতুন বিক্রি (POS)',
        blurb: 'কীবোর্ড-ফার্স্ট বিলিং: FEFO ব্যাচ বাছাই, ডিসকাউন্ট, Hold ও Resume আর সঙ্গে সঙ্গে থার্মাল রসিদ প্রিন্ট।',
      },
      {
        slug: 'sales',
        title: 'বিক্রি ও ইনভয়েস',
        blurb: 'ইনভয়েস খুঁজুন, গ্রাহকের বাকি আদায় করুন, রসিদ আবার প্রিন্ট করুন আর প্রতিটি বিক্রি হিসাবে রাখুন।',
      },
      {
        slug: 'returns',
        title: 'বিক্রি ফেরত',
        blurb: 'ইনভয়েসের বিপরীতে বা সরাসরি কাউন্টার থেকে ওষুধ ফেরত নিন, আর স্টক ফিরে যাবে আগের ব্যাচেই।',
      },
      {
        slug: 'purchases',
        title: 'কেনাকাটা ও GRN',
        blurb: 'ব্যাচে মাল বুঝে নিন, সাপ্লায়ারের বাকি হিসাব রাখুন আর স্টক কমে গেলে খসড়া পারচেজ অর্ডার বানান।',
      },
      {
        slug: 'expiry',
        title: 'মেয়াদোত্তীর্ণ ক্লেইম',
        blurb: 'কাছাকাছি মেয়াদ শেষ হওয়া স্টক সাপ্লায়ারের কাছে ক্লেইম করুন আর ক্রেডিট নোট, নগদ ফেরত বা রিপ্লেসমেন্ট দিয়ে নিষ্পত্তি করুন।',
      },
      {
        slug: 'stock',
        title: 'স্টক',
        blurb: 'র্যাক, মেয়াদ ও মূল্যসহ ব্যাচভিত্তিক স্টক, সঙ্গে প্রতিটি সমন্বয়ের পূর্ণ অডিট ট্রেইল।',
      },
      {
        slug: 'alerts',
        title: 'অ্যালার্ট ও রি-অর্ডার',
        blurb: 'স্টক কমে গেলে বা মেয়াদ ঘনিয়ে এলে সতর্কতা, যাতে তাক কখনো খালি না থাকে আর ওষুধ চুপচাপ নষ্ট না হয়।',
      },
      {
        slug: 'masters',
        title: 'মাস্টার্স',
        blurb: 'গ্রাহক, সাপ্লায়ার, কোম্পানি, জেনেরিক, ওষুধের ধরন আর ২৩,৯০০+ ওষুধের ক্যাটালগ।',
      },
      {
        slug: 'employees',
        title: 'কর্মী',
        blurb: 'কর্মীর প্রোফাইল, উপস্থিতি, অগ্রিম, ছুটি আর বেতন পরিশোধ — যা সরাসরি বেতন খরচে যোগ হয়।',
      },
      {
        slug: 'finance',
        title: 'হিসাব',
        blurb: 'খরচ আর মালিকের উত্তোলন লিখে রাখুন এবং দেখুন সেগুলো আপনার লাভকে কীভাবে বদলায়।',
      },
      {
        slug: 'audit',
        title: 'অডিট লগ',
        blurb: 'লগইন, ওভাররাইড, বিল বাতিল, রিফান্ড, স্টক পরিবর্তন আর রিস্টোরের অপরিবর্তনীয় হিসাব।',
      },
      {
        slug: 'settings',
        title: 'সেটিংস ও ব্যাকআপ',
        blurb: 'দোকানের তথ্য, রসিদের বিন্যাস, কর্মীর অ্যাকাউন্ট, স্বয়ংক্রিয় ব্যাকআপ আর CSV / XLSX / PDF এক্সপোর্ট।',
      },
      {
        slug: 'login',
        title: 'নিরাপদ সাইন-ইন',
        blurb: 'রোলভিত্তিক কর্মী অ্যাকাউন্ট বিলিং ওভাররাইড, বিল বাতিল, সেটিংস আর ব্যাকআপ সুরক্ষিত রাখে।',
      },
    ],
  },
  modules: {
    eyebrow: 'ভেতরে কী আছে',
    title: 'তেরোটি মডিউল। এক ইনস্টল।',
    lede: 'কোনো অ্যাড-অন বা সাবস্ক্রিপশন নেই — দোকানের প্রতিটি অংশ একসঙ্গে দেওয়া, আর সবই একই লোকাল ডেটাবেসে চলে।',
    items: [
      { name: 'ড্যাশবোর্ড', text: 'দৈনিক KPI, লাভ, নগদ প্রবাহ আর বেশি বিক্রি হওয়া ওষুধ এক নজরে।' },
      { name: 'নতুন বিক্রি (POS)', text: 'FEFO ব্যাচ বাছাই, ডিসকাউন্ট, আংশিক পেমেন্ট, Hold করা বিল আর রসিদ।' },
      { name: 'বিক্রি ও ইনভয়েস', text: 'ইনভয়েস খোঁজা, বাকি আদায়, অডিটসহ বিল বাতিল আর রসিদ আবার প্রিন্ট।' },
      { name: 'বিক্রি ফেরত', text: 'ইনভয়েসভিত্তিক ও সরাসরি কাউন্টারের রিটার্ন, স্টক আগের ব্যাচে ফিরে যায়।' },
      { name: 'কেনাকাটা ও GRN', text: 'মাল বুঝে নিয়ে ব্যাচ তৈরি, সঙ্গে সাপ্লায়ারের বাকি ও পেমেন্ট।' },
      { name: 'মেয়াদোত্তীর্ণ ক্লেইম', text: 'কাছাকাছি মেয়াদ শেষ হওয়া স্টকের ক্লেইম — ক্রেডিট নোট, নগদ ফেরত বা রিপ্লেসমেন্টে নিষ্পত্তি।' },
      { name: 'স্টক', text: 'ব্যাচ, র্যাক ও মেয়াদের ভিউ, ক্রয়মূল্য / MRP-তে মূল্যায়ন আর সমন্বয়।' },
      { name: 'অ্যালার্ট ও রি-অর্ডার', text: 'স্টক কমে যাওয়া ও মেয়াদ ঘনিয়ে আসার সতর্কতা, সঙ্গে খসড়া পারচেজ অর্ডার।' },
      { name: 'মাস্টার্স', text: 'গ্রাহক, সাপ্লায়ার, কোম্পানি, জেনেরিক, ধরন আর ওষুধ।' },
      { name: 'কর্মী', text: 'প্রোফাইল, উপস্থিতি, অগ্রিম, ছুটি আর বেতন পরিশোধ।' },
      { name: 'হিসাব', text: 'খরচ, মালিকের উত্তোলন আর কর্মীদের অগ্রিম।' },
      { name: 'অডিট লগ', text: 'লগইন, ওভাররাইড, বিল বাতিল, রিফান্ড আর সমন্বয়ের অপরিবর্তনীয় হিসাব।' },
      { name: 'সেটিংস ও ব্যাকআপ', text: 'দোকানের তথ্য, রসিদ, কর্মীর অ্যাকাউন্ট, ব্যাকআপ আর ডেটা এক্সপোর্ট।' },
    ],
  },
  download: {
    eyebrow: 'ডাউনলোড',
    title: 'Windows-এর জন্য BD Pharmacy নিন।',
    lede: 'দোকানের কম্পিউটারে ইনস্টল করে সেদিনই বিলিং শুরু করুন। সবকিছু লোকালি চলে, তাই ইন্টারনেট বন্ধ হলেও বিক্রি থামবে না।',
    points: [
      'Windows 10 / 11 (64-bit) ইনস্টলার',
      'সম্পূর্ণ অফলাইনে চলে — ইন্টারনেট লাগে না',
      'দোকানের তথ্য থাকে আপনার কম্পিউটারেই',
      'নতুন ভার্সন GitHub Releases থেকে নিজে থেকেই আপডেট হয়',
    ],
    badge: 'সর্বশেষ রিলিজ',
    cardTitle: 'Windows-এর জন্য BD Pharmacy',
    cardText: 'GitHub Releases থেকে নতুন ইনস্টলারটি ডাউনলোড করুন।',
    button: 'ইনস্টলার ডাউনলোড',
    allReleases: 'সব রিলিজ',
    github: 'GitHub-এ প্রজেক্ট',
    noteBefore: 'ডাউনলোড GitHub Releases-এ রাখা আছে। সর্বশেষ ',
    noteStrong: 'BD Pharmacy Setup',
    noteAfter: ' (.exe) ফাইলটি বেছে নিন।',
  },
  faq: {
    eyebrow: 'প্রশ্নোত্তর',
    title: 'আপনার প্রশ্নের উত্তর।',
    items: [
      {
        q: 'BD Pharmacy চালাতে ইন্টারনেট লাগে?',
        a: 'না। বিলিং, স্টক, বেতন, হিসাব আর রিপোর্ট — সবকিছু আপনার কম্পিউটারেই বিল্ট-ইন SQLite ডেটাবেসে চলে। ইন্টারনেট দরকার শুধু ইনস্টলার বা নতুন রিলিজ ডাউনলোড করতে।',
      },
      {
        q: 'কীভাবে ইনস্টল করব?',
        a: 'ডাউনলোড বাটনে ক্লিক করে GitHub Releases থেকে সর্বশেষ BD Pharmacy সেটআপ ফাইল নিয়ে চালান। ইনস্টলারে আপনি ইনস্টলেশনের ফোল্ডার বেছে নিতে পারবেন আর ডেস্কটপ শর্টকাট তৈরি হবে। প্রথমবার চালু করলে ছোট একটি সেটআপ উইজার্ডে দোকানের তথ্য আর অ্যাডমিন লগইন তৈরি হবে।',
      },
      {
        q: 'আমার তথ্য কোথায় থাকে, আর কীভাবে ব্যাকআপ নেব?',
        a: 'সবকিছু আপনার পিসিতেই জমা থাকে। Settings & Backup থেকে হাতে ব্যাকআপ নিতে পারবেন, নির্দিষ্ট সময় পরপর স্বয়ংক্রিয় ব্যাকআপ চালু করতে পারবেন, আর যাচাইসহ রিস্টোর করতে পারবেন। CSV, XLSX ও PDF-এ ডেটা এক্সপোর্টও করা যায়।',
      },
      {
        q: 'ইনভয়েস ও রসিদে বাংলাদেশি টাকা (৳) ব্যবহার করা যাবে?',
        a: 'হ্যাঁ। মুদ্রার চিহ্ন, ট্যাক্স, ইনভয়েস প্রিফিক্স আর রসিদের ফুটার Settings & receipt থেকে বদলানো যায় — তাই টাকা বা আপনার পছন্দের যেকোনো মুদ্রায় ইনভয়েস ও থার্মাল রসিদ ছাপানো যাবে।',
      },
      {
        q: 'নতুন ভার্সন এলে কী হয়?',
        a: 'নতুন ভার্সন GitHub Releases-এ প্রকাশিত হয়। ইনস্টল করা Windows অ্যাপ চালু হওয়ার পর নিজে থেকেই আর প্রতি ৬ ঘণ্টায় নতুন ভার্সন খুঁজে ব্যাকগ্রাউন্ডে ডাউনলোড করে নেয়। উপরের বারের "Restart & install" বা Settings → Updates থেকে যেকোনো সময় "Check for updates" চাপলেই নতুন ভার্সনে চলে যাবে, অথবা অ্যাপ বন্ধ করলে আপডেট নিজে থেকেই ইনস্টল হয়ে যাবে। আপডেটের পরও আপনার দোকানের তথ্য আগের মতোই থাকে।',
      },
      {
        q: 'বিল বাতিল বা দামের ওভাররাইডের মতো সংবেদনশীল কাজ কে দেখতে পারে?',
        a: 'প্রতিটি লগইন, ওভাররাইড, বিল বাতিল, রিফান্ড, স্টক সমন্বয় আর রিস্টোর শুধু যোগ করা যায় এমন অডিট লগে লেখা থাকে। নিজস্ব রোল ও পিনসহ কর্মী অ্যাকাউন্ট Settings থেকে পরিচালনা করা যায়।',
      },
    ],
  },
  contact: {
    eyebrow: 'যোগাযোগ',
    title: 'প্রশ্ন, মতামত বা কাস্টম সেটআপ দরকার?',
    lede: 'নিচের ফর্মে বার্তা পাঠান, ডেভেলপার আপনার সাথে যোগাযোগ করবেন। দ্রুত উত্তর চাইলে সরাসরি কল বা WhatsApp করুন।',
    formAria: 'যোগাযোগ ফর্ম',
    form: {
      name: 'আপনার নাম',
      namePlaceholder: 'যেমন: রহিম উদ্দিন',
      phone: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      email: 'ইমেইল (ঐচ্ছিক)',
      emailPlaceholder: 'you@example.com',
      message: 'বার্তা',
      messagePlaceholder: 'আপনার ফার্মেসি সম্পর্কে বলুন বা প্রশ্ন লিখুন…',
      submit: 'বার্তা পাঠান',
      sending: 'পাঠানো হচ্ছে…',
      successTitle: 'বার্তা পাঠানো হয়েছে',
      successBody: 'যোগাযোগ করার জন্য ধন্যবাদ। শিগগিরই আমরা যোগাযোগ করব।',
      errorTitle: 'বার্তা পাঠানো হয়নি',
      error: 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা সরাসরি কল বা WhatsApp করুন।',
      validation: 'আপনার নাম, মোবাইল নম্বর ও বার্তা লিখুন।',
      note: 'আপনার বার্তা নিরাপদে সংরক্ষিত হয় এবং শুধু ডেভেলপার পড়তে পারেন।',
      notConfigured: 'অনলাইনে বার্তা পাঠানোর ব্যবস্থা এখনো চালু হয়নি। সরাসরি কল বা WhatsApp করুন।',
    },
    developer: {
      eyebrow: 'ডেভেলপার',
      nameLabel: 'ডেভেলপার',
      phoneLabel: 'মোবাইল',
      role: 'ডেভেলপার, BD Pharmacy',
      call: 'কল করুন',
      whatsapp: 'WhatsApp',
      availability: 'সাপোর্ট, কাস্টমাইজেশন ও নতুন ফিচারের জন্য যোগাযোগ করতে পারেন।',
    },
  },
  footer: {
    brandText:
      'Windows-এর জন্য অফলাইন-ফার্স্ট ফার্মেসি ম্যানেজমেন্ট — বিলিং, স্টক, মেয়াদ, কর্মী, হিসাব আর ব্যাকআপ এক ডেস্কটপ অ্যাপে।',
    product: 'প্রোডাক্ট',
    productLinks: [
      { href: '#features', label: 'ফিচার' },
      { href: '#screenshots', label: 'স্ক্রিনশট' },
      { href: '#modules', label: 'মডিউল' },
      { href: '#download', label: 'ডাউনলোড' },
      { href: '#contact', label: 'যোগাযোগ' },
    ],
    links: 'লিংক',
    githubRepo: 'GitHub রিপোজিটরি',
    githubReleases: 'GitHub Releases',
    faq: 'প্রশ্নোত্তর',
    contact: 'যোগাযোগ করুন',
    copyright: '© {year} BD Pharmacy।',
    builtWith: 'Electron, React, TypeScript ও SQLite দিয়ে তৈরি।',
  },
};

export const SITE_CONTENT: Record<Locale, SiteContent> = { en: EN, bn: BN };

function assertShots(content: SiteContent): void {
  const slugs = content.screenshots.shots.map((shot) => shot.slug);
  if (slugs.length !== SCREENSHOT_SLUGS.length || slugs.some((slug, i) => slug !== SCREENSHOT_SLUGS[i])) {
    throw new Error(`Screenshot list for "${content.locale}" does not match SCREENSHOT_SLUGS in lib/site.ts`);
  }
}

assertShots(EN);
assertShots(BN);

export function getContent(locale: Locale): SiteContent {
  return SITE_CONTENT[locale];
}
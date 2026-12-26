import { Project } from '../models/project.model';
export const FEATURED_PROJECTS: readonly Project[] = [
  {
    id: 'cafe-manager',
    title: 'Café Manager',
    subtitle: 'An offline Windows point of sale, maintained for a working independent café',
    overview:
      'A desktop application that brings ordering, customer credit, inventory, expenses, and reporting into one local workspace. In use at a customer café since 2024, and rebuilt in 2026 on Tauri and SQLite.',
    problem:
      'A café needs to keep serving customers when the internet is unavailable. The cashier needs a clear way to assemble orders and record payment, while the owner needs to maintain the menu and understand the business.',
    role: 'Independent product development',
    status: 'In customer use since 2024',
    context: 'Single café · Windows desktop · Local SQLite storage',
    stack: ['Angular', 'TypeScript', 'Tauri', 'Rust', 'SQLite'],
    decisions: [
      {
        title: 'Keep the order journey in one workspace',
        approach:
          'The interface brings product selection and the current order together. Separate owner and cashier views keep administration away from the main service workflow.',
        tradeoff:
          'A focused single-device workflow keeps the interface manageable, but does not provide multi-till synchronization or online ordering.',
      },
      {
        title: 'Use Angular in a native desktop host',
        approach:
          'Angular supplies the interface and state management; Tauri connects it to local storage and desktop capabilities. Orders and menu data live in SQLite on the machine.',
        tradeoff:
          'Working without a cloud service makes local backup, recovery, and Windows-specific testing part of operating the product.',
      },
      {
        title: 'Make a repeated click harmless',
        approach:
          'Saving an order, taking a payment, or moving stock runs as one database transaction in the Rust host. Each action carries its own ID, so a retry returns the first result instead of creating a second one.',
        tradeoff:
          'Business rules live in both TypeScript and Rust, so one change can need Angular, SQLite, and Rust tests.',
      },
      {
        title: 'Correct mistakes without hiding them',
        approach:
          'The owner decides how far cashiers can correct their own unpaid orders. Expenses and stock counts are never edited: a mistake is fixed with a reversing entry or a new count.',
        tradeoff:
          'A correction takes an extra step and leaves more history to read, but the owner can see what changed and why.',
      },
    ],
    outcomes: [
      'More than 10,000 orders recorded since the 2026 rebuild went live in March.',
      'One workflow for orders, payment, customer credit, and printed receipts, in Arabic and English.',
      'Owner tools for the menu, recipes, purchase costs, stock counts, expenses, and profit.',
      'Automatic backups, a checked restore, and upgrades compared table by table on copies of real café data.',
      'More than 1,600 automated tests across Angular, SQLite, and Rust.',
    ],
    reflection:
      'The first releases made the normal sale clear. Later ones worked on the exceptions: correcting a mistake, handling unpaid orders, and explaining stock changes. Next is the end of a shift, so the cashier and the owner can agree on the cash in the drawer.',
    attribution:
      'My independently developed application for an independent café. Demonstration captures use fictional data.',
    images: [
      {
        src: '/assets/projects/cafe-order.webp',
        previewSrc: '/assets/projects/cafe-order-card.webp',
        width: 1920,
        height: 1227,
        alt: 'Café point of sale in English with a product menu, a two-item cart, and buttons to place or pay the order',
        caption:
          'The ordering workspace keeps product selection, quantities, change, and payment together. The menu and prices are fictional.',
      },
      {
        src: '/assets/projects/cafe-order-ar.webp',
        width: 1920,
        height: 1227,
        alt: 'The same café order screen in Arabic, with the menu, cart, and navigation laid out right to left',
        caption:
          'The same order in Arabic. The whole layout is mirrored for right-to-left reading, not only the text.',
      },
      {
        src: '/assets/projects/cafe-profit.webp',
        width: 1920,
        height: 912,
        alt: 'Profit report that takes item costs, stock losses, and expenses away from sales, beside cash spent and stock value',
        caption:
          'The owner’s profit report shows each step from sales to operating profit, and keeps cash spent on stock separate. All figures are fictional.',
      },
      {
        src: '/assets/projects/cafe-stock-count.webp',
        width: 1920,
        height: 1232,
        alt: 'Stock count results listing expected and counted quantities, with four shortages marked in red',
        caption:
          'Count results compare expected stock with what was on the shelf and value each difference at cost. All quantities are fictional.',
      },
    ],
    evidence: [],
  },
  {
    id: 'dental-clinic-management',
    title: 'Dental Clinic Management System',
    subtitle: 'A role-aware clinic workflow from appointment scheduling to reception checkout',
    overview:
      'A bilingual application for a single clinic, connecting appointments, treatment records, and front-desk workflows. It keeps clinical and reception tasks focused on the information each role needs.',
    problem:
      'Scheduling, treatment, and payment happen at different points in a clinic visit. The interface needs to connect those steps without making reception staff work through private clinical information.',
    role: 'Independent product development',
    status: 'Actively developed',
    context: 'Single clinic · Windows / private LAN · Arabic and English',
    stack: ['Angular', 'TypeScript', 'Express', 'SQLite', 'Socket.IO'],
    decisions: [
      {
        title: 'Design around the handoff to reception',
        approach:
          'The clinical workflow and reception checkout are separate views of the same visit. Reception receives operational information for the next step, while treatment details stay in the clinical workflow.',
        tradeoff:
          'Separate role-specific views require deliberate API payloads and coordinated status updates, rather than simply hiding fields in the browser.',
      },
      {
        title: 'Treat Arabic and English as complete interfaces',
        approach:
          'The Angular interface supports both languages and right-to-left layouts, including scheduling, patient workflows, and printing. A local Express service coordinates data shared by clinic users.',
        tradeoff:
          'Each language and role adds a meaningful combination to test. Local operation also means deployment and recovery need attention alongside the interface.',
      },
    ],
    outcomes: [
      'A linked appointment, treatment, and checkout workflow for clinic staff.',
      'Role-specific screens for Admin, Dentist, and Reception, with Arabic and English interfaces.',
      'Treatment planning, visit records, account review, and local reporting in one application.',
    ],
    reflection:
      'This product is actively developed. The focus is on validating complete staff journeys and difficult handoffs before adding multi-clinic or cloud-sync scope.',
    attribution:
      'My independently developed clinic application. Demonstration captures contain fictional patients and records.',
    images: [
      {
        src: '/assets/projects/dental-appointments.webp',
        previewSrc: '/assets/projects/dental-appointments-card.webp',
        width: 1265,
        height: 712,
        alt: 'Arabic clinic schedule showing appointments for four fictional patients',
        caption:
          'The Arabic scheduling view supports the clinic’s daily appointment workflow in a right-to-left layout. All patients and appointments shown are fictional.',
      },
      {
        src: '/assets/projects/dental-chart.webp',
        width: 1265,
        height: 712,
        alt: 'English patient record with dental chart and clinical section tabs for Nour Demo',
        caption:
          'The English patient workspace groups visits, charting, treatment plans, prescriptions, and billing. This is a fictional patient record, shown before clinical findings are entered.',
      },
    ],
    evidence: [],
  },
];

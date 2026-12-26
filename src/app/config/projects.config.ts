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
    subtitle: 'One clinic visit, from the appointment to the tooth chart to the reception desk',
    overview:
      'A bilingual application for a single clinic, connecting appointments, treatment records, billing, and the front desk. It runs on the clinic’s own network, and each role sees only the information it needs.',
    problem:
      'Scheduling, treatment, and payment happen at different points in a clinic visit, often on different computers. The interface needs to connect those steps without making reception staff work through private clinical information, and without charging a patient twice.',
    role: 'Independent product development',
    status: 'Actively developed',
    context: 'Single clinic · Windows / private LAN · Arabic and English',
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Socket.IO'],
    decisions: [
      {
        title: 'Design around the handoff to reception',
        approach:
          'The clinical workflow and reception checkout are separate views of the same visit. The server builds a different response for each role, so diagnoses, visit notes, and the tooth chart are never sent to reception.',
        tradeoff:
          'Separate role-specific views require deliberate API payloads and coordinated status updates, rather than simply hiding fields in the browser.',
      },
      {
        title: 'Offer the next step, never take it',
        approach:
          'The visit form suggests planned treatments, today’s X-rays, and findings from the chart. Nothing is added or charged until the dentist presses it, and charging the same treatment on the same tooth again asks first.',
        tradeoff:
          'The dentist confirms a little more on screen, but the bill, the chart, and the plan agree when the visit is finished.',
      },
      {
        title: 'Refuse a save that would erase newer work',
        approach:
          'Each patient record carries a version. When two computers edit the same patient, the later save is refused and the current record is loaded. A payment carries its own ID, so a retry does not record it twice.',
        tradeoff:
          'A person sometimes has to repeat a small edit, which is safer in a medical record than silently losing one.',
      },
      {
        title: 'Treat Arabic and English as complete interfaces',
        approach:
          'The Angular interface supports both languages and right-to-left layouts, including scheduling, patient workflows, and printing. The Arabic uses the words Egyptian clinics use instead of literal translations.',
        tradeoff:
          'Each language and role adds a meaningful combination to test. The tooth chart also has to stay left to right inside a mirrored page.',
      },
    ],
    outcomes: [
      'A linked appointment, treatment, and checkout workflow, with live updates between the clinic’s computers.',
      'Role-specific screens for Admin, Dentist, and Reception, with Arabic and English interfaces.',
      'A dentist’s workspace with a tooth chart, gum measurements, treatment plans, prescriptions, and X-ray viewing.',
      'Billing with receipts, refunds, and corrections that add to the history instead of rewriting it, plus expenses and reports.',
      'A Windows installer with offline licensing and checked backups.',
      'Nearly 1,700 automated server, Angular, and browser tests.',
    ],
    reflection:
      'Walking through whole visits as a dentist changed the product more than adding features did. It showed treatments charged twice, a visit lost when another patient was opened, and patients who never reached the reception list. Each became a design decision with its own tests. The next step is proving it in daily use before adding multi-clinic or cloud-sync scope.',
    attribution:
      'My independently developed clinic application. Demonstration captures contain fictional patients and records.',
    images: [
      {
        src: '/assets/projects/dental-chart.webp',
        previewSrc: '/assets/projects/dental-chart-card.webp',
        width: 1560,
        height: 1050,
        alt: 'Dental chart with color-coded teeth, and tooth 26 open to show decay and a note about sensitivity to cold',
        caption:
          'The tooth chart uses color and a short code for each finding, so the meaning does not depend on color alone. This is a fictional patient record.',
      },
      {
        src: '/assets/projects/dental-visit.webp',
        width: 1560,
        height: 980,
        alt: 'New visit form with a diagnosis, two planned treatments offered as buttons, and an examination and a filling already added',
        caption:
          'The visit form offers what is still open in the treatment plan and says what remains. The patient, treatments, and prices are fictional.',
      },
      {
        src: '/assets/projects/dental-checkout.webp',
        width: 1920,
        height: 1482,
        alt: 'Reception board with one waiting patient, one upcoming patient, and one ready for checkout with 800 EGP due',
        caption:
          'The same visit as reception sees it: the amount due and the next step, with no diagnosis or chart. All patients and amounts are fictional.',
      },
      {
        src: '/assets/projects/dental-appointments.webp',
        width: 1920,
        height: 1227,
        alt: 'Arabic day schedule laid out right to left, with appointments for four dentists in hourly columns',
        caption:
          'The day schedule in Arabic, with one column for each dentist and the hours on the right. All names and appointments are fictional.',
      },
    ],
    evidence: [],
  },
  {
    id: 'captain-nasr',
    title: 'Captain Nasr',
    subtitle: 'Online coaching in Arabic, from choosing a package to the weekly check-in',
    overview:
      'A coaching product for an Egyptian fitness coach, in three parts: a public website, a client app, and a dashboard for the coach. Live since November 2026, with paying clients.',
    problem:
      'The coach was sending clients their workouts on WhatsApp every day, and clients pay by Vodafone Cash or InstaPay transfer. The product needs to sell a package, deliver the program, and keep the weekly follow-up in one place. It also has to keep working in a gym with a weak signal.',
    role: 'Independent product development',
    status: 'Live with paying clients',
    context: 'One fitness coach · Web and phone browser · Arabic, right to left',
    stack: [
      'Next.js',
      'React Native',
      'Expo',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
    ],
    decisions: [
      {
        title: 'Fit the way clients already pay',
        approach:
          'The client transfers the price, then uploads the receipt. When the coach approves it, a ready-made program opens by itself. A rejected receipt comes back with the reason, and the client can send another one for the same package.',
        tradeoff:
          'Clients keep a payment method they know, but every payment waits for the coach to look at it.',
      },
      {
        title: 'Keep the workout going without a signal',
        approach:
          'Logged sets are kept on the phone, and a finished workout uploads when the connection returns. Each workout carries its own ID, so a retry does not save it twice.',
        tradeoff:
          'The browser version downloads all of its screens on the first visit, because a screen fetched later would be missing without a signal.',
      },
      {
        title: 'Let the database enforce the rules',
        approach:
          'Row-level security in PostgreSQL opens programs and meal plans only during a paid subscription. The price of an order always comes from the database, so an edited request cannot change what a client owes.',
        tradeoff:
          'These rules live in SQL, away from the interface code, so they need their own suite of about 500 database tests.',
      },
      {
        title: 'Write the client app once',
        approach:
          'The client app is one React Native codebase, built with Expo. Clients use it in the phone browser and can add it to the home screen. The same code also builds as an Android app.',
        tradeoff:
          'The browser version has no push notifications, so clients get each notice by email instead.',
      },
    ],
    outcomes: [
      'Live since November 2026, selling ready-made programs and online coaching to paying clients.',
      'A workout player with set logging, last session’s numbers, exercise swaps, a rest timer, and a summary at the end.',
      'Meal plans with equal-calorie swaps, and weekly check-ins with progress charts and the coach’s replies.',
      'A dashboard for payments, clients, packages, programs, and meal plans that also works on the coach’s phone.',
      'A public website with a calorie calculator that sends interested visitors to the coach.',
      'More than 800 automated unit, database, and browser tests, run on every pull request.',
    ],
    reflection:
      'Using the app as a trainee, one step at a time, found problems the tests had missed. Losing the signal could turn the screen black, and a list that failed to load looked like an empty one. Both are fixed. Next is helping new clients get from payment to their first workout.',
    attribution:
      'My independently developed application for the Captain Nasr coaching brand. The website and the client app are in Arabic. Demonstration captures use fictional clients.',
    images: [
      {
        src: '/assets/projects/nasr-app.webp',
        previewSrc: '/assets/projects/nasr-app-card.webp',
        width: 1920,
        height: 1266,
        alt: 'Three phone screens in Arabic: a workout with a rest timer, a meal plan with food swaps, and weight and waist charts',
        caption:
          'The client app: logging sets during a workout, swapping a food for the same calories, and following progress. The client and all figures are fictional.',
      },
      {
        src: '/assets/projects/nasr-payments.webp',
        width: 1920,
        height: 720,
        alt: 'Payments waiting for review, with two receipts and buttons to approve or reject each one',
        caption:
          'The coach checks each receipt against the package price, then approves it or rejects it with a reason. The clients and receipts are fictional.',
      },
      {
        src: '/assets/projects/nasr-client.webp',
        width: 1920,
        height: 1265,
        alt: 'A client’s page with a falling weight chart and six weekly check-ins, one of them waiting for a reply',
        caption:
          'A client’s page keeps the weight chart, the weekly check-ins, and the coach’s replies together. This is a fictional client.',
      },
      {
        src: '/assets/projects/nasr-program.webp',
        width: 1920,
        height: 1265,
        alt: 'Program builder with two workout days side by side, listing exercises with sets, reps, rest, and weight increases',
        caption:
          'The program builder sets the sets, reps, rest, and weight increase for each exercise. Clients who buy the package get a copy.',
      },
    ],
    evidence: [
      { label: 'Visit the live website (in Arabic)', url: 'https://captainnasr.abdelmomen.dev' },
    ],
  },
];

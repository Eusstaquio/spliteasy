# SplitEasy

**SplitEasy** is a web app for splitting shared expenses with friends, flatmates or travel companions. You create a group, record who paid for what, and the app tells you how much each person owes, with no spreadsheets or manual math.

> Status: ✅ version 1 working locally. Next up: phase 2 of the roadmap.

---

## 🎯 Goal

Whenever several people share expenses (a dinner, a trip, the rent), the same question comes up: *"who owes how much to whom?"*. SplitEasy answers that question in the simplest way possible:

1. **No sign-up**: there is no need to create an account. A group is accessible through its link.
2. **Quick to use**: adding an expense should take less than 10 seconds.
3. **Clear**: each person's balance is visible at all times.

SplitEasy is an app I had in mind and wanted to build myself. My plan was to make something easy to use that I could share with my friends and use with them. It is open source, and I want it to be functional enough for other people to use too.

---

## ✅ Phase 1: core (done)

The first phase (v1) is deliberately small: the minimum for the app to be genuinely useful.

- [x] **Create a group** with a name and a list of participants.
- [x] **Add expenses** with a description, an amount and who paid. The expense is split **equally** among all the participants in the group.
- [x] **View the list of expenses** in the group.
- [x] **View the balances**: how much each person has paid, what their share is and, therefore, how much they owe or are owed.

Example: Alice, Bob and Carol go out for dinner. Alice pays €30. Each person's share is €10, so Bob and Carol owe Alice €10 each.

## 🗺️ Roadmap

The destination is an expense splitter that covers everything a group needs, from the first dinner to the final settlement, and that keeps working when people are offline or editing at the same time. Phase 1 is done. Everything below is planned and not built yet.

### Phase 2: complete expenses
- Edit and delete expenses.
- Expense date, notes and **categories** (food, transport, accommodation…).
- Choose **which participants** are included in each expense.
- **Unequal splits**: by shares, by percentage or by exact amount, with a default split per group.
- **Search** expenses and group them by date.
- Edit a group: name, information and participants.

### Phase 3: settling up and managing groups
- Record **reimbursements** (the payments made to settle debts) and shared income.
- Suggest **who pays whom** to settle the group with few transfers, and mark a suggestion as paid.
- Indicate **"who I am"** when opening a group, and see my total balance across groups.
- Share a group by link or QR code.
- Recent, **favorite** and archived groups, instead of a home page that lists every group.
- Group activity log.
- Delete a group, with a period in which it can be restored.

### Phase 4: currencies, recurring expenses and statistics
- Expenses in a **different currency** from the group's, with an exchange rate entered by hand.
- **Recurring expenses**: daily, weekly, monthly or yearly.
- **Statistics and charts**: spending over time, by category and by participant.
- **Attach images** (receipts, invoices), stored on the local disk.
- **Export** a group to CSV and JSON.

### Phase 5: app experience
- Installable app (**PWA**).
- **Translations** into several languages.
- Dark theme.
- End-to-end tests in a real browser for the main flows.

### Phase 6: offline and real-time collaboration
- **Offline use with sync**: create, edit and delete expenses with no connection. Changes are saved on the device and merged when it reconnects.
- **Live collaboration with history and undo**: changes appear in every open window without reloading, each expense keeps its full history, and any change can be undone, even after other people have made later edits.

Both features rely on the same piece: a log of changes that every device can merge in any order and still reach the same result.

This phase is done when automated tests show that several browsers, editing the same group while disconnected, end up with identical expenses and balances after reconnecting, with no edit silently lost and with balances that still add up to zero.

---

## 🛠️ Tech stack

| Piece | Technology | Why |
|---|---|---|
| Framework | [Next.js](https://nextjs.org/) (App Router) | Frontend and backend in a single project. |
| Language | [TypeScript](https://www.typescriptlang.org/) | Type safety across the UI, server and data layers. |
| Database | [SQLite](https://www.sqlite.org/) | A single file, with no servers or Docker. |
| ORM | [Prisma](https://www.prisma.io/) | Typed queries and versioned migrations. |
| Styles | [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling. |
| Tests | [Vitest](https://vitest.dev/) | Fast tests for the balance logic. |

## 🚀 Running it locally

You need [Node.js](https://nodejs.org/) 20.19 or later (recommended: 22 LTS).

```bash
# 1. Install dependencies (also generates the Prisma client)
npm install

# 2. Create the environment variables file
cp .env.example .env

# 3. Create the SQLite database with its tables
npm run db:migrate

# 4. Start the app in development mode
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other useful commands:

| Command | What it does |
|---|---|
| `npm test` | Runs the tests for the balance logic. |
| `npm run lint` | Checks the code with ESLint. |
| `npm run db:studio` | Opens Prisma Studio to view and edit the database in the browser. |
| `npm run build` | Builds the app for production. |

## 📁 Project structure

```
prisma/
  schema.prisma        # Data model: Group, Participant, Expense
  migrations/          # Database change history
src/
  app/                 # Pages and routes (Next.js App Router)
    fonts/             # Geist fonts, bundled so builds work offline
    page.tsx           # Home: list of groups
    groups/new/        # Create group
    groups/[groupId]/  # Group detail: balances and expenses
      expenses/new/    # Add expense
  components/          # Reusable React components
  lib/
    prisma.ts          # Database connection
    money.ts           # Convert and format amounts (in cents)
    balances.ts        # Balance calculation (+ tests)
```

### Design decisions

- **Amounts in cents**: stored as integers (`1250` = 12.50) to avoid rounding errors with decimals.
- **Exact splitting**: if an expense doesn't divide evenly (10 by 3), the leftover cents are assigned one by one, so the balances always add up to zero.
- **Server Actions**: forms call server functions directly, with no need to create a REST API.
- **No login**: in v1 the home page shows every group in the database. This will have to change before publishing the app on the internet (see phase 3 of the roadmap).

## 📄 License

MIT. The bundled Geist fonts are under the SIL Open Font License (see `src/app/fonts/LICENSE.txt`).

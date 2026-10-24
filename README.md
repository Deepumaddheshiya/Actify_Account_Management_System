# Actify Business — Account Management System

A production-quality React.js application for managing business accounts, built as a company assignment demonstrating professional frontend development practices.

---

## Project Overview

Actify Business is a full-featured CRM-style account management system. It provides a data table management interface with global search, column sorting, client-side pagination, Excel export, validated CRUD forms, and Redux Toolkit state management.

---

## Main Features

| Feature | Details |
|---|---|
| 📋 Data Table | 100+ account records with sortable columns |
| 🔍 Global Search | Case-insensitive search across all fields |
| 🔼 Column Sorting | Ascending/Descending for every column |
| 📄 Pagination | 10 records per page with page-window controls |
| 📥 Excel Export | Exports filtered dataset as `.xlsx` |
| ✏️ Create / Edit | React Hook Form with full validation |
| 🗑️ Delete | Confirmation modal before deletion |
| 💾 Persistence | localStorage keeps data across page refreshes |
| 📱 Responsive | Works on desktop, tablet, and mobile |
| 🔔 Notifications | react-hot-toast for success/error feedback |

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Redux Toolkit | Global state management |
| React Redux | Redux React bindings |
| React Hook Form | Form state and validation |
| React Router DOM v6 | Client-side routing |
| Tailwind CSS | Utility-first styling |
| Lucide React | Icons |
| XLSX (SheetJS) | Excel file generation |
| react-hot-toast | Toast notifications |
| ESLint | Code quality |

---

## Project Structure

```
actify_account_management_system/
├── public/
│   └── vite.svg
├── src/
│   ├── app/
│   │   └── store.js                    # Redux store configuration
│   ├── features/
│   │   └── accounts/
│   │       ├── accountsSlice.js        # Redux slice (CRUD + localStorage)
│   │       ├── accountSelectors.js     # Filter / sort / paginate logic
│   │       ├── accountValidation.js    # Shared validation rules
│   │       ├── accountExport.js        # XLSX export utility
│   │       └── dummyAccounts.js        # 100 seeded dummy records
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx           # Sidebar + Header shell
│   │   │   ├── Sidebar.jsx             # Navigation sidebar (mobile drawer)
│   │   │   └── Header.jsx              # Top header bar
│   │   └── accounts/
│   │       ├── AccountsTable.jsx       # Main data table (search/sort/paginate)
│   │       ├── AccountsToolbar.jsx     # Search, export, add-new buttons
│   │       ├── AccountForm.jsx         # RHF create/edit form
│   │       ├── AccountFormModal.jsx    # Modal wrapper for AccountForm
│   │       ├── Pagination.jsx          # Page controls
│   │       ├── SortableHeader.jsx      # Column header with sort toggle
│   │       ├── EmptyState.jsx          # No-results UI
│   │       └── DeleteConfirmation.jsx  # Delete confirmation modal
│   ├── pages/
│   │   ├── DashboardPage.jsx           # Dashboard with stats cards
│   │   ├── AccountsPage.jsx            # Primary accounts module
│   │   ├── PlaceholderPage.jsx         # Generic coming-soon page
│   │   └── NotFoundPage.jsx            # 404 page
│   ├── App.jsx                         # Router configuration
│   ├── main.jsx                        # Entry point + Redux Provider
│   └── index.css                       # Global styles + Tailwind
├── index.html                          # HTML entry point
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## Prerequisites

- Node.js 18 or higher
- npm 9 or higher

---

## Installation

```bash
# Clone or extract the project
cd actify_account_management_system

# Install dependencies
npm install
```

---

## Running the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

---

## Production Build

```bash
npm run build
```

The optimized output will be placed in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Linting

```bash
npm run lint
```

---

## Excel Export Behavior

- The **Export Excel** button exports **all records matching the active search/filter**, not just the current page.
- If no filter is active, all 100+ records are exported.
- The file is named `accounts_YYYY-MM-DD.xlsx` with today's date.
- Columns exported: Account Name, Email, Phone Number, Website, Industry, Account Status, Remark.
- Internal IDs and action buttons are excluded from the export.

---

## Form Validation Details

| Field | Rules |
|---|---|
| Account Name | Required, max 100 chars, cannot be whitespace-only |
| Email | Required, valid email format |
| Phone Number | Required, 7–20 chars, supports international formats with +, -, spaces |
| Website | Optional; if provided, must be a valid URL |
| Industry | Required, dropdown selection |
| Account Status | Required, dropdown (Active / Inactive) |
| Remark | Optional, max 300 chars |

Validation runs `onBlur` and on form submission. The first invalid field receives focus automatically.

---

## Redux Toolkit Implementation

- **Store**: Configured in `src/app/store.js` with the accounts reducer.
- **Slice**: `accountsSlice.js` manages the account list with `addAccount`, `updateAccount`, `deleteAccount`, and `setAccounts` actions.
- **Selectors**: `accountSelectors.js` provides pure functions for filtering, sorting, and paginating — no state mutation.
- **Hooks**: Components use `useSelector` and `useDispatch` from `react-redux`.

---

## Data Persistence

Account data is automatically saved to `localStorage` under the key `actify_accounts` after every create, update, or delete operation.

On application startup:
- If valid data is found in `localStorage`, it is loaded as the initial state.
- If no saved data exists (first run) or the data is corrupted, the built-in 100-record dummy dataset is used as a fallback.

This means your changes survive page refreshes without requiring a backend.

To reset the data to the original dummy dataset, click the **Reset** (↺) button in the Accounts toolbar.

---

## Screenshots

Screenshots can be found in the `screenshots/` directory after capturing from the running application.

---

## GitHub Publishing

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Initial commit
git commit -m "feat: initial implementation of Actify Business Account Management System"

# Add your GitHub remote
git remote add origin https://github.com/<your-username>/actify-account-management.git

# Push to main branch
git push -u origin main
```

---

## License

This project was created as a company assignment and is intended for evaluation purposes.

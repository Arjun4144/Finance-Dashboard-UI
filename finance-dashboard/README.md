# Finance Dashboard UI

A modern, responsive, and elegant finance dashboard built with React. This application allows users to track their financial activity, view rich interactive visualizations, and manage their transactions natively in the browser.

##  Features

- **Dashboard Overview**: View total balance, income, and expenses calculated dynamically.
- **Interactive Visualizations**: Includes a cash flow trend line chart and an expense category pie chart using `recharts`.
- **Transactions Management**: Complete tabular view of all transactions with support for searching, filtering by type, and sorting by date/amount.
- **Role-Based Access Control (RBAC)**: Switch between 'Viewer' and 'Admin' roles. Admins can add or delete transactions.
- **State Persistence**: Uses React Context + `localStorage` so your data and theme preferences are saved across page reloads.
- **Elegant Theming**: Full support for Light and Dark modes built using custom CSS variables and glassmorphism design principles.
- **Responsive Design**: Works gracefully on desktop, tablet, and mobile devices.

## 🛠️ Technology Stack

- **Framework**: React (Bootstrapped with Vite)
- **Styling**: Vanilla CSS (Using modern CSS variables, `index.css`)
- **State Management**: React Context API & `localStorage`
- **Charts**: `recharts` for scalable SVG charts
- **Icons**: `lucide-react` for crisp vector icons
- **Date Handling**: `date-fns` for robust date formatting

##  Setup & Installation

1. **Clone the repository**:
   \`\`\`bash
   git clone <your-repo-url>
   cd finance-dashboard
   \`\`\`

2. **Install dependencies**:
   Make sure you have Node.js installed.
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**:
   Navigate to `http://localhost:5173/` (or the port specified by Vite in the terminal).

##  Architecture Overview

- **`src/context/FinanceContext.jsx`**: The core data engine. Manages the global state for transactions, user roles, and the active theme, automatically persisting changes to the browser's local storage.
- **`src/components/`**: Modular visualization and layout components.
  - `Layout.jsx`, `Sidebar.jsx`, `Header.jsx`: Controls navigation and top-level layouts.
  - `Dashboard.jsx`, `SummaryCards.jsx`, `DashboardCharts.jsx`: Handles the dashboard analytics and metric aggregations.
  - `Transactions.jsx`: Handles displaying and modifying tabular transaction data.
- **`src/index.css`**: Centralized design system managing all colors, typography, variables, and responsive behavior without the overhead of heavy CSS frameworks.

##  Design Decisions

To keep the application highly readable and customizable:
- **Zero Heavy Styling Frameworks**: Built using pure CSS to ensure that any developer can easily trace styles without needing to understand Tailwind or Material UI specific syntax.
- **Performant Visuals**: Utilized CSS variables to instantly swap the entire application theme (dark/light) without complex React re-renders.

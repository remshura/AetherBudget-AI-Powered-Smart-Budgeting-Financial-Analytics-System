# FinanceAI - AI-Powered Personal Finance Dashboard

A modern, production-ready personal finance management app with AI-powered insights, interactive analytics, and a premium glassmorphism UI. Built with React, Node.js, Express, and MongoDB.

## Features

- **Dashboard** - Total balance, income, expenses, savings rate, and monthly trends
- **Transactions** - Full CRUD with categories, payment methods, recurring options, search, filters, and pagination
- **Smart Budgets** - Per-category spending limits with real-time progress bars and overspending alerts
- **Savings Goals** - Visual progress tracking with milestone animations and fund management
- **Analytics** - Area charts, bar charts, line charts, pie charts, and spending heatmaps
- **AI Insights** - Spending pattern detection, anomaly alerts, budget warnings, and monthly projections
- **Calendar View** - Day-by-day expense visualization with transaction details
- **Multi-Currency** - Support for USD, EUR, GBP, JPY, and 6 more currencies
- **Dark/Light Mode** - Adaptive theme with smooth transitions
- **Authentication** - JWT-based login/register with secure session handling
- **Responsive** - Mobile-first design that works on all devices
- **Receipt OCR** - Mock AI-powered receipt parsing
- **Export** - CSV and PDF report generation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS 3, Framer Motion |
| Backend | Node.js, Express 4 |
| Database | MongoDB with Mongoose |
| Charts | Recharts |
| State | Zustand |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| HTTP | Axios |
| Icons | Lucide React |
| Toasts | React Hot Toast |

## Project Structure

```
financeai/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers
│   ├── middleware/      # Auth, validation, error handling
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   ├── utils/          # Seed data, helpers
│   └── server.js       # Express app entry point
├── frontend/
│   └── src/
│       ├── components/ # Reusable UI components
│       │   ├── analytics/   # Chart components
│       │   ├── auth/        # Login, register, protected route
│       │   ├── budgets/     # Budget cards and forms
│       │   ├── common/      # Modal, skeletons, error boundary
│       │   ├── dashboard/   # Stat cards, widgets, AI insights
│       │   ├── layout/      # Sidebar, header, layout wrapper
│       │   ├── savings/     # Goal cards and forms
│       │   └── transactions/# Transaction cards and forms
│       ├── pages/      # Route page components
│       ├── store/      # Zustand state management
│       ├── hooks/      # Custom React hooks
│       ├── utils/      # API client, formatters, validators
│       └── styles/     # Global CSS with Tailwind
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Setup

1. **Clone and install**

```bash
cd financeai

# Install backend dependencies
cd backend
npm install
cp .env.example .env   # Edit .env with your MongoDB URI

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Configure environment**

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/financeai
JWT_SECRET=your_secure_random_string_here
JWT_EXPIRE=7d
NODE_ENV=development
```

3. **Seed the database**

```bash
cd backend
npm run seed
```

This creates a demo user and 200+ sample transactions.

4. **Start development servers**

In two terminals:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

5. **Open the app**

Visit `http://localhost:5173`

**Demo login:** `demo@financeai.com` / `demo123`

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Sign in |
| GET | /api/auth/me | Get current user |
| PUT | /api/auth/profile | Update profile |

### Transactions
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/transactions | List (with filters/pagination) |
| POST | /api/transactions | Create |
| GET | /api/transactions/:id | Get one |
| PUT | /api/transactions/:id | Update |
| DELETE | /api/transactions/:id | Delete |
| GET | /api/transactions/categories | List categories |

### Budgets
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/budgets | List all |
| POST | /api/budgets | Create |
| PUT | /api/budgets/:id | Update |
| DELETE | /api/budgets/:id | Delete |

### Savings Goals
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/savings-goals | List all |
| POST | /api/savings-goals | Create |
| PUT | /api/savings-goals/:id | Update |
| POST | /api/savings-goals/:id/fund | Add funds |
| DELETE | /api/savings-goals/:id | Delete |

### Analytics
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/analytics/overview | Dashboard stats |
| GET | /api/analytics/trends | Monthly trends |
| GET | /api/analytics/categories | Category breakdown |
| GET | /api/analytics/daily | Daily spending |
| GET | /api/analytics/calendar | Calendar data |

### AI
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/ai/insights | AI spending insights |
| POST | /api/ai/receipt | Receipt OCR parsing |

## Database Schema

### User
- name, email, password (hashed), currency, theme, onboardingComplete

### Transaction
- user, type (income/expense), amount, currency, category, description, notes, paymentMethod, isRecurring, recurringInterval, tags, receipt, date

### Budget
- user, category (unique per user), limit, spent, period, alertThreshold, color, icon, isActive

### SavingsGoal
- user, name, targetAmount, currentAmount, deadline, icon, color, milestones[], isCompleted, completedAt

## Design System

- **Glassmorphism** - Frosted glass cards with backdrop blur
- **Gradients** - Primary (indigo), accent (emerald), warm (amber), cool (cyan)
- **Animations** - Framer Motion for page transitions, counters, and micro-interactions
- **Typography** - Inter for body, Plus Jakarta Sans for display, JetBrains Mono for code
- **Shadows** - Soft glass shadows with neon glow effects for active elements
- **Responsive** - Mobile-first with breakpoints at sm/md/lg/xl

## Error Handling

- Frontend and backend validation on all inputs
- Toast notifications for all user actions
- Loading skeletons during data fetches
- Empty state components when no data exists
- Error boundary for component-level crash recovery
- Graceful API fallback to mock data when backend is unavailable
- Custom 404 page
- Rate limiting on all API routes
- JWT expiry handling with automatic redirect

## License

MIT

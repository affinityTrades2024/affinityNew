# Affinity Investment Platform - UI/UX Demo

A modern, responsive investment account management web application demo built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment to Vercel

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy
vercel
```

### Option 2: Deploy via GitHub

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and deploy

### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your Git repository or upload the project folder
4. Vercel will auto-configure and deploy

## 🔐 Demo Credentials

### User Account
- **Email:** `user@example.com`
- **Password:** `password`

### Admin Account
- **Email:** `admin@affinity.com`
- **Password:** `admin`

## 📱 Features

### User Features
- ✅ Login/Register pages
- ✅ Dashboard with stats and charts
- ✅ Account management (view multiple accounts)
- ✅ Transaction history with filtering
- ✅ Account detail view with interest logs
- ✅ Dark/Light mode toggle

### Admin Features
- ✅ Admin dashboard with analytics
- ✅ User management
- ✅ Account management
- ✅ Transaction approval workflow
- ✅ Import/Export functionality
- ✅ Charts and visualizations

## 🎨 Design Features

- Clean, modern fintech UI
- Fully responsive design
- Dark mode support
- Interactive charts (Recharts)
- Smooth transitions and animations
- Accessible color schemes

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Date Formatting:** date-fns

## 📁 Project Structure

```
affinityNew/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin pages
│   ├── accounts/          # Account pages
│   ├── dashboard/         # User dashboard
│   ├── transactions/      # Transaction pages
│   └── login/             # Auth pages
├── components/            # Reusable components
├── contexts/              # React contexts (Auth, Theme)
├── lib/                   # Utilities and mock data
└── docs/                  # Documentation
```

## ⚠️ Important Notes

This is a **UI/UX demo** with mock data. The following are placeholders:

- Authentication is simulated (no real backend)
- All data is static/mock data
- No actual database connections
- No real file uploads/downloads
- Transaction approvals are visual only

The actual application with backend integration will be built separately.

## 🎯 Next Steps

After client approval, the following will be implemented:

1. Supabase integration for database
2. Real authentication with Supabase Auth
3. API routes for CRUD operations
4. Interest calculation cron jobs
5. File upload/download functionality
6. Real-time updates

## 📄 License

Private - For client demo purposes only.


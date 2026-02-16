# 📘 Product Requirements Document (PRD)

## Investment Account Management Web Application

---

## 1. Product Overview

A secure, responsive **investment account web application** for an investment firm.

The platform allows:

* Users to manage one or multiple investment accounts
* Deposit and withdraw funds (admin-approved)
* Automatically accrue fixed monthly interest (default **3% per month**)
* View dashboards with balances, daily interest, and transaction history
* Admins to configure interest rates, approve transactions, and manage users
* Bulk migration/import/export of legacy data

---

## 2. Tech Stack

| Layer      | Technology                             |
| ---------- | -------------------------------------- |
| Frontend   | Next.js (App Router, SSR + CSR hybrid) |
| Backend    | Node.js (API routes / server actions)  |
| Database   | Supabase (PostgreSQL)                  |
| Auth       | Supabase Auth                          |
| Charts     | Recharts / Chart.js                    |
| Hosting    | Vercel + Supabase                      |
| Scheduling | Supabase Edge Functions / Cron Jobs    |
| Storage    | Supabase Storage                       |

---

## 3. User Roles

### 👤 End User

* Register/login/reset password
* Create multiple investment accounts
* Request deposits/withdrawals
* View dashboard stats
* View transaction & daily interest logs

### 🛠 Admin

* Approve/reject account creation
* Approve/reject deposits & withdrawals
* Configure interest rates (global or per account)
* View/manage users
* Reset passwords
* Import/export bulk data
* Audit logs

---

## 4. Functional Requirements

---

# 4.1 Authentication & Authorization

### Features

* Email + Password registration
* Forgot password
* Email verification
* Role-based access (User / Admin)
* Secure JWT session handling

### Acceptance Criteria

* Password reset email sent within 30 seconds
* JWT expiry configurable
* Admin routes protected

---

# 4.2 User Dashboard

### Display:

* Total deposited across all accounts
* Total interest earned (lifetime)
* Today’s earned interest
* Total available balance
* Pending withdrawals
* Chart: Growth over time

### Widgets:

* Account list
* Recent transactions
* Daily interest ledger

---

# 4.3 Investment Accounts

Each user may have **multiple accounts**.

### Account Attributes

| Field                | Description                  |
| -------------------- | ---------------------------- |
| Account ID           | Unique UUID                  |
| User ID              | Owner                        |
| Base Interest Rate   | Default 3% monthly           |
| Custom Interest Rate | Optional override            |
| Current Balance      | Principal + interest         |
| Principal Balance    | Deposited only               |
| Status               | Pending / Active / Suspended |
| Created At           | Timestamp                    |

---

# 4.4 Interest Calculation Logic

### Default Rule

* Base Rate: **3% per month**
* Daily Rate = 3% / 30 = 0.1% per day
* Interest credited automatically at midnight

### Example:

If user deposits **$100**

* Monthly rate = 3%
* Daily rate = 0.1%
* Daily interest = $0.10
* Credited every midnight

### System Behavior:

* Cron job runs at 00:00 UTC (configurable timezone)
* Calculates interest on current principal or total balance (configurable rule)
* Creates transaction entry
* Updates account balance

### Important Decision Required:

Choose one:

1. Interest on principal only (simple interest)
2. Interest on total balance (compound daily)

(Default: compound daily)

---

# 4.5 Transactions

All monetary actions must go through admin approval.

### Transaction Types:

* Deposit
* Withdrawal
* Interest Credit (system-generated)

### Status:

* Pending
* Approved
* Rejected

### Flow:

**Deposit**

1. User submits request
2. Admin approves
3. Balance updates

**Withdrawal**

1. User submits request
2. Admin approves
3. Balance deducted

**Interest**

* Automatically approved (system-generated)

---

# 4.6 Admin Dashboard

### Capabilities

* View all users
* View all accounts
* Filter by status/date
* Approve/reject transactions
* Modify:

  * Interest rates
  * User emails
  * Account status
* Trigger bulk interest recalculation
* View analytics:

  * Total firm exposure
  * Total interest paid
  * Daily growth

---

# 4.7 Data Migration (Critical Requirement)

### Import

* CSV / Excel upload
* Map columns:

  * user_email
  * account_balance
  * principal
  * interest_rate
  * created_date
* Preview before commit
* Error reporting

### Export

* Export:

  * Users
  * Accounts
  * Transactions
* CSV & Excel formats

---

# 5. Database Schema (Supabase)

### Users Table (managed by Supabase Auth)

### Profiles

```
id (uuid)
email
role (user/admin)
created_at
```

### Accounts

```
id (uuid)
user_id (fk)
principal_balance
current_balance
interest_rate
status
created_at
```

### Transactions

```
id (uuid)
account_id (fk)
type (deposit/withdrawal/interest)
amount
status
approved_by
created_at
approved_at
```

### Interest Logs (optional detailed ledger)

```
id
account_id
daily_rate
interest_amount
credited_at
```

---

# 6. Non-Functional Requirements

| Category        | Requirement             |
| --------------- | ----------------------- |
| Security        | HTTPS enforced          |
| Data Encryption | At rest + in transit    |
| RBAC            | Role-based access       |
| Performance     | Dashboard loads < 2 sec |
| Scalability     | 100K+ accounts          |
| Audit           | Log admin actions       |
| Timezone        | Configurable            |

---

# 7. UI/UX Requirements

### Design Principles

* Clean fintech look
* Dark + Light mode
* Minimal clutter
* Clear money formatting

### Screens

1. Login / Register
2. User Dashboard
3. Account Detail View
4. Transactions History
5. Admin Panel
6. Import/Export Screen

### Charts

* Account growth (line chart)
* Interest distribution
* Deposit vs Withdrawal

---

# 8. API Design (High Level)

### User APIs

```
POST /register
POST /login
GET /accounts
POST /accounts
POST /transactions/deposit
POST /transactions/withdraw
GET /transactions
```

### Admin APIs

```
GET /admin/users
GET /admin/accounts
PATCH /admin/accounts/:id
POST /admin/approve-transaction
POST /admin/import
GET /admin/export
```

---

# 9. Edge Cases

* Withdrawal > available balance
* Interest rate changed mid-month
* User suspended
* Cron failure recovery
* Duplicate deposit request
* Migration duplicate users

---

# 10. Compliance & Legal Notes (Very Important)

Because this app deals with:

* Financial deposits
* Promised fixed returns (3% per month = 36% annually)

You must confirm:

* Regulatory compliance in your jurisdiction
* KYC requirements
* AML compliance
* Tax reporting
* Audit logs retention

⚠ 3% per month compounded = ~42.6% annual yield
This is extremely high in regulated markets.

Legal review strongly recommended.

---

# 11. Future Enhancements

* Mobile App (React Native)
* Multi-currency support
* Payment gateway integration
* OTP-based withdrawal security
* Referral program
* Admin analytics forecasting
* Investor statements (PDF generation)
* Role: Auditor

---

# 12. Milestones

### Phase 1

* Auth
* Accounts
* Deposits/Withdrawals (manual approval)
* Interest Cron
* Basic Dashboard

### Phase 2

* Admin panel full features
* Import/Export
* Charts
* Audit logs

### Phase 3

* Performance scaling
* Security hardening
* Reporting
* Mobile optimization

---

# 13. Success Metrics

* <1% transaction error rate
* Cron success rate 99.99%
* Admin approval turnaround < 24 hrs
* System uptime 99.9%

---

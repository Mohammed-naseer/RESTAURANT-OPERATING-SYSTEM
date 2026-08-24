# Zaika Jung — Restaurant Operating System (RMS)

A commercial-grade, multi-tenant Restaurant Management & Ordering System built for **Zaika Jung Cafe & Restaurant** with full support for multi-restaurant and multi-branch scalability.

---

## 🏗️ Architecture

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, Zustand, Lucide React, Recharts.
- **Backend**: Go 1.25+, Gin Web Framework, MongoDB Atlas (official MongoDB Go driver v2), JWT (Bcrypt + HS256), WebSockets, Docker.

---

## 🚀 Key Features

### 1. 📱 Customer QR Ordering (`/order/:tableId`)
- Mobile-first, **zero login required**.
- Real authentic Zaika Jung menu with dish customization (portions, add-ons, spice levels, chef cooking notes).
- Live order status tracking stepper (`Placed` → `Accepted` → `Preparing` → `Ready` → `Served`).
- Service action buttons: "Call Waiter" and "Request Bill".

### 2. 🏢 Restaurant Administration (`/admin/*`)
Complete 17-module operational suite:
- **Dashboard**: Real-time sales, order counts, table occupancy, AOV, estimated net profit, live order filters, actionable alerts, and hourly sales curve.
- **Orders**: Full lifecycle management with ticket search and cancellation reasons.
- **Kitchen (KDS)**: Urgency timers and one-tap order step progression.
- **Tables**: Interactive floor plan (Main Hall, AC Dining, Family Section, Terrace) and table transfer.
- **Menu Management**: Category taxonomy, item availability toggles (86 item), and recipe cost contributions.
- **POS Billing Terminal**: High-speed cashier checkout, split bills, custom discounts, 5% GST computation, and 80mm thermal receipt printing.
- **Inventory & Recipes**: Ingredient stock tracking, recipe-based consumption deduction, low-stock warnings, and wastage logs.
- **Suppliers**: Procurement directory, product lines, and vendor credit settlement.
- **Expenses**: Categorized operational disbursements (payroll, LPG, packaging, rent).
- **Customer CRM**: Guest visit frequency, favorite dishes, LTV metrics, and loyalty point tiers.
- **Staff Management**: Role permissions (Owner, Manager, Cashier, Waiter, Kitchen) and terminal PINs.
- **Analytics & AI Business Advisor**: Real-time financial intelligence with underlying factor breakdowns.
- **Offers & Promotions**: Percentage coupons, flat discounts, and happy hour specials.
- **Guest Reviews**: Verified feedback, star ratings, and manager responses.
- **Notifications & Settings**: Real-time operational feeds and legal tax/FSSAI configuration.

### 3. 🍽️ Dedicated Waiter Terminal (`/waiter`)
- Station-optimized table floor map for rapid order entry and instant bill requests.

### 4. 👨‍🍳 Fullscreen Kitchen Display System (`/kitchen`)
- Large card view with elapsed timers and step progression (`Accept` → `Start Cooking` → `Mark Ready`).

### 5. 🌐 Super Admin Multi-Tenant Master Platform (`/super-admin/*`)
- Multi-restaurant onboarding and branch management.
- Platform-wide GMV, SaaS MRR metrics, and subscription tiers.
- Immutable security audit logs recording user actions, resources, and IP addresses.

---

## 🏃 Getting Started

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 2. Backend Setup
```bash
cd backend
go run ./cmd/server
```
Runs on `http://localhost:8080`.

### 3. Docker Compose (Full Stack + MongoDB)
```bash
cd backend
docker-compose up --build
```

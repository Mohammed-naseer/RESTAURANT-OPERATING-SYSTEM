# Zaika Jung RMS - Go + MongoDB Backend Integration Guide

## 🚀 Architecture Overview

The backend is built in **Go 1.25+** using **Gin**, **MongoDB Atlas (official MongoDB Go driver v2)**, **JWT Authentication (Bcrypt + HS256)**, **Multi-Tenant Scoping**, and **WebSockets** for real-time order progression.

---

## 🛠️ Running the Backend Locally

### Prerequisites
- Go 1.24+ installed
- MongoDB installed locally or a free MongoDB Atlas connection URI

### 1. Environment Configuration
Create or update `backend/.env`:
```env
APP_ENV=development
PORT=8080
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=zaika_jung_rms
JWT_ACCESS_SECRET=super-secret-jwt-access-key-zaika-jung-2026-prod
JWT_REFRESH_SECRET=super-secret-jwt-refresh-key-zaika-jung-2026-prod
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5173
```

### 2. Start the Go Backend
```bash
cd backend
go run ./cmd/server
```

---

## 🐳 Docker Deployment

To launch both MongoDB and the Go backend using Docker Compose:
```bash
cd backend
docker-compose up --build
```

---

## 📡 API Endpoints Summary

### 1. Authentication
- `POST /api/v1/auth/login`: Authenticates staff/admin and returns JWT access + refresh tokens with role context.
- `GET /api/v1/auth/me`: Retrieves current authenticated staff session.

### 2. Public Customer QR Ordering (No Login Required)
- `GET /api/v1/public/menu`: Full Zaika Jung menu.
- `GET /api/v1/public/categories`: Category taxonomy.
- `GET /api/v1/public/tables/:token`: Validates table QR code token.
- `POST /api/v1/public/orders`: Server-side authoritative order creation in minor currency units (paise).

### 3. Authenticated Restaurant Operations (`/api/v1/*`)
- `GET /api/v1/orders`: Paginated order query with status filters.
- `PATCH /api/v1/orders/:id/status`: Updates ticket status (`NEW` → `ACCEPTED` → `PREPARING` → `READY` → `SERVED` → `COMPLETED`).
- `GET /api/v1/tables`: Live restaurant floor seating map.
- `GET /api/v1/inventory`: Raw stock counts and low-threshold alerts.
- `GET /api/v1/expenses`: Operational disbursements ledger.
- `GET /api/v1/suppliers`: Approved vendor directory.
- `GET /api/v1/customers`: Guest spending and loyalty CRM.
- `GET /api/v1/staff`: Role and permission management.
- `GET /api/v1/analytics/dashboard`: Calculated executive metrics in minor units.
- `GET /api/v1/audit-logs`: Immutable security trace.

### 4. Real-Time WebSockets
- `GET /ws?restaurantId=rest-001&role=KITCHEN`: Subscribes to live `order.created`, `order.status_updated`, and table updates.

### 5. Super Admin Platform (`/api/v1/super-admin/*`)
- `GET /api/v1/super-admin/restaurants`: Multi-tenant restaurant directory and branch metrics.

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { LoginPage } from './pages/auth/LoginPage';
import { AdminLayout } from './layouts/AdminLayout';
import { DashboardPage } from './pages/admin/DashboardPage';
import { OrdersPage } from './pages/admin/OrdersPage';
import { KitchenKDSPage } from './pages/admin/KitchenKDSPage';
import { TablesPage } from './pages/admin/TablesPage';
import { BillingPage } from './pages/admin/BillingPage';
import { MenuManagementPage } from './pages/admin/MenuManagementPage';
import { InventoryPage } from './pages/admin/InventoryPage';
import { SuppliersPage } from './pages/admin/SuppliersPage';
import { ExpensesPage } from './pages/admin/ExpensesPage';
import { CustomersPage } from './pages/admin/CustomersPage';
import { StaffPage } from './pages/admin/StaffPage';
import { AnalyticsPage } from './pages/admin/AnalyticsPage';
import { AIAdvisorPage } from './pages/admin/AIAdvisorPage';
import { OffersPage } from './pages/admin/OffersPage';
import { ReviewsPage } from './pages/admin/ReviewsPage';
import { NotificationsPage } from './pages/admin/NotificationsPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import { CustomerOrderPage } from './pages/customer/CustomerOrderPage';
import { SuperAdminPage } from './pages/super-admin/SuperAdminPage';
import { WaiterTerminalPage } from './pages/waiter/WaiterTerminalPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Terminal */}
        <Route path="/login" element={<LoginPage />} />

        {/* Customer QR Ordering Flow (No Login Required) */}
        <Route path="/order" element={<CustomerOrderPage />} />
        <Route path="/order/:tableId" element={<CustomerOrderPage />} />

        {/* Dedicated Fullscreen Kitchen Display System (Protected for Kitchen, Managers, Admins) */}
        <Route
          path="/kitchen"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'RESTAURANT_ADMIN', 'MANAGER', 'KITCHEN']}>
              <KitchenKDSPage />
            </ProtectedRoute>
          }
        />

        {/* Dedicated Floor Waiter Terminal */}
        <Route
          path="/waiter"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'RESTAURANT_ADMIN', 'MANAGER', 'WAITER']}>
              <WaiterTerminalPage />
            </ProtectedRoute>
          }
        />

        {/* Dedicated Cashier POS Route Shortcut */}
        <Route
          path="/cashier"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'RESTAURANT_ADMIN', 'MANAGER', 'CASHIER']}>
              <AdminLayout>
                <BillingPage />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Super Admin Multi-Tenant Master Portal */}
        <Route
          path="/super-admin/*"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
              <SuperAdminPage />
            </ProtectedRoute>
          }
        />

        {/* Restaurant Admin Operations (Protected with 17 operational modules) */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'RESTAURANT_ADMIN', 'MANAGER', 'CASHIER']}>
              <AdminLayout>
                <Routes>
                  <Route path="dashboard" element={<DashboardPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                  <Route path="kitchen" element={<KitchenKDSPage />} />
                  <Route path="tables" element={<TablesPage />} />
                  <Route path="menu" element={<MenuManagementPage />} />
                  <Route path="billing" element={<BillingPage />} />
                  <Route path="inventory" element={<InventoryPage />} />
                  <Route path="suppliers" element={<SuppliersPage />} />
                  <Route path="expenses" element={<ExpensesPage />} />
                  <Route path="customers" element={<CustomersPage />} />
                  <Route path="staff" element={<StaffPage />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="ai-advisor" element={<AIAdvisorPage />} />
                  <Route path="offers" element={<OffersPage />} />
                  <Route path="reviews" element={<ReviewsPage />} />
                  <Route path="notifications" element={<NotificationsPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                </Routes>
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Default Landing Route Redirect */}
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

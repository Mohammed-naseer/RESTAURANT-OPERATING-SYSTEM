export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'RESTAURANT_ADMIN' | 'MANAGER' | 'CASHIER' | 'WAITER' | 'KITCHEN';
  restaurantId?: string;
  restaurantName?: string;
  branchId?: string;
  token?: string;
}

export interface LoginCredentials {
  email: string;
  pinOrPassword: string;
}

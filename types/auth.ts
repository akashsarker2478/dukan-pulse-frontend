export type UserRole = "MERCHANT" | "STAFF" | "SUPER_ADMIN";

export interface Store {
  id: string;
  name: string;
  address: string | null;
  phone: string;
  logo: string | null;
  businessType: string;
  vatRate: string;
  status: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: string;
  storeId: string | null;
  createdAt: string;
  updatedAt: string;
  store: Store | null;
  ownedStores?: Store[];
}

export interface AuthApiResponse {
  success: boolean;
  message: string;
  data: User;
}
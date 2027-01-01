
export type AdminStatus = "PENDING" | "ACTIVE" | "BLOCKED";

export type StoreStatus = "PENDING" | "ACTIVE" | "BLOCKED";

export type BusinessType =
  | "GROCERY"
  | "PHARMACY"
  | "COSMETICS"
  | "HARDWARE"
  | "ELECTRONICS"
  | "CLOTHING"
  | "OTHER";

// Admin Dashboard Stats
export interface AdminStats {
  merchants: {
    total: number;
    pending: number;
    active: number;
    blocked: number;
  };

  stores: {
    total: number;
    pending: number;
    active: number;
    blocked: number;
  };
}

export interface AdminStatsApiResponse {
  success: boolean;
  message: string;
  data: AdminStats;
}

// Basic Store Information
export interface AdminStore {
  id: string;
  name: string;
  address: string | null;
  phone: string;
  logo: string | null;
  businessType: BusinessType;
  vatRate: string;
  status: StoreStatus;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

// Merchant Information
export interface AdminMerchant {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "MERCHANT";
  status: AdminStatus;
  storeId: string | null;
  createdAt: string;
  updatedAt: string;
  ownedStores: AdminStore[];
}

export interface AdminMerchantsApiResponse {
  success: boolean;
  message: string;
  data: AdminMerchant[];
}

// Store Owner Information
export interface AdminStoreOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: AdminStatus;
}

// Store Information with Owner Details
export interface AdminStoreWithOwner extends AdminStore {
  owner: AdminStoreOwner;
}

export interface AdminStoresApiResponse {
  success: boolean;
  message: string;
  data: AdminStoreWithOwner[];
}

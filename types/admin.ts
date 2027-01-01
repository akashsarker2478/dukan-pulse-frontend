export type AdminStatus = "PENDING" | "ACTIVE" | "BLOCKED";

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

export interface AdminStore {
  id: string;
  name: string;
  address: string | null;
  phone: string;
  logo: string | null;
  businessType: string;
  vatRate: string;
  status: AdminStatus;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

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

export type StaffStatus = "ACTIVE" | "BLOCKED";

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "STAFF";
  status: StaffStatus;
  storeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStaffInput {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface UpdateStaffInput {
  name?: string;
  phone?: string;
}

export interface UpdateStaffStatusInput {
  status: StaffStatus;
}

export interface StaffListApiResponse {
  success: boolean;
  message: string;
  data: Staff[];
}

export interface StaffApiResponse {
  success: boolean;
  message: string;
  data: Staff;
}

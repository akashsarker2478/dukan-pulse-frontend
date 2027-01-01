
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

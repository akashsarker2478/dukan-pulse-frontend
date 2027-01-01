export interface Product {
  id: string;
  name: string;
  description?: string | null;
  sku: string;
  buyPrice?: number | string;
  sellPrice: number | string;
  stock: number;
  lowStockThreshold: number;
  categoryId: string;
  storeId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
    storeId: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface ProductsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductsApiResponse {
  success: boolean;
  message: string;
  data: {
    meta: ProductsMeta;
    data: Product[];
  };
}

export interface ProductApiResponse {
  success: boolean;
  message: string;
  data: Product;
}

export interface CreateProductPayload {
  name: string;
  description?: string;
  sku: string;
  buyPrice: number;
  sellPrice: number;
  stock?: number;
  lowStockThreshold?: number;
  categoryId: string;
}

export interface UpdateProductPayload {
  name?: string;
  description?: string;
  sku?: string;
  buyPrice?: number;
  sellPrice?: number;
  stock?: number;
  lowStockThreshold?: number;
  categoryId?: string;
  isActive?: boolean;
}
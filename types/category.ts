export interface Category {
  id: string;
  name: string;
  storeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesApiResponse {
  success: boolean;
  message: string;
  data: Category[];
}

export interface CategoryApiResponse {
  success: boolean;
  message: string;
  data: Category;
}

export interface CreateCategoryPayload {
  name: string;
}
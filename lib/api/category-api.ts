
import type {
  CategoriesApiResponse,
  CategoryApiResponse,
  CreateCategoryPayload,
} from "@/types/category";

// Get all categories
export const getCategories = async (
  storeId: string,
): Promise<CategoriesApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/categories`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  const result: CategoriesApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch categories");
  }

  return result;
};

// Create a new category
export const createCategory = async (
  storeId: string,
  payload: CreateCategoryPayload,
): Promise<CategoryApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/categories`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    },
  );

  const result: CategoryApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create category");
  }

  return result;
};

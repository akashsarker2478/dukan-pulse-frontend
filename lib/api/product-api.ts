
import type {
  ProductApiResponse,
  ProductsApiResponse,
  CreateProductPayload,
} from "@/types/product";

// Get all products
export const getProducts = async (
  storeId: string,
): Promise<ProductsApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/products`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  const result: ProductsApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch products");
  }

  return result;
};

// Create a new product
export const createProduct = async (
  storeId: string,
  payload: CreateProductPayload,
): Promise<ProductApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/products`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    },
  );

  const result: ProductApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create product");
  }

  return result;
};

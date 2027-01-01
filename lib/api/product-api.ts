import type {
  ProductApiResponse,
  ProductsApiResponse,
  CreateProductPayload,
  UpdateProductPayload,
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

// Get single product
export const getSingleProduct = async (
  storeId: string,
  productId: string,
): Promise<ProductApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/products/${productId}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  const result: ProductApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch product");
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

// Update product
export const updateProduct = async (
  storeId: string,
  productId: string,
  payload: UpdateProductPayload,
): Promise<ProductApiResponse> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/products/${productId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    },
  );

  const result: ProductApiResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update product");
  }

  return result;
};

// Delete product
export const deleteProduct = async (
  storeId: string,
  productId: string,
): Promise<void> => {
  const response = await fetch(
    `/api/admin/stores/${storeId}/products/${productId}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );

  const result: { success: boolean; message: string } =
    await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete product");
  }
};
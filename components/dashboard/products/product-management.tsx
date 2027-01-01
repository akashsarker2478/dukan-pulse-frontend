
"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  Package,
  Plus,
  Search,
  Tags,
  AlertTriangle,
  RefreshCw,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/stores/auth-store";
import { useLanguageStore } from "@/stores/language-store";
import { getTranslation } from "@/dictionaries/translations";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/api/product-api";

import { getCategories, createCategory } from "@/lib/api/category-api";

import type {
  Product,
  CreateProductPayload,
  UpdateProductPayload,
} from "@/types/product";

import type { Category } from "@/types/category";

export default function ProductManagement() {
  const selectedStore = useAuthStore((state) => state.selectedStore);
  const user = useAuthStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);

  const t = getTranslation(language).dashboard.productManagement;

  const storeId = selectedStore?.id;
  const isMerchant = user?.role === "MERCHANT";

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [apiError, setApiError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [loadedStoreId, setLoadedStoreId] = useState<string | null>(null);
  const [loadedRefreshKey, setLoadedRefreshKey] = useState<number | null>(
    null,
  );

  const isLoading =
    Boolean(storeId) &&
    (loadedStoreId !== storeId || loadedRefreshKey !== refreshKey);

  const [searchTerm, setSearchTerm] = useState("");

  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const [categoryName, setCategoryName] = useState("");

  const initialFormData = {
    name: "",
    description: "",
    sku: "",
    buyPrice: "",
    sellPrice: "",
    stock: "0",
    lowStockThreshold: "5",
    categoryId: "",
    isActive: true,
  };

  const [formData, setFormData] = useState(initialFormData);

  // Load products and categories
  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      if (!storeId) return;

      try {
        const [productResult, categoryResult] = await Promise.all([
          getProducts(storeId),
          getCategories(storeId),
        ]);

        if (cancelled) return;

        setProducts(productResult.data.data);
        setCategories(categoryResult.data);
        setApiError("");
      } catch (error) {
        if (cancelled) return;

        setApiError(
          error instanceof Error ? error.message : t.loadError,
        );
      } finally {
        if (!cancelled) {
          setLoadedStoreId(storeId);
          setLoadedRefreshKey(refreshKey);
        }
      }
    };

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [storeId, refreshKey, t.loadError]);

  // Search products
  const filteredProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(search) ||
        product.sku.toLowerCase().includes(search),
    );
  }, [products, searchTerm]);

  // Summary
  const activeProducts = products.filter(
    (product) => product.isActive,
  ).length;

  const lowStockProducts = products.filter(
    (product) => product.stock <= product.lowStockThreshold,
  ).length;

  // Form input handler
  const handleProductInputChange = (
    field: keyof typeof initialFormData,
    value: string | boolean,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Reset form
  const resetProductForm = () => {
    setFormData({ ...initialFormData });
    setEditingProduct(null);
  };

  // Refresh product list
  const refreshProducts = () => {
    setApiError("");
    setRefreshKey((previous) => previous + 1);
  };

  // Create category
  const handleCreateCategory = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!storeId || !categoryName.trim()) {
      toast.error(t.messages.requiredFields);
      return;
    }

    try {
      setIsSubmitting(true);

      const result = await createCategory(storeId, {
        name: categoryName.trim(),
      });

      setCategories((previous) => [result.data, ...previous]);

      setFormData((previous) => ({
        ...previous,
        categoryId: result.data.id,
      }));

      setCategoryName("");
      setIsCategoryDialogOpen(false);

      toast.success(t.messages.categoryCreated);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t.messages.createCategoryError,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Create product
  const handleCreateProduct = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!storeId) {
      toast.error(t.noStore);
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.sku.trim() ||
      !formData.buyPrice ||
      !formData.sellPrice ||
      !formData.categoryId
    ) {
      toast.error(t.messages.requiredFields);
      return;
    }

    const payload: CreateProductPayload = {
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      sku: formData.sku.trim(),
      buyPrice: Number(formData.buyPrice),
      sellPrice: Number(formData.sellPrice),
      stock: Number(formData.stock),
      lowStockThreshold: Number(formData.lowStockThreshold),
      categoryId: formData.categoryId,
    };

    const isValid =
      Number.isFinite(payload.buyPrice) &&
      Number.isFinite(payload.sellPrice) &&
      payload.buyPrice >= 0 &&
      payload.sellPrice >= 0 &&
      Number.isInteger(payload.stock) &&
      Number.isInteger(payload.lowStockThreshold) &&
      (payload.stock ?? 0) >= 0 &&
      (payload.lowStockThreshold ?? 0) >= 0;

    if (!isValid) {
      toast.error(t.messages.requiredFields);
      return;
    }

    try {
      setIsSubmitting(true);

      await createProduct(storeId, payload);

      toast.success(t.messages.productCreated);

      setIsProductDialogOpen(false);
      resetProductForm();
      refreshProducts();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t.messages.createProductError,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open edit dialog
  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      description: product.description ?? "",
      sku: product.sku,
      buyPrice: isMerchant ? String(product.buyPrice ?? "") : "",
      sellPrice: String(product.sellPrice),
      stock: String(product.stock),
      lowStockThreshold: String(product.lowStockThreshold),
      categoryId: product.categoryId,
      isActive: product.isActive,
    });

    setIsProductDialogOpen(true);
  };

  // Update product
  const handleUpdateProduct = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!storeId || !editingProduct) return;

    if (
      !formData.name.trim() ||
      !formData.sku.trim() ||
      !formData.sellPrice ||
      !formData.categoryId
    ) {
      toast.error(t.messages.requiredFields);
      return;
    }

    const sellPrice = Number(formData.sellPrice);
    const stock = Number(formData.stock);
    const lowStockThreshold = Number(formData.lowStockThreshold);

    if (
      !Number.isFinite(sellPrice) ||
      sellPrice < 0 ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      !Number.isInteger(lowStockThreshold) ||
      lowStockThreshold < 0
    ) {
      toast.error(t.messages.requiredFields);
      return;
    }

    const payload: UpdateProductPayload = {
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      sku: formData.sku.trim(),
      sellPrice,
      stock,
      lowStockThreshold,
      categoryId: formData.categoryId,
    };

    // Only Merchant can update Buy Price and active status
    if (isMerchant) {
      if (!formData.buyPrice) {
        toast.error(t.messages.requiredFields);
        return;
      }

      const buyPrice = Number(formData.buyPrice);

      if (!Number.isFinite(buyPrice) || buyPrice < 0) {
        toast.error(t.messages.requiredFields);
        return;
      }

      payload.buyPrice = buyPrice;
      payload.isActive = formData.isActive;
    }

    try {
      setIsSubmitting(true);

      await updateProduct(storeId, editingProduct.id, payload);

      toast.success(t.productUpdated);

      setIsProductDialogOpen(false);
      resetProductForm();
      refreshProducts();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t.updateProductError,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete product
  const handleDeleteProduct = async () => {
    if (!storeId || !deletingProduct || !isMerchant) return;

    try {
      setIsSubmitting(true);

      await deleteProduct(storeId, deletingProduct.id);

      toast.success(t.productDeleted);

      setDeletingProduct(null);
      refreshProducts();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t.deleteProductError,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // No store selected
  if (!storeId) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">{t.noStore}</p>
      </div>
    );
  }

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto mb-3 h-7 w-7 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">{t.loading}</p>
        </div>
      </div>
    );
  }

  // API error
  if (apiError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center"
      >
        <AlertTriangle className="mx-auto mb-3 h-8 w-8 text-destructive" />

        <p className="mb-4 text-sm text-destructive">{apiError}</p>

        <button
          type="button"
          onClick={refreshProducts}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          <RefreshCw className="h-4 w-4" />
          {t.retry}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setIsCategoryDialogOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium transition hover:bg-muted"
          >
            <Tags className="h-4 w-4" />
            {t.addCategory}
          </button>

          <button
            type="button"
            onClick={() => {
              resetProductForm();
              setIsProductDialogOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            {t.addProduct}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title={t.totalProducts}
          value={products.length}
          icon={<Package className="h-5 w-5" />}
        />

        <SummaryCard
          title={t.activeProducts}
          value={activeProducts}
          icon={<Tags className="h-5 w-5" />}
        />

        <SummaryCard
          title={t.lowStock}
          value={lowStockProducts}
          icon={<AlertTriangle className="h-5 w-5" />}
        />
      </div>

      {/* Product List */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold">{t.productList}</h2>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={t.searchPlaceholder}
              className="form-input pl-9"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

            <p className="text-sm text-muted-foreground">
              {products.length === 0
                ? t.noProducts
                : t.noSearchResults}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">
                    {t.table.product}
                  </th>

                  <th className="px-4 py-3 font-medium">
                    {t.table.sku}
                  </th>

                  <th className="px-4 py-3 font-medium">
                    {t.table.category}
                  </th>

                  {isMerchant && (
                    <th className="px-4 py-3 font-medium">
                      {t.table.buyPrice}
                    </th>
                  )}

                  <th className="px-4 py-3 font-medium">
                    {t.table.sellPrice}
                  </th>

                  <th className="px-4 py-3 font-medium">
                    {t.table.stock}
                  </th>

                  <th className="px-4 py-3 font-medium">
                    {t.table.status}
                  </th>

                  <th className="px-4 py-3 font-medium">
                    {t.actions}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredProducts.map((product) => {
                  const category = categories.find(
                    (item) => item.id === product.categoryId,
                  );

                  const isLowStock =
                    product.stock <= product.lowStockThreshold;

                  return (
                    <tr
                      key={product.id}
                      className="transition hover:bg-muted/30"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium">{product.name}</p>

                        {product.description && (
                          <p className="mt-1 max-w-48 truncate text-xs text-muted-foreground">
                            {product.description}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3 text-muted-foreground">
                        {product.sku}
                      </td>

                      <td className="px-4 py-3">
                        {category?.name ?? "—"}
                      </td>

                      {isMerchant && (
                        <td className="px-4 py-3">
                          {product.buyPrice ?? "—"}
                        </td>
                      )}

                      <td className="px-4 py-3 font-medium">
                        {product.sellPrice}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={
                            isLowStock ? "font-medium text-destructive" : ""
                          }
                        >
                          {product.stock}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                            !product.isActive
                              ? "bg-muted text-muted-foreground"
                              : isLowStock
                                ? "bg-destructive/10 text-destructive"
                                : "bg-emerald-500/10 text-emerald-600"
                          }`}
                        >
                          {!product.isActive
                            ? t.status.inactive
                            : isLowStock
                              ? t.status.low
                              : t.status.active}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(product)}
                            title={t.editProduct}
                            aria-label={t.editProduct}
                            className="rounded-lg p-2 text-primary transition hover:bg-primary/10"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>

                          {isMerchant && (
                            <button
                              type="button"
                              onClick={() => setDeletingProduct(product)}
                              title={t.deleteProduct}
                              aria-label={t.deleteProduct}
                              className="rounded-lg p-2 text-destructive transition hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Dialog */}
      {isProductDialogOpen && (
        <DialogWrapper
          title={editingProduct ? t.editProduct : t.addProduct}
          onClose={() => {
            if (isSubmitting) return;

            setIsProductDialogOpen(false);
            resetProductForm();
          }}
        >
          <form
            onSubmit={
              editingProduct ? handleUpdateProduct : handleCreateProduct
            }
            className="space-y-4"
          >
            <FormField label={t.form.productName}>
              <input
                required
                value={formData.name}
                onChange={(event) =>
                  handleProductInputChange("name", event.target.value)
                }
                className="form-input"
                placeholder={t.form.productName}
              />
            </FormField>

            <FormField label={t.form.description}>
              <textarea
                value={formData.description}
                onChange={(event) =>
                  handleProductInputChange("description", event.target.value)
                }
                rows={2}
                maxLength={500}
                className="form-input resize-none"
                placeholder={t.form.description}
              />
            </FormField>

            <FormField label={t.form.sku}>
              <input
                required
                value={formData.sku}
                onChange={(event) =>
                  handleProductInputChange("sku", event.target.value)
                }
                className="form-input"
                placeholder={t.form.sku}
              />
            </FormField>

            {/* Buy Price:
                Merchant can view and edit.
                Staff can view only during product creation.
                Staff cannot view it during editing. */}
            {(!editingProduct || isMerchant) && (
              <div className="grid grid-cols-2 gap-3">
                <FormField label={t.form.buyPrice}>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.buyPrice}
                    onChange={(event) =>
                      handleProductInputChange("buyPrice", event.target.value)
                    }
                    className="form-input"
                    placeholder="0"
                  />
                </FormField>

                <FormField label={t.form.sellPrice}>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.sellPrice}
                    onChange={(event) =>
                      handleProductInputChange("sellPrice", event.target.value)
                    }
                    className="form-input"
                    placeholder="0"
                  />
                </FormField>
              </div>
            )}

            {/* Staff edit form: Sell Price only */}
            {editingProduct && !isMerchant && (
              <FormField label={t.form.sellPrice}>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.sellPrice}
                  onChange={(event) =>
                    handleProductInputChange("sellPrice", event.target.value)
                  }
                  className="form-input"
                  placeholder="0"
                />
              </FormField>
            )}

            <div className="grid grid-cols-2 gap-3">
              <FormField label={t.form.stock}>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={formData.stock}
                  onChange={(event) =>
                    handleProductInputChange("stock", event.target.value)
                  }
                  className="form-input"
                />
              </FormField>

              <FormField label={t.form.lowStockThreshold}>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={formData.lowStockThreshold}
                  onChange={(event) =>
                    handleProductInputChange(
                      "lowStockThreshold",
                      event.target.value,
                    )
                  }
                  className="form-input"
                />
              </FormField>
            </div>

            <FormField label={t.form.category}>
              <select
                required
                value={formData.categoryId}
                onChange={(event) =>
                  handleProductInputChange("categoryId", event.target.value)
                }
                className="form-input"
              >
                <option value="">{t.form.selectCategory}</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </FormField>

            {/* Only Merchant can change product status */}
            {isMerchant && editingProduct && (
              <FormField label={t.table.status}>
                <select
                  value={formData.isActive ? "active" : "inactive"}
                  onChange={(event) =>
                    handleProductInputChange(
                      "isActive",
                      event.target.value === "active",
                    )
                  }
                  className="form-input"
                >
                  <option value="active">{t.status.active}</option>
                  <option value="inactive">{t.status.inactive}</option>
                </select>
              </FormField>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setIsProductDialogOpen(false);
                  resetProductForm();
                }}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-50"
              >
                {t.form.cancel}
              </button>

              <button
                type="submit"
                disabled={isSubmitting || categories.length === 0}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? editingProduct
                    ? t.updating
                    : t.form.saving
                  : editingProduct
                    ? t.update
                    : t.form.save}
              </button>
            </div>
          </form>
        </DialogWrapper>
      )}

      {/* Add Category Dialog */}
      {isCategoryDialogOpen && (
        <DialogWrapper
          title={t.addCategory}
          onClose={() => {
            if (isSubmitting) return;
            setIsCategoryDialogOpen(false);
          }}
        >
          <form onSubmit={handleCreateCategory} className="space-y-4">
            <FormField label={t.form.categoryName}>
              <input
                required
                autoFocus
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                className="form-input"
                placeholder={t.form.categoryName}
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setIsCategoryDialogOpen(false)}
                className="rounded-lg border border-border px-4 py-2 text-sm"
              >
                {t.form.cancel}
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
              >
                {isSubmitting ? t.form.saving : t.form.saveCategory}
              </button>
            </div>
          </form>
        </DialogWrapper>
      )}

      {/* Delete Confirmation Dialog */}
      {deletingProduct && (
        <DialogWrapper
          title={t.deleteConfirmTitle}
          onClose={() => {
            if (!isSubmitting) setDeletingProduct(null);
          }}
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-destructive/10 p-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
              </div>

              <div>
                <p className="font-medium">{deletingProduct.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.deleteConfirmDescription}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setDeletingProduct(null)}
                className="rounded-lg border border-border px-4 py-2 text-sm"
              >
                {t.form.cancel}
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleDeleteProduct}
                className="inline-flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                {isSubmitting ? t.deleting : t.confirmDelete}
              </button>
            </div>
          </div>
        </DialogWrapper>
      )}
    </div>
  );
}

// Summary Card
function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <span className="text-primary">{icon}</span>
      </div>

      <p className="mt-3 text-2xl font-bold tabular-nums">{value}</p>
    </div>
  );
}

// Form Field
function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

// Dialog Wrapper
function DialogWrapper({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

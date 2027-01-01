import AuthGuard from "@/components/auth/auth-guard";
import ProductManagement from "@/components/dashboard/products/product-management";

export default function MerchantProductsPage() {
  return (
    <AuthGuard>
      <ProductManagement />
    </AuthGuard>
  );
}
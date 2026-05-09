"use client";

import { useState } from "react";
import { ProductForm } from "@/components/products/product-form";
import { ProductList } from "@/components/products/product-list";
import { useProducts } from "@/hooks/use-products";
import { Product } from "@/types/product";

export default function ProductsPage() {
  const { products, addProduct, updateProduct, removeProduct, isLoaded } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  if (!isLoaded) {
    return <p className="text-sm text-[var(--text-soft)]">Carregando produtos...</p>;
  }

  return (
    <div className="space-y-4">
      <section>
        <h1 className="title-font text-4xl text-[var(--text-main)]">Cadastrar produtos</h1>
        <p className="text-sm text-[var(--text-soft)]">Gerencie os chopps e os valores usados nos pedidos.</p>
      </section>

      <ProductForm
        key={editingProduct?.id ?? "create"}
        editingProduct={editingProduct}
        onCreate={(name, price) => addProduct({ name, price })}
        onUpdate={(id, name, price) => {
          updateProduct(id, { name, price });
          setEditingProduct(null);
        }}
        onCancelEdit={() => setEditingProduct(null)}
      />

      <ProductList
        products={products}
        onEdit={(product) => setEditingProduct(product)}
        onDelete={(id) => {
          removeProduct(id);
          if (editingProduct?.id === id) {
            setEditingProduct(null);
          }
        }}
      />
    </div>
  );
}

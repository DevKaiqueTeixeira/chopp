"use client";

import { defaultProducts } from "@/data/default-products";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Product, ProductInput } from "@/types/product";

const PRODUCTS_KEY = "chopperia:products";

export const useProducts = () => {
  const { value: products, setValue: setProducts, isLoaded } = useLocalStorage<Product[]>(
    PRODUCTS_KEY,
    defaultProducts,
  );

  const addProduct = (input: ProductInput) => {
    const normalizedName = input.name.trim();
    if (!normalizedName) return;

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: normalizedName,
      price: input.price,
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id: string, input: ProductInput) => {
    const normalizedName = input.name.trim();
    if (!normalizedName) return;

    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              name: normalizedName,
              price: input.price,
            }
          : product,
      ),
    );
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return {
    products,
    addProduct,
    updateProduct,
    removeProduct,
    isLoaded,
  };
};

import { Product } from "@/types/product";

export const calculateOrderTotal = (
  products: Product[],
  quantities: Record<string, number>,
): number => {
  return products.reduce((acc, product) => {
    const quantity = quantities[product.id] ?? 0;
    return acc + product.price * quantity;
  }, 0);
};

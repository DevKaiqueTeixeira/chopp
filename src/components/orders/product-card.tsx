import { QuantityStepper } from "@/components/orders/quantity-stepper";
import { formatCurrency } from "@/lib/currency";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onQuantityChange: (value: number) => void;
};

export const ProductCard = ({ product, quantity, onQuantityChange }: ProductCardProps) => {
  return (
    <article className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.24)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--text-main)]">{product.name}</h3>
          <p className="text-sm text-[var(--text-soft)]">{formatCurrency(product.price)}</p>
        </div>

        <QuantityStepper value={quantity} onChange={onQuantityChange} />
      </div>
    </article>
  );
};

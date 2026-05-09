import { formatCurrency } from "@/lib/currency";
import { Product } from "@/types/product";

type ProductListProps = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
};

export const ProductList = ({ products, onEdit, onDelete }: ProductListProps) => {
  return (
    <section className="space-y-3 rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
      <h2 className="title-font text-3xl text-[var(--text-main)]">Produtos cadastrados</h2>

      <div className="space-y-2">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-[var(--text-main)]">{product.name}</p>
                <p className="text-sm text-[var(--text-soft)]">{formatCurrency(product.price)}</p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                  className="rounded-lg border border-[#6a5243] bg-[#1f1815] px-2 py-1 text-xs font-semibold text-[var(--text-main)]"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(product.id)}
                  className="rounded-lg border border-[#8a4e3b] bg-[#2d1d18] px-2 py-1 text-xs font-semibold text-[#f2ba9f]"
                >
                  Excluir
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

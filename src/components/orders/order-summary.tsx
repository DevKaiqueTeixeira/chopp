import { formatCurrency } from "@/lib/currency";
import { OrderItem } from "@/types/order";

type OrderSummaryProps = {
  items: OrderItem[];
  total: number;
  onFinalize: () => void;
  message?: string;
  error?: string;
};

export const OrderSummary = ({ items, total, onFinalize, message, error }: OrderSummaryProps) => {
  const hasItems = items.length > 0;

  return (
    <section className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--text-soft)]">Resumo</p>
        <p className="title-font text-3xl text-[var(--text-main)]">{formatCurrency(total)}</p>
      </div>

      <div className="mt-3 space-y-2">
        {hasItems ? (
          items.map((item) => (
            <div key={item.productId} className="flex items-center justify-between text-sm">
              <p className="text-[var(--text-main)]">
                {item.quantity}x {item.productName}
              </p>
              <p className="font-semibold text-[var(--text-main)]">{formatCurrency(item.subtotal)}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-[var(--text-soft)]">Adicione produtos para montar o pedido.</p>
        )}
      </div>

      <button
        type="button"
        onClick={onFinalize}
        className="mt-4 w-full rounded-xl bg-[var(--brand)] px-4 py-3 text-sm font-bold uppercase tracking-wide text-[#2b1a0d] transition hover:bg-[var(--brand-strong)] hover:text-[#f8ead2] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={!hasItems}
      >
        Finalizar pedido
      </button>

      {message ? <p className="mt-3 text-sm font-semibold text-[var(--ok)]">{message}</p> : null}
      {error ? <p className="mt-3 text-sm font-semibold text-[var(--danger)]">{error}</p> : null}
    </section>
  );
};

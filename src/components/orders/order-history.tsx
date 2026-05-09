import { formatCurrency } from "@/lib/currency";
import { Order } from "@/types/order";

type OrderHistoryProps = {
  orders: Order[];
};

export const OrderHistory = ({ orders }: OrderHistoryProps) => {
  const latestOrders = orders.slice(0, 8);

  return (
    <section className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
      <h2 className="title-font text-3xl text-[var(--text-main)]">Historico de pedidos finalizados</h2>

      <div className="mt-3 space-y-2">
        {latestOrders.length === 0 ? (
          <p className="text-sm text-[var(--text-soft)]">Nenhum pedido finalizado ainda.</p>
        ) : (
          latestOrders.map((order) => (
            <article key={order.id} className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-soft)]">Conta finalizada</p>
                <p className="text-sm font-bold text-[var(--text-main)]">{formatCurrency(order.total)}</p>
              </div>

              <p className="mt-1 text-sm text-[var(--text-main)]">
                {order.customerName ? `Cliente: ${order.customerName}` : "Pagamento no ato"}
              </p>

              <p className="mt-1 text-xs text-[var(--text-soft)]">Itens: {order.items.length}</p>
              <p className="text-xs text-[var(--text-soft)]">
                Fechado em: {new Date(order.closedAt ?? order.createdAt).toLocaleString("pt-BR")}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
};

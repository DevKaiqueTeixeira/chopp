import { formatCurrency } from "@/lib/currency";
import { Order } from "@/types/order";

type SalesSummaryProps = {
  closedOrders: Order[];
  openOrdersCount: number;
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onClearDateFilter: () => void;
};

type DailyData = {
  date: string;
  sales: number;
  revenue: number;
};

export const SalesSummary = ({
  closedOrders,
  openOrdersCount,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onClearDateFilter,
}: SalesSummaryProps) => {
  const isFiltering = Boolean(startDate || endDate);
  const totalRevenue = closedOrders.reduce((acc, order) => acc + order.total, 0);
  const ticketMedio = closedOrders.length > 0 ? totalRevenue / closedOrders.length : 0;

  const productMap = new Map<string, { name: string; quantity: number }>();

  for (const order of closedOrders) {
    for (const item of order.items) {
      const current = productMap.get(item.productId);
      if (!current) {
        productMap.set(item.productId, {
          name: item.productName,
          quantity: item.quantity,
        });
        continue;
      }

      productMap.set(item.productId, {
        ...current,
        quantity: current.quantity + item.quantity,
      });
    }
  }

  const topProduct = [...productMap.values()].sort((a, b) => b.quantity - a.quantity)[0];

  const dailyMap = new Map<string, DailyData>();

  for (const order of closedOrders) {
    const dateKey = new Date(order.closedAt ?? order.createdAt).toLocaleDateString("pt-BR");
    const existing = dailyMap.get(dateKey);

    if (!existing) {
      dailyMap.set(dateKey, {
        date: dateKey,
        sales: 1,
        revenue: order.total,
      });
      continue;
    }

    dailyMap.set(dateKey, {
      ...existing,
      sales: existing.sales + 1,
      revenue: existing.revenue + order.total,
    });
  }

  const salesByDate = [...dailyMap.values()].reverse();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
        <h1 className="title-font text-4xl text-[var(--text-main)]">Resumo</h1>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-soft)]">
            Data inicial
            <input
              type="date"
              value={startDate}
              onChange={(event) => onStartDateChange(event.target.value)}
              className="mt-1 w-full rounded-lg border border-[#6a5041] bg-[#1a1411] px-2 py-2 text-sm text-[var(--text-main)]"
            />
          </label>

          <label className="text-xs font-semibold uppercase tracking-wide text-[var(--text-soft)]">
            Data final
            <input
              type="date"
              value={endDate}
              onChange={(event) => onEndDateChange(event.target.value)}
              className="mt-1 w-full rounded-lg border border-[#6a5041] bg-[#1a1411] px-2 py-2 text-sm text-[var(--text-main)]"
            />
          </label>

          <button
            type="button"
            onClick={onClearDateFilter}
            className="self-end rounded-lg border border-[#6a5243] bg-[#1f1815] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-main)] disabled:opacity-50"
            disabled={!isFiltering}
          >
            Limpar filtro
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <article className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
            <p className="text-[var(--text-soft)]">Vendas fechadas</p>
            <p className="title-font text-3xl text-[var(--text-main)]">{closedOrders.length}</p>
          </article>

          <article className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
            <p className="text-[var(--text-soft)]">Pedidos abertos</p>
            <p className="title-font text-3xl text-[var(--text-main)]">{openOrdersCount}</p>
          </article>

          <article className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
            <p className="text-[var(--text-soft)]">Ticket medio</p>
            <p className="text-lg font-bold text-[var(--text-main)]">{formatCurrency(ticketMedio)}</p>
          </article>

          <article className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
            <p className="text-[var(--text-soft)]">Produto mais vendido</p>
            <p className="text-sm font-bold text-[var(--text-main)]">
              {topProduct ? `${topProduct.name} (${topProduct.quantity})` : "Sem dados"}
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-soft)]">
          Quantidade vendida por data
        </h2>

        <div className="mt-3 space-y-2">
          {salesByDate.length === 0 ? (
            <p className="text-sm text-[var(--text-soft)]">
              {isFiltering ? "Sem vendas no periodo filtrado." : "Nenhuma venda finalizada ainda."}
            </p>
          ) : (
            salesByDate.map((day) => (
              <article key={day.date} className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-[var(--text-main)]">{day.date}</p>
                  <p className="text-sm text-[var(--text-soft)]">{day.sales} vendas</p>
                </div>
                <p className="mt-1 text-sm font-bold text-[var(--text-main)]">{formatCurrency(day.revenue)}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

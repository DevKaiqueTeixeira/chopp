"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/orders/product-card";
import { useOrders } from "@/hooks/use-orders";
import { useProducts } from "@/hooks/use-products";
import { formatCurrency } from "@/lib/currency";
import { OrderItem } from "@/types/order";

type DraftByOrder = Record<string, Record<string, number>>;

export const OpenOrdersManager = () => {
  const { products, isLoaded: productsLoaded } = useProducts();
  const {
    openOrders,
    addItemsToOpenOrder,
    finalizeOpenOrder,
    isLoaded: ordersLoaded,
  } = useOrders();

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<DraftByOrder>({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectedOrder = useMemo(
    () => openOrders.find((order) => order.id === selectedOrderId) ?? null,
    [openOrders, selectedOrderId],
  );

  const selectedDraft = selectedOrderId ? drafts[selectedOrderId] ?? {} : {};

  const handleQuantityChange = (productId: string, value: number) => {
    if (!selectedOrderId) return;

    setDrafts((prev) => ({
      ...prev,
      [selectedOrderId]: {
        ...(prev[selectedOrderId] ?? {}),
        [productId]: Math.max(0, Math.min(99, value)),
      },
    }));
  };

  const handleAddProducts = () => {
    setMessage("");
    setError("");

    if (!selectedOrderId || !selectedOrder) {
      setError("Selecione um pedido aberto.");
      return;
    }

    const items: OrderItem[] = products
      .map((product) => {
        const quantity = selectedDraft[product.id] ?? 0;
        const subtotal = quantity * product.price;

        return {
          productId: product.id,
          productName: product.name,
          quantity,
          unitPrice: product.price,
          subtotal,
        };
      })
      .filter((item) => item.quantity > 0);

    if (items.length === 0) {
      setError("Adicione pelo menos 1 item para atualizar o pedido.");
      return;
    }

    addItemsToOpenOrder(selectedOrderId, items);

    setDrafts((prev) => ({
      ...prev,
      [selectedOrderId]: {},
    }));
    setMessage("Itens adicionados ao pedido aberto.");
  };

  const handleFinalize = () => {
    setMessage("");
    setError("");

    if (!selectedOrderId || !selectedOrder) {
      setError("Selecione um pedido aberto.");
      return;
    }

    finalizeOpenOrder(selectedOrderId);
    setSelectedOrderId(null);
    setMessage(`Conta finalizada em ${new Date().toLocaleString("pt-BR")}.`);
  };

  const isReady = productsLoaded && ordersLoaded;

  if (!isReady) {
    return <p className="text-sm text-[var(--text-soft)]">Carregando pedidos abertos...</p>;
  }

  return (
    <div className="space-y-4">
      <section>
        <h1 className="title-font text-4xl text-[var(--text-main)]">Visualizar pedidos abertos</h1>
        <p className="text-sm text-[var(--text-soft)]">Adicione mais produtos ou finalize a conta.</p>
      </section>

      <section className="space-y-2 rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-soft)]">Pedidos em aberto</h2>

        {openOrders.length === 0 ? (
          <p className="text-sm text-[var(--text-soft)]">Nenhum pedido aberto no momento.</p>
        ) : (
          openOrders.map((order) => {
            const selected = selectedOrderId === order.id;

            return (
              <article key={order.id} className="rounded-xl border border-[#6a5243] bg-[var(--surface-strong)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[var(--text-main)]">{order.customerName ?? "Sem identificacao"}</p>
                    <p className="text-xs text-[var(--text-soft)]">
                      {new Date(order.createdAt).toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[var(--text-main)]">{formatCurrency(order.total)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`mt-3 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wide ${
                    selected
                      ? "bg-[var(--brand)] text-[#2b1a0d]"
                      : "border border-[#6a5243] bg-[#1f1815] text-[var(--text-main)]"
                  }`}
                >
                  {selected ? "Selecionado" : "Selecionar"}
                </button>
              </article>
            );
          })
        )}
      </section>

      {selectedOrder ? (
        <section className="space-y-3 rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--text-soft)]">Pedido selecionado</p>
            <p className="title-font text-3xl text-[var(--text-main)]">{formatCurrency(selectedOrder.total)}</p>
          </div>

          <div className="space-y-1 text-sm text-[var(--text-main)]">
            {selectedOrder.items.map((item) => (
              <p key={item.productId}>
                {item.quantity}x {item.productName}
              </p>
            ))}
          </div>

          <p className="text-sm font-semibold text-[var(--text-main)]">Adicionar produtos ao pedido</p>

          <div className="space-y-2">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={selectedDraft[product.id] ?? 0}
                onQuantityChange={(value) => handleQuantityChange(product.id, value)}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAddProducts}
              className="flex-1 rounded-xl border border-[#6a5243] bg-[#1f1815] px-4 py-3 text-sm font-bold uppercase tracking-wide text-[var(--text-main)]"
            >
              Adicionar produtos
            </button>
            <button
              type="button"
              onClick={handleFinalize}
              className="flex-1 rounded-xl bg-[var(--brand)] px-4 py-3 text-sm font-bold uppercase tracking-wide text-[#2b1a0d] hover:bg-[var(--brand-strong)] hover:text-[#f8ead2]"
            >
              Finalizar conta
            </button>
          </div>

          {message ? <p className="text-sm font-semibold text-[var(--ok)]">{message}</p> : null}
          {error ? <p className="text-sm font-semibold text-[var(--danger)]">{error}</p> : null}
        </section>
      ) : null}
    </div>
  );
};

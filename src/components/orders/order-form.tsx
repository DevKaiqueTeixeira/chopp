"use client";

import { useMemo, useState } from "react";
import { OpenTabFields } from "@/components/orders/open-tab-fields";
import { OrderSummary } from "@/components/orders/order-summary";
import { ProductCard } from "@/components/orders/product-card";
import { TopSalesPanel } from "@/components/orders/top-sales-panel";
import { useOrders } from "@/hooks/use-orders";
import { useProducts } from "@/hooks/use-products";
import { calculateOrderTotal } from "@/lib/order-total";
import { OrderItem } from "@/types/order";

export const OrderForm = () => {
  const { products, isLoaded: productsLoaded } = useProducts();
  const { addOrder, salesCount, totalRevenue, isLoaded: ordersLoaded } = useOrders();

  const [showBalance, setShowBalance] = useState(true);
  const [keepOpen, setKeepOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [nameError, setNameError] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const items = useMemo<OrderItem[]>(() => {
    return products
      .map((product) => {
        const quantity = quantities[product.id] ?? 0;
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
  }, [products, quantities]);

  const total = useMemo(() => calculateOrderTotal(products, quantities), [products, quantities]);

  const handleQuantityChange = (productId: string, value: number) => {
    setQuantities((prev) => ({ ...prev, [productId]: Math.max(0, Math.min(99, value)) }));
  };

  const clearOrder = () => {
    const reset: Record<string, number> = {};
    for (const product of products) {
      reset[product.id] = 0;
    }
    setQuantities(reset);
    setKeepOpen(false);
    setCustomerName("");
    setNameError("");
  };

  const handleFinalizeOrder = () => {
    setFeedbackMessage("");
    setFeedbackError("");

    if (items.length === 0) {
      setFeedbackError("Selecione pelo menos 1 item para finalizar o pedido.");
      return;
    }

    if (keepOpen && !customerName.trim()) {
      setNameError("Informe um nome para deixar a conta em aberto.");
      return;
    }

    const savedOrder = addOrder({
      items,
      keepOpen,
      customerName: keepOpen ? customerName.trim() : undefined,
      total,
    });

    clearOrder();
    const orderDate = new Date(savedOrder.createdAt).toLocaleString("pt-BR");
    setFeedbackMessage(`Pedido finalizado em ${orderDate}.`);
  };

  const isReady = productsLoaded && ordersLoaded;

  if (!isReady) {
    return <p className="text-sm text-[var(--text-soft)]">Carregando painel...</p>;
  }

  return (
    <div className="space-y-4">
      <TopSalesPanel
        totalRevenue={totalRevenue}
        salesCount={salesCount}
        showBalance={showBalance}
        onToggleBalance={() => setShowBalance((prev) => !prev)}
      />

      <section className="space-y-3">
        <h1 className="title-font text-4xl text-[var(--text-main)]">Cadastrar pedidos</h1>
      </section>

      <section className="space-y-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={quantities[product.id] ?? 0}
            onQuantityChange={(value) => handleQuantityChange(product.id, value)}
          />
        ))}
      </section>

      <OpenTabFields
        keepOpen={keepOpen}
        customerName={customerName}
        onKeepOpenChange={(value) => {
          setKeepOpen(value);
          setNameError("");
        }}
        onCustomerNameChange={(value) => {
          setCustomerName(value);
          setNameError("");
        }}
        error={nameError}
      />

      <OrderSummary
        items={items}
        total={total}
        onFinalize={handleFinalizeOrder}
        message={feedbackMessage}
        error={feedbackError}
      />
    </div>
  );
};

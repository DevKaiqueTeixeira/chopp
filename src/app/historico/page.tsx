"use client";

import { OrderHistory } from "@/components/orders/order-history";
import { TopSalesPanel } from "@/components/orders/top-sales-panel";
import { useOrders } from "@/hooks/use-orders";
import { useState } from "react";

export default function HistoryPage() {
  const { closedOrders, salesCount, totalRevenue, isLoaded } = useOrders();
  const [showBalance, setShowBalance] = useState(true);

  if (!isLoaded) {
    return <p className="text-sm text-[var(--text-soft)]">Carregando historico...</p>;
  }

  return (
    <div className="space-y-4">
      <TopSalesPanel
        totalRevenue={totalRevenue}
        salesCount={salesCount}
        showBalance={showBalance}
        onToggleBalance={() => setShowBalance((prev) => !prev)}
      />

      <OrderHistory orders={closedOrders} />
    </div>
  );
}

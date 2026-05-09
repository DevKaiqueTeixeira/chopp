"use client";

import { useMemo, useState } from "react";
import { SalesSummary } from "@/components/orders/sales-summary";
import { TopSalesPanel } from "@/components/orders/top-sales-panel";
import { useOrders } from "@/hooks/use-orders";

export default function SummaryPage() {
  const { closedOrders, openOrders, isLoaded } = useOrders();
  const [showBalance, setShowBalance] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredClosedOrders = useMemo(() => {
    if (!startDate && !endDate) {
      return closedOrders;
    }

    return closedOrders.filter((order) => {
      const date = new Date(order.closedAt ?? order.createdAt);

      if (startDate) {
        const start = new Date(`${startDate}T00:00:00`);
        if (date < start) return false;
      }

      if (endDate) {
        const end = new Date(`${endDate}T23:59:59`);
        if (date > end) return false;
      }

      return true;
    });
  }, [closedOrders, startDate, endDate]);

  const salesCount = filteredClosedOrders.length;
  const totalRevenue = filteredClosedOrders.reduce((acc, order) => acc + order.total, 0);

  if (!isLoaded) {
    return <p className="text-sm text-[var(--text-soft)]">Carregando resumo...</p>;
  }

  return (
    <div className="space-y-4">
      <TopSalesPanel
        totalRevenue={totalRevenue}
        salesCount={salesCount}
        showBalance={showBalance}
        onToggleBalance={() => setShowBalance((prev) => !prev)}
      />

      <SalesSummary
        closedOrders={filteredClosedOrders}
        openOrdersCount={openOrders.length}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onClearDateFilter={() => {
          setStartDate("");
          setEndDate("");
        }}
      />
    </div>
  );
}

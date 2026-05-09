"use client";

import { useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { CreateOrderInput, Order } from "@/types/order";

const ORDERS_KEY = "chopperia:orders";

export const useOrders = () => {
  const { value: orders, setValue: setOrders, isLoaded } = useLocalStorage<Order[]>(ORDERS_KEY, []);

  const normalizedOrders = useMemo(
    () =>
      orders.map((order) => {
        if (order.status) {
          return order;
        }

        const status: Order["status"] = order.keepOpen ? "open" : "closed";

        return {
          ...order,
          status,
          closedAt: status === "closed" ? order.createdAt : undefined,
        };
      }),
    [orders],
  );

  const addOrder = (input: CreateOrderInput) => {
    const isOpen = input.keepOpen;

    const newOrder: Order = {
      id: crypto.randomUUID(),
      items: input.items,
      keepOpen: input.keepOpen,
      customerName: input.customerName,
      total: input.total,
      status: isOpen ? "open" : "closed",
      createdAt: new Date().toISOString(),
      closedAt: isOpen ? undefined : new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    return newOrder;
  };

  const addItemsToOpenOrder = (orderId: string, items: CreateOrderInput["items"]) => {
    if (items.length === 0) return;

    setOrders((prev) =>
      prev.map((order) => {
        const currentStatus = order.status ?? (order.keepOpen ? "open" : "closed");
        if (order.id !== orderId || currentStatus !== "open") {
          return order;
        }

        const mergedItems = [...order.items];

        for (const item of items) {
          const existingIndex = mergedItems.findIndex((current) => current.productId === item.productId);

          if (existingIndex === -1) {
            mergedItems.push(item);
            continue;
          }

          const existing = mergedItems[existingIndex];
          const quantity = existing.quantity + item.quantity;
          const unitPrice = item.unitPrice;

          mergedItems[existingIndex] = {
            ...existing,
            quantity,
            unitPrice,
            subtotal: quantity * unitPrice,
          };
        }

        const total = mergedItems.reduce((acc, current) => acc + current.subtotal, 0);

        return {
          ...order,
          items: mergedItems,
          total,
        };
      }),
    );
  };

  const finalizeOpenOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        const currentStatus = order.status ?? (order.keepOpen ? "open" : "closed");

        if (order.id !== orderId || currentStatus !== "open") {
          return order;
        }

        return {
          ...order,
          status: "closed",
          keepOpen: false,
          closedAt: new Date().toISOString(),
        };
      }),
    );
  };

  const closedOrders = useMemo(
    () => normalizedOrders.filter((order) => order.status === "closed"),
    [normalizedOrders],
  );
  const openOrders = useMemo(
    () => normalizedOrders.filter((order) => order.status === "open"),
    [normalizedOrders],
  );
  const salesCount = closedOrders.length;

  const totalRevenue = useMemo(
    () => closedOrders.reduce((acc, order) => acc + order.total, 0),
    [closedOrders],
  );

  return {
    orders: normalizedOrders,
    closedOrders,
    openOrders,
    addOrder,
    addItemsToOpenOrder,
    finalizeOpenOrder,
    salesCount,
    totalRevenue,
    isLoaded,
  };
};

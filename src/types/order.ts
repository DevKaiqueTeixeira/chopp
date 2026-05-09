export type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

export type Order = {
  id: string;
  items: OrderItem[];
  keepOpen: boolean;
  customerName?: string;
  total: number;
  status: "open" | "closed";
  createdAt: string;
  closedAt?: string;
};

export type CreateOrderInput = {
  items: OrderItem[];
  keepOpen: boolean;
  customerName?: string;
  total: number;
};

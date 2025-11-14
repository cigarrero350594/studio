export type Order = {
  id: string;
  retailer: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: { sku: string; name: string; quantity: number; price: number }[];
};

export type Delivery = {
  id: string;
  orderId: string;
  retailer: string;
  carrier: string;
  trackingNumber: string;
  status: 'In Transit' | 'Delivered' | 'Delayed';
  estimatedDelivery: string;
};

export type Product = {
  sku: string;
  name: string;
  category: string;
  onHand: number;
  onOrder: number;
  rotation: number; // days to sell
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
};

export type Alert = {
  id: string;
  type: 'Low Stock' | 'Slow Moving';
  message: string;
  productName: string;
  sku: string;
};

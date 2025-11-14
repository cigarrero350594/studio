import type { Order, Delivery, Product, Alert } from '@/lib/types';

export const kpiData = {
  totalRevenue: 1250345.89,
  ordersThisMonth: 178,
  inventoryValue: 750234.50,
};

export const orders: Order[] = [
  { id: 'ORD-001', retailer: 'Pro Retailers', date: '2023-10-26', status: 'Delivered', total: 8500.00, items: [{ sku: '1.602-963.0', name: 'K 7 Premium Smart Control', quantity: 10, price: 850 }] },
  { id: 'ORD-002', retailer: 'Home Essentials', date: '2023-10-25', status: 'Shipped', total: 4500.50, items: [{ sku: '1.673-000.0', name: 'K 2 Universal Edition', quantity: 50, price: 90.01 }] },
  { id: 'ORD-003', retailer: 'BuildIt Mart', date: '2023-10-25', status: 'Pending', total: 12000.00, items: [{ sku: '1.324-590.0', name: 'K 5 Power Control', quantity: 30, price: 400 }] },
  { id: 'ORD-004', retailer: 'Super Tools', date: '2023-10-24', status: 'Delivered', total: 2400.75, items: [{ sku: '1.676-061.0', name: 'K 3 Power Control', quantity: 15, price: 160.05 }] },
  { id: 'ORD-005', retailer: 'Pro Retailers', date: '2023-10-22', status: 'Cancelled', total: 5600.00, items: [{ sku: '1.676-061.0', name: 'K 3 Power Control', quantity: 35, price: 160 }] },
  { id: 'ORD-006', retailer: 'DIY Center', date: '2023-10-21', status: 'Delivered', total: 980.00, items: [{ sku: '1.328-100.0', name: 'WD 3 S V-17/4/20', quantity: 7, price: 140 }] },
  { id: 'ORD-007', retailer: 'Home Essentials', date: '2023-10-20', status: 'Shipped', total: 15000.00, items: [{ sku: '1.602-963.0', name: 'K 7 Premium Smart Control', quantity: 17, price: 882.35 }] },
  { id: 'ORD-008', retailer: 'BuildIt Mart', date: '2023-10-19', status: 'Pending', total: 3250.00, items: [{ sku: '1.324-590.0', name: 'K 5 Power Control', quantity: 8, price: 406.25 }] },
];

export const deliveries: Delivery[] = [
  { id: 'DEL-001', orderId: 'ORD-002', retailer: 'Home Essentials', carrier: 'FedEx', trackingNumber: 'FX123456789', status: 'In Transit', estimatedDelivery: '2023-10-28' },
  { id: 'DEL-002', orderId: 'ORD-001', retailer: 'Pro Retailers', carrier: 'UPS', trackingNumber: 'UPS987654321', status: 'Delivered', estimatedDelivery: '2023-10-27' },
  { id: 'DEL-003', orderId: 'ORD-004', retailer: 'Super Tools', carrier: 'DHL', trackingNumber: 'DHL567891234', status: 'Delivered', estimatedDelivery: '2023-10-26' },
  { id: 'DEL-004', orderId: 'ORD-007', retailer: 'Home Essentials', carrier: 'FedEx', trackingNumber: 'FX987651234', status: 'In Transit', estimatedDelivery: '2023-10-29' },
  { id: 'DEL-005', orderId: 'ORD-006', retailer: 'DIY Center', carrier: 'UPS', trackingNumber: 'UPS123987456', status: 'Delivered', estimatedDelivery: '2023-10-23' },
];

export const inventory: Product[] = [
  { sku: '1.602-963.0', name: 'K 7 Premium Smart Control', category: 'Pressure Washer', onHand: 25, onOrder: 10, rotation: 30, status: 'In Stock' },
  { sku: '1.324-590.0', name: 'K 5 Power Control', category: 'Pressure Washer', onHand: 8, onOrder: 30, rotation: 15, status: 'Low Stock' },
  { sku: '1.676-061.0', name: 'K 3 Power Control', category: 'Pressure Washer', onHand: 50, onOrder: 0, rotation: 25, status: 'In Stock' },
  { sku: '1.673-000.0', name: 'K 2 Universal Edition', category: 'Pressure Washer', onHand: 150, onOrder: 50, rotation: 90, status: 'In Stock' },
  { sku: '1.328-100.0', name: 'WD 3 S V-17/4/20', category: 'Vacuum Cleaner', onHand: 0, onOrder: 20, rotation: 22, status: 'Out of Stock' },
  { sku: '1.527-151.0', name: 'SC 3 EasyFix', category: 'Steam Cleaner', onHand: 45, onOrder: 0, rotation: 120, status: 'In Stock' },
  { sku: '1.198-301.0', name: 'FC 5 Cordless', category: 'Floor Cleaner', onHand: 12, onOrder: 10, rotation: 45, status: 'In Stock' },
];

export const alerts: Alert[] = [
  { id: 'AL-001', type: 'Low Stock', message: 'Only 8 units remaining.', productName: 'K 5 Power Control', sku: '1.324-590.0' },
  { id: 'AL-002', type: 'Slow Moving', message: 'Rotation at 120 days. Consider promotion.', productName: 'SC 3 EasyFix', sku: '1.527-151.0' },
  { id: 'AL-003', type: 'Low Stock', message: 'Stock is at 0 units for a high-demand product.', productName: 'WD 3 S V-17/4/20', sku: '1.328-100.0' },
];

export const productPerformance = [
    { name: 'K 2', 'Sell-In': 4000, 'Sell-Out': 2400 },
    { name: 'K 3', 'Sell-In': 3000, 'Sell-Out': 1398 },
    { name: 'K 5', 'Sell-In': 2000, 'Sell-Out': 5800 },
    { name: 'K 7', 'Sell-In': 2780, 'Sell-Out': 3908 },
    { name: 'WD 3', 'Sell-In': 1890, 'Sell-Out': 4800 },
    { name: 'SC 3', 'Sell-In': 2390, 'Sell-Out': 3800 },
    { name: 'FC 5', 'Sell-In': 3490, 'Sell-Out': 4300 },
];

export const recentOrders: Order[] = orders.slice(0, 5);

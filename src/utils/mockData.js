export const mockOrders = [
  { id: 'ORD-001', customer: 'Alice Smith', total: 45.99, status: 'Delivered', date: '2023-10-25' },
  { id: 'ORD-002', customer: 'Bob Jones', total: 12.50, status: 'Pending', date: '2023-10-26' },
  { id: 'ORD-003', customer: 'Charlie Brown', total: 89.00, status: 'Processing', date: '2023-10-26' },
  { id: 'ORD-004', customer: 'Diana Prince', total: 120.45, status: 'Delivered', date: '2023-10-27' },
  { id: 'ORD-005', customer: 'Evan Wright', total: 34.20, status: 'Cancelled', date: '2023-10-27' },
];

export const mockProducts = [
  { id: 1, name: 'Organic Avocados', category: 'Produce', price: 5.99, stock: 120, status: 'Available', image: '🥑' },
  { id: 2, name: 'Fresh Sourdough Bread', category: 'Bakery', price: 4.50, stock: 0, status: 'Out of Stock', image: '🍞' },
  { id: 3, name: 'Almond Milk', category: 'Dairy', price: 3.99, stock: 50, status: 'Available', image: '🥛' },
  { id: 4, name: 'Free-range Eggs (Dozen)', category: 'Dairy', price: 4.25, stock: 30, status: 'Available', image: '🥚' },
  { id: 5, name: 'Cherry Tomatoes', category: 'Produce', price: 3.50, stock: 85, status: 'Available', image: '🍅' },
  { id: 6, name: 'Cold Brew Coffee', category: 'Beverages', price: 4.99, stock: 0, status: 'Out of Stock', image: '☕' },
];

export const mockStats = {
  totalOrders: 1248,
  revenue: 34500.50,
  activeUsers: 842,
  pendingDeliveries: 15
};

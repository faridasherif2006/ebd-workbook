
import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Get all orders from the database
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// 2. Get only Alexandria orders with cancelled status
export function myOrders(orders) {
  return orders.filter(order =>
    order.city === "Alexandria" && order.status === "cancelled"
  );
}

// 3. Calculate the total number of items
export function summarize(orders) {
  return orders.reduce((total, order) => total + order.quantity, 0);
}

// 4. Find an order and describe it
// If it doesn't exist, return the required error message
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);
    return `${order.item} x${order.quantity} ordered by ${order.student}`;
  } catch (error) {
    return `Missing order: ${id}`;
  }
}

// 5. Keep only item and quantity, then convert to JSON
export function toJsonLines(orders) {
  const simplifiedOrders = orders.map(order => ({
    item: order.item,
    quantity: order.quantity
  }));

  return JSON.stringify(simplifiedOrders);
}

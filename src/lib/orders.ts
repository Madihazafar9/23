import { CartItem } from "./cart"

export type Order = {
  id: number
  customer: {
    name: string
    email: string
    address: string
  }
  items: CartItem[]
  total: number
  createdAt: string
}

const ORDERS_KEY = "orders"

export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]")
}

export const addOrder = (order: Order) => {
  const orders = getOrders()
  orders.push(order)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}
export type CartItem = {
  cartId: number
  id: number
  name: string
  description: string
  price: number
  image: string
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem("cart") || "[]")
}

export function addToCart(product: Omit<CartItem, "cartId">) {
  const cart = getCart()

  cart.push({
    cartId: Date.now(), // 🔑 UNIQUE KEY
    ...product
  })

  localStorage.setItem("cart", JSON.stringify(cart))
}

export function removeFromCart(cartId: number) {
  const cart = getCart().filter(item => item.cartId !== cartId)
  localStorage.setItem("cart", JSON.stringify(cart))
}
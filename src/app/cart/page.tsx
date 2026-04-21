"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CartItem, getCart, removeFromCart } from "@/lib/cart"

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    setCart(getCart())
  }, [])

  const handleRemove = (cartId: number) => {
    removeFromCart(cartId)
    setCart(getCart())
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  )

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold mb-4">
          Your cart is empty 🛒
        </h2>
        <Link href="/" className="underline">
          Go back to shop
        </Link>
      </div>
    )
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {/* ITEMS */}
        <div className="md:col-span-2 space-y-6">
          {cart.map((item, index) => (
            <div
              key={`${item.cartId}-${index}`} // ✅ FINAL FIX
              className="flex gap-6 border rounded-lg p-4"
            >
              <img
                src={item.image}
                className="w-28 h-28 rounded object-cover"
                alt={item.name}
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="font-semibold mt-2">
                  Rs {item.price}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item.cartId)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span>Total Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="flex justify-between font-semibold mb-6">
            <span>Total Price</span>
            <span>Rs {totalPrice}</span>
          </div>

          <Link href="/checkout">
            <button className="w-full bg-black text-white py-3 rounded">
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
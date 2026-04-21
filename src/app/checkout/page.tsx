"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CartItem, getCart } from "@/lib/cart"
import { addOrder } from "@/lib/orders"

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState<CartItem[]>([])

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")

  useEffect(() => {
    const items = getCart()
    if (items.length === 0) {
      router.push("/")
    } else {
      setCart(items)
    }
  }, [router])

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  )
const placeOrder = () => {
  if (!name || !email || !address) {
    alert("Please fill all fields")
    return
  }

  const order = {
    id: Date.now(),
    customer: {
      name,
      email,
      address,
    },
    items: cart,
    total: totalPrice,
    createdAt: new Date().toISOString(),
  }

  addOrder(order)

  alert("Order placed successfully 🎉")
  router.push("/admin/orders")
}


  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {/* CUSTOMER DETAILS */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold mb-4">
            Customer Details
          </h2>

          <input
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border p-3 rounded"
          />

          <textarea
            placeholder="Delivery Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            className="w-full border p-3 rounded"
          />
        </div>

        {/* ORDER SUMMARY */}
        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          {cart.map((item, index) => (
            <div
              key={`${item.cartId}-${index}`} // ✅ FIXED UNIQUE KEY
              className="flex justify-between text-sm mb-2"
            >
              <span>{item.name}</span>
              <span>Rs {item.price}</span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-semibold mb-6">
            <span>Total</span>
            <span>Rs {totalPrice}</span>
          </div>

          <button
            onClick={placeOrder}
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  )
}
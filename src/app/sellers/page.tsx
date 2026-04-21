"use client"

import { useEffect, useState } from "react"
import { getSellers, Seller } from "@/lib/sellers"

export default function SellersPage() {
  const [sellers, setSellers] = useState<Seller[]>([])

  useEffect(() => {
    const loadSellers = () => {
      setSellers(getSellers())
    }

    // initial load
    loadSellers()

    // listen for admin add/delete
    window.addEventListener("storage", loadSellers)

    return () => {
      window.removeEventListener("storage", loadSellers)
    }
  }, [])

  return (
    <section className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-8">
        Our Sellers
      </h1>

      {sellers.length === 0 ? (
        <p className="text-gray-500">
          No sellers available at the moment
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sellers.map(seller => (
            <div
              key={seller.id}
              className="border rounded-lg p-5 shadow hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold mb-2">
                {seller.name}
              </h2>

              <p className="text-gray-600 text-sm">
                📧 {seller.email}
              </p>

              <p className="text-gray-600 text-sm">
                📞 {seller.phone}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
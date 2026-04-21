"use client"

import { useEffect, useState } from "react"
import { getSellers, Seller } from "@/lib/sellers"

export default function SellersPage() {
  const [sellers, setSellers] = useState<Seller[]>([])

  useEffect(() => {
    setSellers(getSellers())
  }, [])

  return (
    <section className="max-w-7xl mx-auto py-14 px-4">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Our Sellers
      </h1>

      {sellers.length === 0 ? (
        <p className="text-gray-500 text-center">
          No sellers available at the moment
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {sellers.map(seller => (
            <div
              key={seller.id}
              className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
            >
              {/* Avatar */}
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-bold">
                  {seller.name.charAt(0).toUpperCase()}
                </div>

                <h2 className="text-lg font-semibold">
                  {seller.name}
                </h2>
              </div>

              <div className="space-y-1 text-sm text-gray-600">
                <p>📧 {seller.email}</p>
                <p>📞 {seller.phone}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
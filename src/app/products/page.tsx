"use client"

import { useEffect, useState } from "react"
import { getProducts, Product } from "@/lib/products"
import Link from "next/dist/client/link"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-10">
        Our Products
      </h1>

      {products.length === 0 && (
        <p className="text-gray-500">
          No products available
        </p>
      )}

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-xl border shadow-sm overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-5 space-y-2">
              <h2 className="text-xl font-semibold">
                {product.name}
              </h2>

              <p className="text-gray-600 text-sm">
                {product.description}
              </p>

              <div className="flex justify-between items-center pt-2">
                <span className="font-bold text-lg">
                  Rs {product.price}
                </span>

                <Link href="/checkout">
            <button className="w-full bg-black text-white px-4 py-2 rounded">
              buy now
            </button>
          </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
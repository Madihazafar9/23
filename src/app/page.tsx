"use client"

import { useEffect, useState } from "react"
import { getProducts, Product } from "@/lib/products"
import Link from "next/link"

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  return (
    <main>
      {/* 🔥 HERO SECTION */}
      <section className="text-center py-24 bg-black">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to Our Store
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Discover quality products added by trusted sellers
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/products"
            className="bg-black text-white px-6 py-3 rounded"
          >
            View All Products
          </Link>

          <Link
            href="/sellers"
            className="border border-black px-6 py-3 rounded"
          >
            View Sellers
          </Link>
        </div>
      </section>

      {/* 🔥 PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Featured Products
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products available
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
              >
                {/* IMAGE */}
                <div className="h-56 bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-1">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">
                      Rs {product.price}
                    </span>

                    <Link
  href={`/products/${product.id}`}
  className="bg-black text-white px-4 py-2 rounded text-sm"
>
  Buy
</Link>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
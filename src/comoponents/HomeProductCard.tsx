"use client"

import { Product } from "@/lib/products"

export default function ProductCard({
  product,
}: {
  product: Product
}) {
  return (
    <div className="border rounded-lg shadow hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold mb-1">
          {product.name}
        </h2>

        <p className="text-gray-600 text-sm mb-2">
          {product.description}
        </p>

        <p className="font-bold text-lg mb-4">
          Rs {product.price}
        </p>

        <button
          className="w-full bg-black text-white py-2 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
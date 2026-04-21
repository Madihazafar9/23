"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getProducts, Product } from "@/lib/products"

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {
    const products = getProducts()
    const found = products.find(p => p.id === Number(id))
    setProduct(found || null)
  }, [id])

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))
    alert("Product added to cart")
  }

  if (!product) {
    return (
      <p className="text-center py-20 text-gray-500">
        Product not found
      </p>
    )
  }

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* IMAGE */}
        <div className="bg-gray-100 rounded-xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-4xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <p className="text-2xl font-semibold mb-8">
            Rs {product.price}
          </p>

          <button
            onClick={addToCart}
            className="bg-black text-white px-6 py-3 rounded text-lg hover:bg-gray-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  )
}
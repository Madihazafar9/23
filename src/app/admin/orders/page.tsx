"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  getProducts,
  addProduct,
  deleteProduct,
  Product,
} from "@/lib/products"
import { isAdminLoggedIn } from "@/lib/auth"

export default function AdminProductsPage() {
  const router = useRouter()

  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState<string>("")

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.push("/admin/login")
    } else {
      setProducts(getProducts())
    }
  }, [router])

  // 🔥 IMAGE HANDLER (PC / Mobile Gallery)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setImage(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleAdd = () => {
    if (!name || !price || !image) {
      alert("Please fill all fields")
      return
    }

    addProduct({
      id: Date.now(),
      name,
      price: Number(price),
      description,
      image,
    })

    setProducts(getProducts())
    setName("")
    setPrice("")
    setDescription("")
    setImage("")
  }

  const handleDelete = (id: number) => {
    deleteProduct(id)
    setProducts(getProducts())
  }

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">
        Manage Products
      </h1>

      {/* 🔥 ADD PRODUCT CARD */}
      <div className="bg-white rounded-xl border shadow-sm p-6 space-y-5 max-w-3xl">
        <h2 className="text-xl font-semibold">
          Add New Product
        </h2>

        <input
          placeholder="Product name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black/30"
        />

        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black/30"
        />

        {/* 📷 IMAGE UPLOAD */}
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Product Image
          </label>

          <div className="flex items-center gap-4">
            <input
              id="product-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            <label
              htmlFor="product-image"
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed text-sm hover:bg-gray-50"
            >
              📷 Upload Image
            </label>

            {image && (
              <img
                src={image}
                alt="Preview"
                className="h-16 w-16 rounded-lg object-cover border"
              />
            )}
          </div>
        </div>

        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full rounded-lg border px-4 py-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-black/30"
        />

        <button
          onClick={handleAdd}
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-black/90 transition"
        >
          Add Product
        </button>
      </div>

      {/* 🧾 PRODUCT LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white border rounded-xl shadow-sm overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg">
                {product.name}
              </h3>

              <p className="text-sm text-gray-600">
                {product.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="font-bold">
                  Rs {product.price}
                </span>

                <button
                  onClick={() => handleDelete(product.id)}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
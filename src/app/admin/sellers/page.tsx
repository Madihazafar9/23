"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  getSellers,
  addSeller,
  deleteSeller,
  Seller,
} from "@/lib/sellers"
import { isAdminLoggedIn } from "@/lib/auth"

export default function AdminSellersPage() {
  const router = useRouter()

  const [sellers, setSellers] = useState<Seller[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("") // ✅ NEW

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.push("/admin/login")
    } else {
      setSellers(getSellers())
    }
  }, [router])

  const handleAdd = () => {
    if (!name || !email || !phone) {
      alert("Please fill all fields")
      return
    }

    addSeller({
      id: Date.now(),
      name,
      email,
      phone, // ✅ REQUIRED FIELD
    })

    setSellers(getSellers())
    setName("")
    setEmail("")
    setPhone("")
  }

  const handleDelete = (id: number) => {
    deleteSeller(id)
    setSellers(getSellers())
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Manage Sellers
      </h1>

      {/* Add Seller */}
      <div className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <input
          placeholder="Seller name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          placeholder="Seller email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          placeholder="Phone number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <button
          onClick={handleAdd}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Seller
        </button>
      </div>

      {/* Sellers List */}
      <div className="space-y-3">
        {sellers.map(seller => (
          <div
            key={seller.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>
              {seller.name} — {seller.email} — {seller.phone}
            </span>

            <button
              onClick={() => handleDelete(seller.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
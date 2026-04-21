"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  getCustomers,
  addCustomer,
  deleteCustomer,
  Customer,
} from "@/lib/customers"
import { isAdminLoggedIn } from "@/lib/auth"

export default function AdminCustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.push("/admin/login")
    } else {
      setCustomers(getCustomers())
    }
  }, [router])

  const handleAdd = () => {
    if (!name || !email) return

    addCustomer({
      id: Date.now(),
      name,
      email,
    })

    setCustomers(getCustomers())
    setName("")
    setEmail("")
  }

  const handleDelete = (id: number) => {
    deleteCustomer(id)
    setCustomers(getCustomers())
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Manage Customers
      </h1>

      {/* Add Customer */}
      <div className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <input
          placeholder="Customer name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          placeholder="Customer email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <button
          onClick={handleAdd}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Customer
        </button>
      </div>

      {/* Customers List */}
      <div className="space-y-3">
        {customers.map(customer => (
          <div
            key={customer.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>
              {customer.name} — {customer.email}
            </span>

            <button
              onClick={() => handleDelete(customer.id)}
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
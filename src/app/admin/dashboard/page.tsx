"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { isAdminLoggedIn } from "@/lib/auth"

export default function AdminDashboardPage() {
  const router = useRouter()

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.push("/admin/login")
    }
  }, [router])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Welcome Admin 👋
      </h2>

      <p className="text-gray-600">
        Use the sidebar to manage products, sellers and customers.
      </p>
    </div>
  )
}
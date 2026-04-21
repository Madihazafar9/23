"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { logoutAdmin } from "@/lib/auth"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()

  // Login page pe sidebar na dikhaye
  if (pathname === "/admin/login") {
    return <>{children}</>
  }

  const linkClass = (path: string) =>
    `block px-4 py-2 rounded ${
      pathname === path
        ? "bg-black text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow">
        <div className="p-4 text-xl font-bold border-b">
          Admin Panel
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/admin/dashboard" className={linkClass("/admin/dashboard")}>
            Dashboard
          </Link>

          <Link href="/admin/products" className={linkClass("/admin/products")}>
            Products
          </Link>

          <Link href="/admin/sellers" className={linkClass("/admin/sellers")}>
            Sellers
          </Link>

          <Link href="/admin/customers" className={linkClass("/admin/customers")}>
            Customers
          </Link>
          <Link href="/admin/orders" className={linkClass("/admin/orders")}>
            Orders
          </Link>

        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1">
        {/* Header */}
        <header className="flex justify-between items-center bg-white p-4 shadow">
          <h1 className="font-semibold">
            {pathname.replace("/admin/", "").toUpperCase() || "DASHBOARD"}
          </h1>

          <button
            onClick={() => {
              logoutAdmin()
              router.push("/admin/login")
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </header>

        {/* Page content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}
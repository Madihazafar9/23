"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-black text-white border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          E-Commerce
        </Link>

        <div className="space-x-4">
            <Link
  href="/cart"
  className="border px-4 py-2 rounded"
>
  Cart
</Link>
            <Link href="/sellers" className="border px-4 py-2 rounded">
              Sellers
            </Link>
          <Link href="/products" className="border px-4 py-2 rounded">
            Products
          </Link>
          <Link
            href="/admin/login"
            className="bg-black text-white px-4 py-2 rounded"
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  )
}
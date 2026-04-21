import { Product } from "@/lib/products"

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h3 className="text-xl font-semibold mb-2">
        {product.name}
      </h3>

      <p className="text-gray-600 mb-3">
        {product.description}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-lg font-bold">
          Rs {product.price}
        </span>

        <button className="bg-black text-white px-4 py-2 rounded">
          Buy
        </button>
      </div>
    </div>
  )
}
export type Product = {
  id: number
  name: string
  price: number
  description: string
   image: string
}

const STORAGE_KEY = "products"

export function getProducts(): Product[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function saveProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function addProduct(product: Product) {
  const products = getProducts()
  saveProducts([...products, product])
}

export function deleteProduct(id: number) {
  const products = getProducts().filter(p => p.id !== id)
  saveProducts(products)
}
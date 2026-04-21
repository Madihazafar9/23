export type Seller = {
  id: number
  name: string
  email: string
  phone: string
}

const STORAGE_KEY = "sellers"

/* GET */
export const getSellers = (): Seller[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

/* ADD */
export const addSeller = (seller: Seller) => {
  const sellers = getSellers()
  sellers.push(seller)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sellers))
}

/* DELETE */
export const deleteSeller = (id: number) => {
  const sellers = getSellers().filter(s => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sellers))
}
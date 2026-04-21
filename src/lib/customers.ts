export type Customer = {
  id: number
  name: string
  email: string
}

const STORAGE_KEY = "customers"

export function getCustomers(): Customer[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function addCustomer(customer: Customer) {
  const customers = getCustomers()
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...customers, customer])
  )
}

export function deleteCustomer(id: number) {
  const customers = getCustomers().filter(c => c.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers))
}
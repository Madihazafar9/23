export const ADMIN_EMAIL = "falak@gmail.com"
export const ADMIN_PASSWORD = "falak123"

export function loginAdmin(email: string, password: string) {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("isAdmin", "true")
    return true
  }
  return false
}

export function logoutAdmin() {
  localStorage.removeItem("isAdmin")
}

export function isAdminLoggedIn() {
  if (typeof window === "undefined") return false
  return localStorage.getItem("isAdmin") === "true"
}
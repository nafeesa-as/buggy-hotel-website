// BUG: Fake auth system with security issues
let currentUser: any = null

export function login(email: string, password: string) {
  // BUG: No password validation
  currentUser = {
    id: "user-" + Math.random().toString(36).substr(2, 9),
    email,
    role: email.includes("admin") ? "admin" : "user",
  }
  return currentUser
}

export function logout() {
  currentUser = null
  // BUG: Session not properly invalidated (setSessionActive not called correctly)
}

export function getCurrentUser() {
  return currentUser
}

export function isAdmin() {
  // BUG: Admin check can be bypassed
  return currentUser?.role === "admin"
}

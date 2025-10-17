// Centralized dashboard routes and helpers
export const DASHBOARD_ROUTES: Record<string, string> = {
  developer: '/dashboard/developer',
  cliente: '/dashboard/cliente',
  company: '/dashboard/company',
  investor: '/dashboard/investor',
  admin: '/dashboard/admin',
}

export type UserRole = keyof typeof DASHBOARD_ROUTES

export function normalizeRole(role?: string): UserRole {
  if (!role) return 'developer'
  const r = role.toLowerCase()
  if (r === 'dev' || r === 'developer') return 'developer'
  if (r === 'cliente' || r === 'client') return 'cliente'
  if (r === 'company' || r === 'empresa') return 'company'
  if (r === 'investor' || r === 'inversionista') return 'investor'
  if (r === 'admin' || r === 'administrator') return 'admin'
  return 'developer'
}

export function dashboardRouteForRole(role?: string) {
  const normalized = normalizeRole(role)
  return DASHBOARD_ROUTES[normalized]
}

export function allDashboardRoutes() {
  return Object.values(DASHBOARD_ROUTES)
}

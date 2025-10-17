// Centralized dashboard routes and helpers
export const DASHBOARD_ROUTES: Record<string, string> = {
  developer: '/dashboard/developer',
  cliente: '/dashboard/cliente',
  admin: '/dashboard/admin',
}

export type UserRole = keyof typeof DASHBOARD_ROUTES

export function normalizeRole(role?: string): UserRole {
  if (!role) return 'developer'
  const r = role.toLowerCase()
  if (r === 'dev' || r === 'developer') return 'developer'
  if (r === 'cliente' || r === 'client') return 'cliente'
  // company and investor dashboards removed; default to developer when unknown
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

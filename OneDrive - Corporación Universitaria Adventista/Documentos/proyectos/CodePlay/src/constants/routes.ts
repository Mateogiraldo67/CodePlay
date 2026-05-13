export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  WORLDS: '/dashboard/worlds',
  LEVEL: '/dashboard/worlds/:worldSlug/levels/:levelId',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

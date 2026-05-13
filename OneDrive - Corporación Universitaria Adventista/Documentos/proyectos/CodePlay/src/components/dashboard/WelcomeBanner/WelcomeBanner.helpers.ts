import type { UserProfile } from '../../../types/user.types'

const GREETING_BY_HOUR: Record<string, string> = {
  morning: '¡Buenos días',
  afternoon: '¡Buenas tardes',
  evening: '¡Buenas noches',
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return GREETING_BY_HOUR.morning
  if (hour >= 12 && hour < 19) return GREETING_BY_HOUR.afternoon
  return GREETING_BY_HOUR.evening
}

export function buildWelcomeTitle(profile: UserProfile): string {
  return `${getTimeGreeting()}, ${profile.username}! 🐦`
}

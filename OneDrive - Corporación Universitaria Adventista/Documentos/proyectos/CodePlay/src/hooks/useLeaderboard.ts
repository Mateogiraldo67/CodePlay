import { useEffect, useState } from 'react'
import type { PostgrestError } from '@supabase/supabase-js'
import { getWeeklyLeaderboard } from '../services/leaderboard.service'
import type { LeaderboardEntry } from '../types/progress.types'

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<PostgrestError | null>(null)

  useEffect(() => {
    setIsLoading(true)
    getWeeklyLeaderboard().then(({ data, error: err }) => {
      setEntries(data)
      setError(err)
      setIsLoading(false)
    })
  }, [])

  return { entries, isLoading, error }
}

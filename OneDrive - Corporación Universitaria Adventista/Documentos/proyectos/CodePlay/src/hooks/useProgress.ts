import { useEffect, useState } from 'react'
import type { PostgrestError } from '@supabase/supabase-js'
import { getMyProgress, upsertProgress } from '../services/progress.service'
import type { UserProgress } from '../types/progress.types'
import type { Database } from '../types/database.types'
import { useAuth } from './useAuth'

type ProgressUpsert = Database['public']['Tables']['user_progress']['Insert']

export function useProgress() {
  const { user } = useAuth()
  const [progress, setProgress] = useState<UserProgress[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<PostgrestError | null>(null)

  useEffect(() => {
    if (!user) return

    setIsLoading(true)
    getMyProgress(user.id).then(({ data, error: err }) => {
      setProgress(data)
      setError(err)
      setIsLoading(false)
    })
  }, [user])

  async function saveProgress(payload: ProgressUpsert) {
    const { data, error: err } = await upsertProgress(payload)
    if (data) {
      setProgress((prev) => {
        const exists = prev.findIndex((p) => p.levelId === data.levelId)
        return exists >= 0 ? prev.with(exists, data) : [...prev, data]
      })
    }
    setError(err)
  }

  return { progress, isLoading, error, saveProgress }
}

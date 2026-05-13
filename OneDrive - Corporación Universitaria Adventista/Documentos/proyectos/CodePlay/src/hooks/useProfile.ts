import { useEffect, useState } from 'react'
import type { PostgrestError } from '@supabase/supabase-js'
import { getProfile, updateProfile } from '../services/profile.service'
import type { UserProfile } from '../types/user.types'
import { useAuth } from './useAuth'

export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<PostgrestError | null>(null)

  useEffect(() => {
    if (!user) return

    setIsLoading(true)
    getProfile(user.id).then(({ data, error: err }) => {
      setProfile(data)
      setError(err)
      setIsLoading(false)
    })
  }, [user])

  async function update(updates: { username?: string; full_name?: string; avatar_id?: string }) {
    if (!user) return
    setIsLoading(true)
    const { data, error: err } = await updateProfile(user.id, updates)
    setProfile(data)
    setError(err)
    setIsLoading(false)
  }

  return { profile, isLoading, error, update }
}

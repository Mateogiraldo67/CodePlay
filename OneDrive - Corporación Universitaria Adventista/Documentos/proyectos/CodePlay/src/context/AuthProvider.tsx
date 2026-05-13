import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { getProfile } from '../services/profile.service'
import type { UserProfile } from '../types/user.types'
import { AuthContext } from './AuthContext'

interface AuthProviderProps {
  children: ReactNode
}

const DEV_PROFILE: UserProfile = {
  id: 'dev-user',
  username: 'dev_player',
  fullName: 'Dev User',
  avatarId: 'colibri',
  xp: 1200,
  streak: 5,
  createdAt: new Date().toISOString(),
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(
    import.meta.env.DEV ? DEV_PROFILE : null,
  )
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setUser(newSession?.user ?? null)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) {
      setProfile(import.meta.env.DEV ? DEV_PROFILE : null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    getProfile(user.id).then(({ data }) => {
      setProfile(data)
      setIsLoading(false)
    })
  }, [user])

  return (
    <AuthContext.Provider value={{ session, user, profile, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

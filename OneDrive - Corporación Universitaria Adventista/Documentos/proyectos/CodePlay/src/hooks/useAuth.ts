import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { signIn, signUp, signInWithGoogle, signOut } from '../services/auth.service'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de <AuthProvider>')

  return {
    session: context.session,
    user: context.user,
    profile: context.profile,
    isLoading: context.isLoading,
    isAuthenticated: context.session !== null,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
  }
}

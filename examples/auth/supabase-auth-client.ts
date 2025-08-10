/**
 * Supabase Auth Client Configuration
 * Flexible authentication setup for Next.js 14 App Router
 */

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { Database } from '@/types/database'

export const createAuthClient = () => {
  return createClientComponentClient<Database>()
}

// Auth hook for client components
export const useSupabaseAuth = () => {
  const supabase = createAuthClient()

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    })
    return { data, error }
  }

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  }

  const signInWithOAuth = async (provider: 'google' | 'github' | 'discord') => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
    return { data, error }
  }

  return {
    supabase,
    signUp,
    signIn,
    signOut,
    signInWithOAuth,
  }
}
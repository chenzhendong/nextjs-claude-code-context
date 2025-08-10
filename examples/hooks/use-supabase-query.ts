/**
 * Custom React Query Hook for Supabase Operations
 * Provides optimistic updates and caching for database operations
 */

'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createAuthClient } from '@/examples/auth/supabase-auth-client'
import type { Database } from '@/types/database'

type Tables = Database['public']['Tables']

export function useSupabaseQuery<T extends keyof Tables>(
  table: T,
  options?: {
    select?: string
    filters?: Record<string, any>
    orderBy?: { column: string; ascending?: boolean }
    limit?: number
    enabled?: boolean
  }
) {
  const supabase = createAuthClient()

  return useQuery({
    queryKey: [table, options?.filters, options?.orderBy, options?.limit],
    queryFn: async () => {
      let query = supabase.from(table).select(options?.select || '*')

      // Apply filters
      if (options?.filters) {
        Object.entries(options.filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            query = query.eq(key, value)
          }
        })
      }

      // Apply ordering
      if (options?.orderBy) {
        query = query.order(options.orderBy.column, {
          ascending: options.orderBy.ascending ?? true
        })
      }

      // Apply limit
      if (options?.limit) {
        query = query.limit(options.limit)
      }

      const { data, error } = await query

      if (error) {
        throw error
      }

      return data
    },
    enabled: options?.enabled ?? true,
  })
}

export function useSupabaseMutation<T extends keyof Tables>(
  table: T,
  operation: 'insert' | 'update' | 'delete'
) {
  const supabase = createAuthClient()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: any) => {
      let query

      switch (operation) {
        case 'insert':
          query = supabase.from(table).insert(payload).select()
          break
        case 'update':
          query = supabase.from(table).update(payload.data).eq('id', payload.id).select()
          break
        case 'delete':
          query = supabase.from(table).delete().eq('id', payload.id)
          break
        default:
          throw new Error(`Unknown operation: ${operation}`)
      }

      const { data, error } = await query

      if (error) {
        throw error
      }

      return data
    },
    onSuccess: () => {
      // Invalidate all queries for this table
      queryClient.invalidateQueries({ queryKey: [table] })
    },
  })
}

// Real-time subscription hook
export function useSupabaseSubscription<T extends keyof Tables>(
  table: T,
  options?: {
    filters?: Record<string, any>
    event?: 'INSERT' | 'UPDATE' | 'DELETE' | '*'
    onInsert?: (payload: any) => void
    onUpdate?: (payload: any) => void
    onDelete?: (payload: any) => void
  }
) {
  const supabase = createAuthClient()
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: [`${table}_subscription`],
    queryFn: async () => {
      const channel = supabase
        .channel(`${table}_changes`)
        .on(
          'postgres_changes',
          {
            event: options?.event || '*',
            schema: 'public',
            table: table,
            filter: options?.filters 
              ? Object.entries(options.filters)
                  .map(([key, value]) => `${key}=eq.${value}`)
                  .join(' and ')
              : undefined
          },
          (payload) => {
            // Handle real-time updates
            switch (payload.eventType) {
              case 'INSERT':
                options?.onInsert?.(payload.new)
                break
              case 'UPDATE':
                options?.onUpdate?.(payload.new)
                break
              case 'DELETE':
                options?.onDelete?.(payload.old)
                break
            }

            // Invalidate queries to refetch data
            queryClient.invalidateQueries({ queryKey: [table] })
          }
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    },
    refetchInterval: false,
    refetchOnWindowFocus: false,
  })
}
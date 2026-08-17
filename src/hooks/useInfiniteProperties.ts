import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Property } from '../lib/types'

const PAGE_SIZE = 6

export interface PropertyFilters {
  suburb?: string
  propertyType?: string
  maxRent?: number
  minBedrooms?: number
  studentFriendly?: boolean
  wifi?: boolean
  parking?: boolean
  furnished?: boolean
}

/**
 * Cursor-based infinite scroll: we page on (created_at, id) instead of
 * OFFSET so results stay stable even if new properties are published
 * while a visitor is scrolling.
 */
export function useInfiniteProperties(filters: PropertyFilters = {}) {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const cursorRef = useRef<{ created_at: string; id: string } | null>(null)
  const filtersKey = JSON.stringify(filters)

  const fetchPage = useCallback(async (reset: boolean) => {
    setLoading(true)
    let query = supabase
      .from('properties')
      .select('*, property_media(*)')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(PAGE_SIZE)

    if (filters.suburb) query = query.eq('suburb', filters.suburb)
    if (filters.propertyType) query = query.eq('property_type', filters.propertyType)
    if (filters.maxRent) query = query.lte('monthly_rent', filters.maxRent)
    if (filters.minBedrooms) query = query.gte('bedrooms', filters.minBedrooms)
    if (filters.studentFriendly) query = query.eq('student_friendly', true)
    if (filters.wifi) query = query.eq('wifi_available', true)
    if (filters.parking) query = query.eq('parking_available', true)
    if (filters.furnished) query = query.eq('furnished', true)

    const cursor = reset ? null : cursorRef.current
    if (cursor) {
      query = query.lt('created_at', cursor.created_at)
    }

    const { data, error } = await query

    if (error) {
      // eslint-disable-next-line no-console
      console.error('Error loading properties:', error.message)
      setLoading(false)
      setInitialLoading(false)
      return
    }

    const rows = (data ?? []) as Property[]
    if (rows.length > 0) {
      cursorRef.current = { created_at: rows[rows.length - 1].created_at, id: rows[rows.length - 1].id }
    }
    setHasMore(rows.length === PAGE_SIZE)
    setProperties((prev) => (reset ? rows : [...prev, ...rows]))
    setLoading(false)
    setInitialLoading(false)
  }, [filtersKey])

  useEffect(() => {
    cursorRef.current = null
    setHasMore(true)
    setInitialLoading(true)
    fetchPage(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey])

  const loadMore = useCallback(() => {
    if (!loading && hasMore) fetchPage(false)
  }, [loading, hasMore, fetchPage])

  return { properties, loading, initialLoading, hasMore, loadMore }
}

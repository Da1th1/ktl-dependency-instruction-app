/**
 * Site Lookup Hook
 * React Query hook for site lookup operations
 */
import { useQuery } from '@tanstack/react-query'
import { lookupSite, SiteData } from '../services/api'

export interface UseSiteLookupResult {
  data: SiteData | undefined
  isLoading: boolean
  isError: boolean
  error: Error | null
  refetch: () => void
}

/**
 * Hook to lookup site by Site ID
 * @param siteId - Site identifier
 * @param enabled - Whether to automatically fetch (default: false, manual trigger)
 */
export function useSiteLookup(siteId: string, enabled: boolean = false) {
  return useQuery({
    queryKey: ['site', siteId],
    queryFn: async () => {
      if (!siteId || siteId.trim().length === 0) {
        throw new Error('Site ID is required')
      }

      const result = await lookupSite(siteId.trim())

      if (!result.success || !result.site) {
        throw new Error(result.error || 'Site not found')
      }

      return result.site
    },
    enabled: enabled && !!siteId && siteId.trim().length > 0,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export default useSiteLookup


import { useQuery } from '@tanstack/react-query'
import client from '@/api/client'

export type AuthStatus = {
  googleConfigured: boolean
  developmentAuth: boolean
}

export function useAuthStatus() {
  return useQuery({
    queryKey: ['auth-status'],
    queryFn: () => client.get<AuthStatus>('/auth/status').then((response) => response.data),
    retry: false,
    staleTime: 15_000,
  })
}

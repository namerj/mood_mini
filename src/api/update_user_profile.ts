import { useRequest } from '@/hooks/useRequest'

export function useUpdateUserProfile() {
  const { request, loading, error } = useRequest()
  const update_user_profile = (params: Record<string, any>) => {
    return request({
      url: '/mood/api/update_user_profile',
      params
    })
  }
  return {
    update_user_profile,
    loading,
    error,
  }
}
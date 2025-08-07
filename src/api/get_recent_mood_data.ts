import { useRequest } from '@/hooks/useRequest'

export function useGetRecentMoodData() {
  const { request, loading, error } = useRequest()

  const get_recent_mood_data = (params: Record<string, any>) => {
    return request({
      url: '/mood/api/get_recent_mood_data',
      params
    })
  }

  return {
    get_recent_mood_data,
    loading,
    error,
  }
}
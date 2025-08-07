import { useRequest } from '@/hooks/useRequest'

export function useGetUserAssessments() {
  const { request, loading, error } = useRequest()
  const get_user_assessments = (params: Record<string, any>) => {
    return request({
      url: '/mood/api/get_user_assessments',
      params
    })
  }
  return {
    get_user_assessments,
    loading,
    error,
  }
}
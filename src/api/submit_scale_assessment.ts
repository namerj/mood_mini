import { useRequest } from '@/hooks/useRequest'

export function useSubmitScaleAssessment() {
  const { request, loading, error } = useRequest()
  const submit_scale_assessment = (params: Record<string, any>) => {
    return request({
      url: '/mood/api/submit_scale_assessment',
      params
    })
  }
  return {
    submit_scale_assessment,
    loading,
    error,
  }
}
import { useRequest } from '@/hooks/useRequest'

export function useGetScaleDetail() {
  const { request, loading, error } = useRequest()

  const get_scale_detail = (params: Record<string, any>) => {
    return request({
      url: '/mood/api/get_scale_detail',
      params
    })
  }

  return {
    get_scale_detail,
    loading,
    error,
  }
}
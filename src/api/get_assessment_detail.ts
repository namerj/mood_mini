import { useRequest } from "@/hooks/useRequest";

export const useGetAssessmentDetail = () => {
  const { request, loading, error } = useRequest();
  const get_assessment_detail = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_assessment_detail",
      params,
    });
  }
  return {
    get_assessment_detail,
    loading,
    error,
  }
}
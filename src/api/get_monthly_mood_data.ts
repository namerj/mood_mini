import { useRequest } from "@/hooks/useRequest";

export const useGetMonthlyMoodData = () => {
  const { request, loading, error } = useRequest();
  const get_monthly_mood_data = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_monthly_mood_data",
      params,
    });
  };
  return {
    get_monthly_mood_data,
    loading,
    error,
  };
};
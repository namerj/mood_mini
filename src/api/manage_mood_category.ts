import { useRequest } from "@/hooks/useRequest";

export function useManageMoodCategory() {
  const { request, loading, error } = useRequest();
  const manage_mood_category = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/manage_mood_category",
      params,
    });
  };

  return {
    manage_mood_category,
    loading,
    error,
  };
}

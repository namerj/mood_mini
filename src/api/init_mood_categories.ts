import { useRequest } from "@/hooks/useRequest";

export const useInitMoodCategories = () => {
  const { request, loading, error } = useRequest();
  const init_mood_categories = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/init_mood_categories",
      params,
    });
  };
  return {
    init_mood_categories,
    loading,
    error,
  };
};

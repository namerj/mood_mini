import { useRequest } from "@/hooks/useRequest";

export function useGetUserMoodHistory() {
  const { request, loading, error } = useRequest();
  const get_user_mood_history = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_user_mood_history",
      params,
    });
  };
  return {
    get_user_mood_history,
    loading,
    error,
  };
}

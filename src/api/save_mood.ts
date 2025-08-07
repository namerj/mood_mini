import { useRequest } from "@/hooks/useRequest";

export function useSaveMood() {
  const { request, loading, error } = useRequest();
  const save_mood = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/save_mood",
      params,
    });
  };

  return {
    save_mood,
    loading,
    error,
  };
}

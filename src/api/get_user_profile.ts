import { useRequest } from "@/hooks/useRequest";

export function useGetUserProfile() {
  const { request, loading, error } = useRequest();
  const get_user_profile = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_user_profile",
      params,
    });
  };
  return {
    get_user_profile,
    loading,
    error,
  };
}

import { useRequest } from "@/hooks/useRequest";

export const useGetConfig = () => {
  const { request, loading, error } = useRequest();
  const get_config = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_config",
      params,
      queryParams: {
        gid: 10001
      }
    });
  };
  return {
    get_config,
    loading,
    error,
  };
}
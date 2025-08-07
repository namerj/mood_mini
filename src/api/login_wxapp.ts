import { useRequest } from "@/hooks/useRequest";

export function useLoginWxapp() {
  const { request, loading, error } = useRequest();
  const login_wxapp = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/login_wxapp",
      params,
    });
  };

  return {
    login_wxapp,
    loading,
    error,
  };
}

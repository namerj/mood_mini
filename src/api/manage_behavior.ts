import { useRequest } from "@/hooks/useRequest";

export function useManageBehavior() {
  const { request, loading, error } = useRequest();
  const manage_behavior = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/manage_behavior",
      params,
    });
  };

  return {
    manage_behavior,
    loading,
    error,
  };
}

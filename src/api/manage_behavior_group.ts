import { useRequest } from "@/hooks/useRequest";

export function useManageBehaviorGroup() {
  const { request, loading, error } = useRequest();
  const manage_behavior_group = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/manage_behavior_group",
      params,
    });
  };

  return {
    manage_behavior_group,
    loading,
    error,
  };
}

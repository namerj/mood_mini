import { useRequest } from "@/hooks/useRequest";

export const useInitBehaviorGroups = () => {
  const { request, loading, error } = useRequest();
  const init_behavior_groups = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/init_behavior_groups",
      params,
    });
  };
  return {
    init_behavior_groups,
    loading,
    error,
  };
};

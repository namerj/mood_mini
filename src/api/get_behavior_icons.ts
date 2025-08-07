import { useRequest } from "@/hooks/useRequest";
export const useGetBehaviorIcons = () => {
  const { request, loading, error } = useRequest();
  const get_behavior_icons = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_behavior_icons",
      params,
    });
  };
  return {
    loading,
    error,
    get_behavior_icons,
  };
};

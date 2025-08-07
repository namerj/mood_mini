import { useRequest } from "@/hooks/useRequest";

export const useGetPsychologicalScales = () => {
  const { request, loading, error } = useRequest();
  const get_psychological_scales = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_psychological_scales",
      params,
    });
  };
  return {
    get_psychological_scales,
    loading,
    error,
  };
};

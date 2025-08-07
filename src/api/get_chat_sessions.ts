import { useRequest } from "@/hooks/useRequest";

export function useGetChatSessions() {
  const { request, loading, error } = useRequest();
  const get_chat_sessions = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_chat_sessions",
      params,
    });
  };

  return {
    get_chat_sessions,
    loading,
    error,
  };
}

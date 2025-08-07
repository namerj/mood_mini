import { useRequest } from "@/hooks/useRequest";

export function useManageChatSession() {
  const { request, loading, error } = useRequest();
  const manage_chat_session = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/manage_chat_session",
      params,
    });
  };

  return {
    manage_chat_session,
    loading,
    error,
  };
}

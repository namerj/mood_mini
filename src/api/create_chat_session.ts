import { useRequest } from "@/hooks/useRequest";

export function useCreateChatSession() {
  const { request, loading, error } = useRequest();
  const create_chat_session = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/create_chat_session",
      params,
    });
  };

  return {
    create_chat_session,
    loading,
    error,
  };
}

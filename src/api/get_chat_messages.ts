import { useRequest } from "@/hooks/useRequest";

export function useGetChatMessages() {
  const { request, loading, error } = useRequest();
  const get_chat_messages = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/get_chat_messages",
      params,
    });
  };

  return {
    get_chat_messages,
    loading,
    error,
  };
}

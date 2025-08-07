import { useRequest } from "@/hooks/useRequest";

export function useSendMessage() {
  const { request, loading, error } = useRequest();
  const send_message = (params: Record<string, any>) => {
    return request({
      url: "/mood/api/send_message",
      params,
    });
  };

  return {
    send_message,
    loading,
    error,
  };
}

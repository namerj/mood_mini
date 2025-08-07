import { useRequest } from "@/hooks/useRequest";

export function useSendMessage() {
  const { streamRequest, loading, error } = useRequest();
  const send_message = (params: Record<string, any>) => {
    const stream = streamRequest({
      url: "/mood/api/send_message",
      params,
    });

    return stream;
  };

  return {
    send_message,
    loading,
    error,
  };
}

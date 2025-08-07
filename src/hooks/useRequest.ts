import { ref } from "vue";

type RequestConfig = {
  url: string;
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  params?: Record<string, any>;
  queryParams?: Record<string, any>;
  stream?: boolean;
};

export function useRequest<T = any>() {
  const loading = ref(false);
  const error = ref<Error | null>(null);
  const baseUrl = "https://drinklake.com";
  const publicParams = {
    appChannel: "root",
    appVersionName: "1.0",
    appVersion: 1,
    platform: "google",
    timestamp: Date.now(),
    language: "en",
  };

  const request = async (config: RequestConfig) => {
    loading.value = true;
    try {
      const queryString = Object.entries({
        ...publicParams,
        ...config.queryParams,
      })
        .map(
          ([key, val]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(val.toString())}`
        )
        .join("&");

      const response = await uni.request({
        url: `${baseUrl}${config.url}?${queryString}`,
        method: config.method || "POST",
        header: {
          "Content-Type": "application/json",
          ...config?.headers,
        },
        data: {
          ...config.params,
        },
      });
      const responseData = response.data as {
        code: number;
        message: string;
        data: T;
      };
      if (responseData.code === 0 && responseData.message === "Success") {
        return responseData;
      } else {
        throw new Error(`请求失败：${responseData.message}`);
      }
    } catch (err) {
      error.value = err as Error;
      console.error(err);
      uni.showToast({
        title: "请求失败",
        icon: "none",
      });
    } finally {
      loading.value = false;
    }
  };

  const streamRequest = async (config: RequestConfig) => {
    loading.value = true;
    try {
      const queryString = Object.entries({
        ...publicParams,
        ...config.queryParams,
      })
        .map(
          ([key, val]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(val.toString())}`
        )
        .join("&");

      return new Promise((resolve, reject) => {
        let messageCallback: ((data: any) => void) | null = null;
        let errorCallback: ((error: any) => void) | null = null;

        // 先创建 stream 对象并设置回调函数
        const stream = {
          task: null as UniApp.RequestTask | null,
          onMessage: (callback: (data: any) => void) => {
            console.log("onMessage");
            messageCallback = callback;
          },
          onError: (callback: (error: any) => void) => {
            errorCallback = callback;
          },
        };

        // 立即解析 stream 对象，这样用户可以马上设置回调
        resolve(stream);

        // 然后发起请求
        stream.task = uni.request({
          url: `${baseUrl}${config.url}?${queryString}`,
          method: config.method || "POST",
          header: {
            "Content-Type": "application/json",
            ...config?.headers,
          },
          data: {
            ...config.params,
          },
          success: (res: any) => {
            console.log(res, "res");
            if (res.statusCode === 200 && res.data) {
              // 处理 SSE 数据
              const processEventStream = (data: string) => {
                const lines = data.split("\n");
                let message = "";

                for (const line of lines) {
                  if (line.startsWith("data:")) {
                    message = line.slice(5).trim();
                    try {
                      const parsedData = JSON.parse(message);
                      messageCallback?.(parsedData);
                    } catch (e) {
                      errorCallback?.(e);
                    }
                  }
                }
              };

              if (typeof res.data === "string") {
                processEventStream(res.data);
              }
            } else {
              const error = new Error(`请求失败：${res.statusCode}`);
              errorCallback?.(error);
              reject(error);
            }
          },
          fail: (err) => {
            errorCallback?.(err);
            reject(err);
          },
        }) as UniApp.RequestTask;
      });
    } catch (err) {
      error.value = err as Error;
      console.error(err);
      uni.showToast({
        title: "请求失败",
        icon: "none",
      });
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    request,
    streamRequest,
  };
}

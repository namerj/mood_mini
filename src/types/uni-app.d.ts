declare namespace UniApp {
  interface NodeInfo {
    _getContext: (type: string) => any;
    width: number;
    height: number;
    ontap?: (e: any) => void;
    ontouchstart?: (e: any) => void;
    ontouchend?: (e: any) => void;
    ontouchmove?: (e: any) => void;
  }

  interface RequestTask {
    /**
     * 流式响应数据分片回调
     * @param callback 接收ArrayBuffer格式的分片数据
     */
    onChunkReceived(callback: (res: { data: ArrayBuffer }) => void): void;

    /**
     * 流式响应错误回调
     * @param callback 接收错误对象
     */
    onChunkError(callback: (err: Error) => void): void;
    abort: () => void;
  }
}

type EventListener = (event: any) => void;

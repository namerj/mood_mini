import { getCurrentInstance } from "vue";
/**
 * 参考文档: https://developers.weixin.qq.com/miniprogram/dev/framework/ability/canvas.html
 * @param canvasId 
 * @returns 
 */
export const useCanvas = (canvasId: string) => {
  const getCanvasNode = () => {
    return new Promise<HTMLElement>((resolve) => {
      const query = uni.createSelectorQuery().in(getCurrentInstance());
      query
        .select(`#${canvasId}`)
        .fields({ node: true, size: true }, () => {})
        .exec((res) => {
          const result = res[0] as { node: any; width: number; height: number };
          const node = result.node;
          const dpr = uni.getSystemInfoSync().pixelRatio || 3;

          // Set canvas physical size
          node.width = result.width * dpr;
          node.height = result.height * dpr;

          const proxy = new Proxy(node, {
            get(target, key) {
              const canvas = target as HTMLCanvasElement;
              // if (key === "getContext") {
              //   return (contextId: string) => {
              //     const context = canvas.getContext(contextId) as CanvasRenderingContext2D;
              //     if (context && 'scale' in context) {
              //       context.scale(dpr, dpr);
              //     }
              //     return context;
              //   };
              // }
              if (key === "getContext") {
                return () => {
                  const context = canvas.getContext("2d");
                  if (context && "scale" in context) {
                    context.scale(dpr, dpr);
                  }
                  return context;
                };
              }
              if (key === "addEventListener") {
                return (event: string, callback: (e: any) => void) => {};
              }
              if (key === "removeEventListener") {
                return (event: string, callback: (e: any) => void) => {};
              }
              return target[key];
            },
          }) as unknown as HTMLElement;
          resolve(proxy);
        });
    });
  };

  return { getCanvasNode };
};

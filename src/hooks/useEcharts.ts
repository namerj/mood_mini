import * as echarts from "echarts/core";
import type { EChartsOption } from "echarts";
import { CanvasRenderer } from "echarts/renderers";
import { BarChart, LineChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
} from "echarts/components";

echarts.use([
  CanvasRenderer,
  BarChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
]);

export const useEcharts = (options: EChartsOption) => {
  let chart: echarts.ECharts | null = null;

  const initChart = async (canvasNode: HTMLElement) => {
    
    chart = echarts.init(canvasNode, null, {
      devicePixelRatio: uni.getSystemInfoSync().pixelRatio || 3,
      width: (canvasNode as unknown as UniApp.NodeInfo).width / uni.getSystemInfoSync().pixelRatio || 3,
      height: (canvasNode as unknown as UniApp.NodeInfo).height / uni.getSystemInfoSync().pixelRatio || 3,
    });
    chart.setOption(options);
    return chart;
  };
  const getEchartsInstance = () => {
    return chart;
  };
  const updateChart = (newOptions: EChartsOption) => {
    if (chart && !chart.isDisposed()) {
      chart.setOption(newOptions);
      handleResize();
    }
  };

  const clearChart = () => {
    if (chart && !chart.isDisposed()) {
      chart.dispose();
      chart = null;
    }
  };

  // 添加窗口 resize 监听
  const handleResize = () => {
    chart?.resize();
    chart?.setOption(chart.getOption());
  };

  return {
    initChart,
    getEchartsInstance,
    updateChart,
    clearChart,
    handleResize,
  };
};

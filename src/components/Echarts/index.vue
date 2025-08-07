<template>
  <view class="echarts-container">
    <canvas
      :id="canvasId"
      :canvas-id="canvasId"
      type="2d"
      :style="styleProps"
      @touchstart="handleTouch"
      @touchmove="handleTouch"
      @touchend="handleTouchEnd"
    />
  </view>
</template>
<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from "vue";
import { useCanvas } from "@/hooks/useCanvas";
import { useEcharts } from "@/hooks/useEcharts";

const props = defineProps({
  options: {
    type: Object,
    default: () => ({
      title: {
        text: "ECharts 示例",
      },
      xAxis: {
        type: "category",
        data: ["A", "B", "C", "D", "E"],
      },
      yAxis: {
        type: "value",
      },
      series: [
        {
          type: "bar",
          data: [10, 20, 30, 40, 50],
        },
      ],
    }),
  },
  canvasId: {
    type: String,
    default: "myChart",
  },
  styleProps: {
    type: Object,
    default: () => {
      return {
        width: "100%",
        height: "240px",
      };
    },
  },
});

const { getEchartsInstance, initChart, updateChart, handleResize } = useEcharts(
  props.options
);
const { getCanvasNode } = useCanvas(props.canvasId);
const echartsInstance = ref();
watch(
  () => props.options,
  (newValue) => {
    updateChart(newValue);
    echartsInstance.value && handleResize();
  },
  {
    deep: true,
    immediate: true,
  }
);
onMounted(async () => {
  const canvasNode = await getCanvasNode();
  try {
    // 保存返回的 chart 实例
    echartsInstance.value = await initChart(canvasNode);
    if (echartsInstance.value) {
      handleResize();
    }
  } catch (error) {
    console.log(error, "error");
  }
});
onUnmounted(() => {
  uni.offWindowResize(handleResize);
  echartsInstance.value.dispose();
});

const handleTouch = (e: any) => {
  const touch = e.touches[0];
  const { x, y } = touch;
  echartsInstance.value?.dispatchAction({
    type: "showTip",
    x,
    y,
  });
};

const handleTouchEnd = () => {
  echartsInstance.value?.dispatchAction({
    type: "hideTip",
  });
};
</script>
<style scoped lang="scss">
.echarts-container {
  width: 100%;
  height: 100%;
}
</style>

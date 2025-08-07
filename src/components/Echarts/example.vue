<template>
  <view class="page-container">
    <Echarts :options="chartOptions" canvas-id="myChart" />
  </view>
</template>

<script setup lang="ts">
import Echarts from "@/components/Echarts/index.vue";
import type { EChartsOption } from "echarts";

const chartOptions: EChartsOption = {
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
};
</script>
<style lang="scss">
@import "@/styles/common.scss";
</style>

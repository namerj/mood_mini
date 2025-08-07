<template>
  <view class="page-container">
    <MoodCard>
      <MoodCalendar
        :schedules="schedulesData"
        @selectDay="selectDay"
      ></MoodCalendar>
    </MoodCard>
    <MoodCard>
      <view class="header">心情趋势</view>
      <view class="content">
        <Echarts
          :options="chartOptions1"
          canvas-id="chart1"
        />
      </view>
    </MoodCard>
    <MoodCard>
      <view class="header">情绪统计</view>
      <view class="content">
        <Echarts
          :options="chartOptions2"
          canvas-id="chart2"
          :styleProps="{
            width: '100%',
            height: '200px',
          }"
        />
      </view>
    </MoodCard>
    <MoodCard>
      <view class="happy-card">
        <view class="header">幸福来源</view>
        <view class="content">
          <view class="list-container">
            <view
              v-for="(item, index) in happiness_sources"
              :key="index"
              class="list-item"
            >
              <view class="item-content">
                <view class="tag">
                  <image
                    class="item-icon"
                    :src="item.icon_url"
                    mode="aspectFit"
                  />
                  <text class="item-title">{{ item.name }}</text>
                </view>
              </view>
              <text class="item-percent">{{ `${item.correlation}%` }}相关</text>
            </view>
          </view>

          <!-- 建议内容 -->
          <view class="recommend-box">
            <text class="recommend-title">建议:</text>
            <text class="recommend-text">
              持续保持运动习惯，每天进行适度运动；
            </text>
            <text class="recommend-text">
              培养固定的音乐欣赏时间，帮助放松心情。
            </text>

            <view class="footnote">
              <text class="footnote-text">
                *建议均根据昨天及以前的记录数生成
              </text>
            </view>
          </view>
        </view>
      </view>
    </MoodCard>
    <MoodCard>
      <div class="trigger-card">
        <view class="header">情绪归因</view>
        <view class="content">
          <!-- 百分比标签 -->
          <view class="tags">
            <view
              v-for="(tag, index) in mood_attribution"
              :key="index"
              class="tag"
            >
              <image :src="tag.icon_url"></image>
              <text class="tag-name">{{ tag.name }}</text>
              <text class="tag-percentage">{{ tag.correlation }}%</text>
            </view>
          </view>
          <!-- 建议内容 -->
          <view class="recommend-box">
            <text class="recommend-title">建议:</text>
            <text class="recommend-text">
              持续保持运动习惯，每天进行适度运动；
            </text>
            <text class="recommend-text">
              培养固定的音乐欣赏时间，帮助放松心情。
            </text>

            <view class="footnote">
              <text class="footnote-text">
                *建议均根据昨天及以前的记录数生成
              </text>
            </view>
          </view>
        </view>
      </div>
    </MoodCard>
  </view>
</template>
<script setup lang="ts">
import { ref, onMounted, reactive } from "vue";
import MoodCard from "@/components/MoodCard/index.vue";
import { useAppStore } from "@/stores/app";
import MoodCalendar from "@/components/MoodCalendar/index.vue";
import Echarts from "@/components/Echarts/index.vue";
import type { EChartsOption } from "echarts";
import * as echarts from "echarts/core";
import { useGetMonthlyMoodData } from "@/api/get_monthly_mood_data";
import { useGetRecentMoodData } from "@/api/get_recent_mood_data";
import { onShow } from "@dcloudio/uni-app";

const appStore = useAppStore();
const schedulesData = ref([]);
const selectDay = (day: any) => {
  console.log(day, "选中日期");
  uni.navigateTo({
    url: `/pages/record/timeline?date=${day.date}`,
  });
};
const chartOptions1 = ref<EChartsOption>({
  color: ["#f5bfc6"],
  grid: {
    left: "8%",
    right: "4%",
    bottom: "5%",
    top: "10%",
    containLabel: true,
  },
  tooltip: {
    show: true,
    trigger: "axis",
    confine: true,
  },
  xAxis: {
    type: "category",
    data: [],
    axisLabel: {
      color: "#666",
      fontSize: 14,
    },
    axisLine: {
      lineStyle: {
        color: "#ddd",
      },
    },
  },
  yAxis: {
    type: "value",
    axisLabel: {
      color: "#666",
      fontSize: 14,
    },
    splitLine: {
      lineStyle: {
        type: "dashed",
      },
    },
  },
  series: [
    {
      type: "line",
      emphasis: {
        focus: "series",
      },
      data: [],
      smooth: true,
      lineStyle: {
        color: "#f5bfc6",
        width: 2,
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: "rgba(235, 187, 193,0.6)" },
          { offset: 1, color: "rgba(235, 187, 193,0.1)" },
        ]),
      },
      showSymbol: false,
      label: {
        show: true,
        position: "top",
        color: "#f5bfc6",
      },
    },
  ],
  animationEasing: "cubicOut",
  animationDuration: 1000,
});

const chartOptions2 = ref<EChartsOption>({
  color: ["#f5bfc6"],
  grid: {
    left: "5%",
    right: "2%",
    bottom: "5%",
    top: "5%",
    containLabel: true,
  },
  xAxis: {
    type: "value",
    splitLine: {
      show: false,
    },
    axisLabel: {
      show: false,
    },
    max: 100,
  },
  yAxis: {
    type: "category",
    data: [],
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      color: "#666",
      fontSize: 14,
    },
  },
  series: [
    {
      type: "bar",
      barWidth: 30,
      showBackground: true,
      backgroundStyle: {
        color: "rgba(245, 191, 198, 0.1)",
        borderRadius: [30, 30, 30, 30],
      },
      itemStyle: {
        color: "#f5bfc6",
        borderRadius: [30, 0, 0, 30],
      },
      label: {
        show: true,
        position: "right",
        formatter: "{c}%",
        color: "#aaa",
        fontSize: 14,
      },
      data: [],
    },
  ],
  animationDuration: 1000,
  animationEasing: "cubicOut",
});

const happiness_sources = ref([
  // {
  //   name: "",
  //   correlation: "",
  //   icon_url: "",
  // },
]);
const mood_attribution = ref([
  // { name: "工作压力", correlation: 65 },
]);

const get_monthly_mood_data = async () => {
  const res = await useGetMonthlyMoodData().get_monthly_mood_data({
    userid: appStore.userid,
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
  });
  if (res?.code === 0) {
    schedulesData.value = res.data;
  }
};

const get_recent_mood_data = async () => {
  const res = await useGetRecentMoodData().get_recent_mood_data({
    userid: appStore.userid,
    days: "14",
  });
  if (res?.code === 0) {
    chartOptions1.value.xAxis.data = res.data.daily_data.map(
      (item: any) => item.date
    );
    chartOptions1.value.series[0].data = res.data.daily_data.map(
      (item: any) => {
        return item.mood_score || 0;
      }
    );
    chartOptions2.value.yAxis.data = res.data.mood_statistics.map(
      (item: any) => {
        return {
          value: item.name,
        };
      }
    );
    chartOptions2.value.series[0].data = res.data.mood_statistics.map(
      (item: any) => {
        return {
          value: item.percentage,
          itemStyle: {
            borderRadius:
              item.percentage > 95 ? [30, 30, 30, 30] : [30, 0, 0, 30],
          },
        };
      }
    );
    happiness_sources.value = res.data.happiness_sources;
    mood_attribution.value = res.data.mood_attribution;
  }
};

onShow(async () => {
  await get_monthly_mood_data();
  await get_recent_mood_data();
});
</script>
<style lang="scss" scoped>
@import "@/styles/common.scss";
.happy-card {
  .list-container {
    background: white;
    border-radius: 12px;
    padding: 15px;
    .list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      &:not(:last-child) {
        border-bottom: 1px solid #eee;
      }
      .tag {
        padding: 12rpx 24rpx;
        border-radius: 48rpx;
        font-size: 28rpx;
        color: #000;
        display: flex;
        align-items: center;
        background: $linear-gradient-primary;
      }
      .item-content {
        display: flex;
        align-items: center;
      }
      .item-icon {
        width: 36rpx;
        height: 36rpx;
        margin-right: 24rpx;
      }

      .item-title {
      }

      .item-percent {
        font-size: 28rpx;
        color: #999;
        margin-left: 16rpx;
      }
    }
  }
  .recommend-box {
    background: #fffbfc;
  }
}
.recommend-box {
  border-radius: 24rpx;
  padding: 30rpx;
  margin-top: 30rpx;
  color: #333;
  .recommend-title {
    color: #666;
    font-size: 28rpx;
  }
  .recommend-text {
    color: #666;
    font-size: 28rpx;
  }
  .footnote {
    margin-top: 24rpx;
  }

  .footnote-text {
    color: #999;
    font-size: 24rpx;
  }
}
.trigger-card {
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 24rpx;
    margin-bottom: 48rpx;

    .tag {
      padding: 12rpx 24rpx;
      border-radius: 48rpx;
      font-size: 28rpx;
      color: #000;
      display: flex;
      align-items: center;
      background: $linear-gradient-purple;
      image {
        width: 36rpx;
        height: 36rpx;
        margin-right: 8rpx;
      }
      .tag-name {
        margin-right: 8rpx;
      }
    }
  }
  .recommend-box {
    background: #fafcfe;
  }
}
</style>

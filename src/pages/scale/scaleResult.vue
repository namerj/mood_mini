<template>
  <view class="page-container">
    <MoodCard>
      <view class="header">
        <text class="title">{{ result.scale_name }}测评结果</text>
      </view>
      <text class="time">{{ result.completed_at }}</text>

      <view class="result-content">
        <view class="score-section">
          <text class="label">总分:</text>
          <text class="value">{{ result.total_score }}</text>
        </view>

        <view class="level-section">
          <text class="label">水平:</text>
          <text class="value">{{ result.level }}</text>
        </view>
        <view class="analysis-section">
          <text class="label">建议:</text>
          <text class="value">{{ result.interpretation }}</text>
        </view>
      </view>
    </MoodCard>

    <view class="action-buttons">
      <view class="button back-home" @click="handleBackHome">
        <text>返回首页</text>
      </view>
      <view class="button view-history" @click="handleViewHistory">
        <text>查看历史记录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import MoodCard from "@/components/MoodCard/index.vue";

const result = ref({
  total_score: "",
  level: "",
  interpretation: "",
  scale_name: "",
  completed_at: "",
});

onLoad((options) => {
  result.value = {
    total_score: decodeURIComponent(options?.total_score),
    level: decodeURIComponent(options?.level),
    interpretation: decodeURIComponent(options?.interpretation),
    scale_name: decodeURIComponent(options?.scale_name),
    completed_at: decodeURIComponent(options?.completed_at),
  };
  console.log(result.value, "result.value");
});

const handleBackHome = () => {
  uni.switchTab({
    url: "/pages/home/index",
  });
};

const handleViewHistory = () => {
  uni.navigateTo({
    url: "/pages/home/scaleHistory",
  });
};
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
.header {
  margin-bottom: 48rpx;
  .title {
    font-size: 40rpx;
    font-weight: 500;
    color: #333;
    line-height: 1.5;
  }
}
.time {
  font-size: 28rpx;
  color: #666;
  margin-top: 8rpx;
  display: block;
  margin-bottom: 8rpx;
}

.result-content {
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;

  .score-section,
  .level-section,
  .analysis-section {
    margin-bottom: 40rpx;
    .label {
      font-size: 32rpx;
      color: #666;
      margin-right: 24rpx;
    }
    .value {
      font-size: 36rpx;
      color: #333;
      &[class*="level"] {
        color: #07c160;
        font-weight: bold;
      }
    }
  }

  .analysis-section {
    .value {
      line-height: 1.6;
      white-space: pre-wrap;
    }
  }
}

.action-buttons {
  margin-top: 64rpx;
  display: flex;
  gap: 32rpx;

  .button {
    flex: 1;
    height: 88rpx;
    border-radius: 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;

    &.back-home {
      background-color: #f0f0f0;
      color: #666;
    }

    &.view-history {
      background-color: #07c160;
      color: white;
    }
  }
}
</style>
